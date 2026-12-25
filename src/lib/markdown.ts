import fs from "fs";
import path from "path";
import { remark } from "remark";
import html from "remark-html";
import remarkGfm from "remark-gfm";
import type { Locale } from "@/lib/i18n";

const policiesDirectory = path.join(process.cwd(), "content/policies");

export interface PolicyDate {
  /** updated: 문서에 적힌 최종 수정일, effective: 문서에 적힌 시행일 */
  kind: "updated" | "effective";
  iso: string;
  text: string;
}

export interface PolicyData {
  contentHtml: string;
  headings: { id: string; text: string }[];
  date: PolicyDate | null;
}

const DATE = String.raw`(\d{4}년\s*\d{1,2}월\s*\d{1,2}일|\d{4}-\d{2}-\d{2}|[A-Z][a-z]+ \d{1,2}, \d{4})`;
const datePatterns: [PolicyDate["kind"], RegExp][] = [
  ["updated", new RegExp(String.raw`(?:최종\s*(?:수정|개정)일|개정일|[Ll]ast updated|[Rr]evised)\s*(?:on)?\s*[:：]?\s*${DATE}`)],
  ["effective", new RegExp(`${DATE}부터\\s*시행`)],
  ["effective", new RegExp(String.raw`(?:시행일\s*[:：]?|takes? effect on|[Ee]ffective(?: date)?:?)\s*${DATE}`)],
];

function toUtcDate(value: string): Date | null {
  const korean = value.match(/(\d{4})년\s*(\d{1,2})월\s*(\d{1,2})일/);
  const date = korean
    ? new Date(Date.UTC(Number(korean[1]), Number(korean[2]) - 1, Number(korean[3])))
    : new Date(/^\d{4}-/.test(value) ? value : `${value} UTC`);
  return Number.isNaN(date.getTime()) ? null : date;
}

/**
 * 문서 본문에 적힌 날짜만 사용한다. 파일 수정 시각은 배포할 때마다 바뀌므로 쓰지 않는다.
 * 날짜가 적혀 있지 않으면 null을 돌려주고 화면에도 표시하지 않는다.
 */
export function readPolicyDate(markdown: string, locale: Locale): PolicyDate | null {
  for (const [kind, pattern] of datePatterns) {
    const date = toUtcDate(markdown.match(pattern)?.[1] ?? "");
    if (!date) continue;
    return {
      kind,
      iso: date.toISOString().slice(0, 10),
      text: date.toLocaleDateString(locale === "en" ? "en-US" : "ko-KR", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      }),
    };
  }
  return null;
}

export async function getPolicyContent(
  appId: string,
  policyType: string,
  locale: Locale = "ko"
): Promise<PolicyData | null> {
  const fileName = `${appId}-${policyType}.md`;
  const fallbackPath = path.join(policiesDirectory, fileName);
  const localizedPath =
    locale === "en" ? path.join(policiesDirectory, "en", fileName) : fallbackPath;
  const fullPath = fs.existsSync(localizedPath) ? localizedPath : fallbackPath;

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  try {
    const fileContents = fs.readFileSync(fullPath, "utf8");
    const processed = await remark().use(remarkGfm).use(html).process(fileContents);

    // 본문은 그대로 두고, 목차에서 이동할 수 있게 h2에 id만 붙인다.
    const headings: PolicyData["headings"] = [];
    const contentHtml = processed
      .toString()
      .replace(/<h2>([\s\S]*?)<\/h2>/g, (_, inner: string) => {
        const id = `section-${headings.length + 1}`;
        headings.push({ id, text: inner.replace(/<[^>]+>/g, "").replace(/&#x26;|&amp;/g, "&") });
        return `<h2 id="${id}">${inner}</h2>`;
      })
      .replace(/<table>/g, '<div class="table-scroll"><table>')
      .replace(/<\/table>/g, "</table></div>");

    return { contentHtml, headings, date: readPolicyDate(fileContents, locale) };
  } catch (error) {
    console.error(`Error reading policy file: ${fullPath}`, error);
    return null;
  }
}
