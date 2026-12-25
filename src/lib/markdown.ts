import fs from "fs";
import path from "path";
import { remark } from "remark";
import html from "remark-html";
import remarkGfm from "remark-gfm";
import type { Locale } from "@/lib/i18n";
import { createHash } from "node:crypto";
import revisions from "./policy-revisions.json";

const policiesDirectory = path.join(process.cwd(), "content/policies");

const history: Record<string, { date: string; digest: string }> = revisions;

function formatDate(value: string | undefined, locale: Locale) {
  if (!value) return null;
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return null;
  return {
    iso: date.toISOString().slice(0, 10),
    label: date.toLocaleDateString(locale === "en" ? "en-US" : "ko-KR", {
      year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
    }),
  };
}

// Current Markdown has effective dates only. Bind revision history to exact file contents.
function policyDates(file: string, content: string, locale: Locale) {
  const revision = history[file];
  const matches = revision && createHash("sha256").update(content).digest("hex") === revision.digest;
  const ko = content.match(/(\d{4})년\s*(\d+)월\s*(\d+)일부터 시행/);
  const en = content.match(/(?:takes? effect on|Effective) ([A-Z][a-z]+ \d+, \d{4})/);
  const effective = ko
    ? [ko[1], ko[2].padStart(2,"0"), ko[3].padStart(2,"0")].join("-")
    : en && en[1] + " UTC";
  return {
    updated: formatDate(matches ? revision.date : undefined, locale),
    effective: formatDate(effective ?? undefined, locale),
  };
}

export async function getPolicyContent(
  appId: string,
  policyType: string,
  locale: Locale = "ko"
) {
  const fileName = `${appId}-${policyType}.md`;
  const localizedPath =
    locale === "en"
      ? path.join(policiesDirectory, "en", fileName)
      : path.join(policiesDirectory, fileName);
  const fallbackPath = path.join(policiesDirectory, fileName);
  const fullPath = fs.existsSync(localizedPath) ? localizedPath : fallbackPath;

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  try {
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const processedContent = await remark().use(remarkGfm).use(html).process(fileContents);
    const contentHtml = processedContent.toString()
      .replaceAll("<table>", '<div class="table-scroll" tabindex="0"><table>')
      .replaceAll("</table>", "</table></div>");
    const file = path.relative(policiesDirectory, fullPath).split(path.sep).join("/");
    return { contentHtml, ...policyDates(file, fileContents, locale) };
  } catch (error) {
    console.error(`Error reading policy file: ${fullPath}`, error);
    return null;
  }
}
