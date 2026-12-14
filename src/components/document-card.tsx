import type { LucideIcon } from "lucide-react";
import { Download, ExternalLink } from "lucide-react";

export type DocumentAction = {
  href: string;
  label: string;
  download?: boolean;
};

type DocumentCardProps = {
  title: string;
  description: string;
  icon: LucideIcon;
  href?: string;
  action?: string;
  download?: boolean;
  actions?: readonly DocumentAction[];
};

export function DocumentCard({
  title,
  description,
  icon: Icon,
  href,
  action = "Zobacz dokument",
  download = false,
  actions,
}: DocumentCardProps) {
  const resolvedActions: readonly DocumentAction[] =
    actions && actions.length > 0
      ? actions
      : href
        ? [{ href, label: action, download }]
        : [];

  return (
    <div className="flex h-full min-w-0 flex-col justify-between rounded-xl border border-[rgba(196,136,10,0.24)] bg-[#faf6ef] p-5 transition-colors hover:bg-[#fdf3dc]">
      <div className="flex min-w-0 items-start gap-4">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-[rgba(196,136,10,0.2)] bg-white text-[#c4880a] shadow-sm">
          <Icon aria-hidden className="h-5 w-5" />
        </span>
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-[#1e1408] [overflow-wrap:anywhere]">{title}</h2>
          <p className="mt-1.5 text-sm leading-6 text-[#6a5040] [overflow-wrap:anywhere]">{description}</p>
        </div>
      </div>
      {resolvedActions.length > 0 ? (
        <div className="mt-5 flex flex-wrap gap-2.5">
          {resolvedActions.map((item, index) => {
            const isDownload = Boolean(item.download);
            const ActionIcon = isDownload ? Download : ExternalLink;
            const isPrimary = index === 0;

            return (
              <a
                key={`${item.href}-${item.label}`}
                href={item.href}
                download={isDownload}
                target={isDownload || item.href.startsWith("/") ? undefined : "_blank"}
                rel={isDownload || item.href.startsWith("/") ? undefined : "noreferrer"}
                className={
                  isPrimary
                    ? "inline-flex w-fit items-center gap-2 rounded-md bg-[#1e1408] px-3.5 py-2 text-sm font-semibold text-[#f0c060] transition hover:bg-[#2a1f0e]"
                    : "inline-flex w-fit items-center gap-2 rounded-md border border-[rgba(196,136,10,0.35)] bg-white px-3.5 py-2 text-sm font-semibold text-[#1e1408] transition hover:bg-[#faf6ef]"
                }
              >
                <ActionIcon aria-hidden className="h-4 w-4" />
                {item.label}
              </a>
            );
          })}
        </div>
      ) : null}
    </div>
  );
}
