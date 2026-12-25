import type { AppConfig } from "@/lib/apps";
import { getStatus } from "@/lib/catalog";
import type { Dictionary } from "@/lib/dictionary";

export default function StatusTag({ app, dict }: { app: AppConfig; dict: Dictionary }) {
  const status = getStatus(app);
  return <span className={`status status-${status}`}>{dict.home[status]}</span>;
}
