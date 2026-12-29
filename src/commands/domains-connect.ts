import { bool } from "../args.js";
import { ApiError, CliError, UsageError } from "../errors.js";
import { renderTable } from "../output.js";
import { pathSegment } from "../request.js";
import { resolveDomain } from "./domains-verify.js";
import type { HandCommand } from "./types.js";

type Row = Record<string, unknown>;

const NOT_ON_CLOUDFLARE = /Cloudflare-hosted domains only|not available for this domain's DNS provider/i;

function row(v: unknown): Row {
  return v && typeof v === "object" && !Array.isArray(v) ? (v as Row) : {};
}

export const domainsConnectCommand: HandCommand = {
  group: "domains",
  name: "connect",
  summary: "Get a one-click link that adds a domain's DNS records on Cloudflare",
  description:
    "For a domain whose DNS is on Cloudflare, prints a Domain Connect link. Open it, approve the change in Cloudflare, and the sending records (DKIM, SPF, DMARC and MAIL FROM) are added for you. With --inbound the link adds the MX record for receiving instead. Nothing changes until you approve. The domain can be its id or its name.",
  args: [{ name: "id-or-name", description: "Domain id, or the domain name like acme.com" }],
  flags: [
    { name: "inbound", kind: "boolean", description: "Add the MX record for receiving instead of the sending records" },
    { name: "open", kind: "boolean", description: "Open the link in a browser" },
  ],
  examples: ["smtpfast domains connect acme.com", "smtpfast domains connect acme.com --inbound --open"],
  async run(session, parsed) {
    const { values, positionals } = parsed;
    const input = positionals[0];
    if (!input) throw new UsageError("Missing argument <id-or-name>");
    if (positionals.length > 1) throw new UsageError(`Unexpected argument "${positionals[1]}"`);
    const inbound = bool(values, "inbound") ?? false;
    const { ctx, out } = session;

    const { signal, dispose } = session.interruptSignal();
    try {
      const client = session.client();
      const resolved = await resolveDomain(client, input, signal);
      let domain: Row;
      try {
        const res = await client.request({ method: "GET", path: `/v1/domains/${pathSegment(resolved.id, "id-or-name")}`, signal });
        domain = row(res.data);
      } catch (err) {
        if (err instanceof ApiError && err.status === 404) {
          throw new CliError(`No domain with id ${resolved.id} on this account`, 1, "List your domains with smtpfast domains list.");
        }
        throw err;
      }
      const id = typeof domain.id === "string" ? domain.id : resolved.id;
      const name = typeof domain.domain === "string" ? domain.domain : resolved.name;
      const receiving = row(domain.receiving);

      if (!inbound && String(domain.status ?? "").toLowerCase() === "verified") {
        throw new CliError(
          `${name} is already verified, so there are no sending records to add`,
          1,
          `To receive mail on it, run smtpfast domains connect ${name} --inbound. To check its records, run smtpfast domains verify ${name}.`,
        );
      }
      if (inbound && receiving.status === "active") {
        throw new CliError(`${name} already receives mail, so there is no MX record to add`, 1);
      }
      if (inbound && receiving.enabled === false) {
        throw new CliError(`Receiving is off for ${name}`, 1, `Turn it on first with smtpfast domains update-receiving ${id} --receiving-enabled.`);
      }

      let data: Row;
      try {
        const path = `/v1/domains/${pathSegment(id, "id-or-name")}/domain-connect/${inbound ? "cloudflare-inbound" : "cloudflare"}`;
        data = row((await client.request({ method: "POST", path, signal })).data);
      } catch (err) {
        if (!(err instanceof ApiError)) throw err;
        if (err.status === 404) throw new CliError(`No domain with id ${id} on this account`, 1, "List your domains with smtpfast domains list.");
        if (err.status === 409 && NOT_ON_CLOUDFLARE.test(err.message)) {
          const provider = row(domain.provider).name;
          const where = typeof provider === "string" && provider && provider.toLowerCase() !== "cloudflare" ? ` The DNS of ${name} is on ${provider}.` : "";
          throw new CliError(
            `One-click DNS setup works only for domains whose DNS is on Cloudflare.${where}`,
            1,
            inbound
              ? `Add the MX record at your DNS host. smtpfast domains get ${id} shows it under receiving.`
              : `Add the records at your DNS host. smtpfast domains get ${id} lists them.`,
          );
        }
        if (err.status === 409) throw new CliError(err.message, 1);
        throw err;
      }

      const link = data.url;
      if (typeof link !== "string" || !/^https:\/\//.test(link)) throw new CliError("The API did not return a link.");
      const records = Array.isArray(data.records) ? (data.records as Row[]) : [];

      if (out.json || out.quiet) {
        if (out.quiet) out.out(link);
        else out.result(data);
      } else {
        const provider = typeof data.provider === "string" && data.provider ? data.provider : "Cloudflare";
        out.out(`Approve the ${inbound ? "receiving MX record" : "sending records"} for ${out.c.bold(name)} in ${provider}:\n\n    ${link}`);
        out.out("");
        if (records.length > 0) {
          out.out(out.c.bold("Records it adds:"));
          out.out(renderTable(records, out.width, out.c, ["type", "name", "value"]));
          out.out("");
        }
        out.out(
          out.c.dim(
            inbound
              ? `Nothing changes until you approve. Then check it with: smtpfast domains get ${id}`
              : `Nothing changes until you approve. Then check it with: smtpfast domains verify ${name} --wait`,
          ),
        );
      }
      if (bool(values, "open")) {
        if (ctx.openUrl(link)) out.err(out.ce.dim("Opened it in your browser."));
        else out.err("Could not open a browser. Open the link above.");
      }
      return 0;
    } finally {
      dispose();
    }
  },
};
