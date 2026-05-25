import type { LucideIcon } from "lucide-react";

type ContactCardProps = {
  title: string;
  value: string;
  href: string;
  icon: LucideIcon;
};

export function ContactCard({ title, value, href, icon: Icon }: ContactCardProps) {
  return (
    <a
      href={href}
      className="block w-full min-w-0 rounded-xl border border-[rgba(180,130,60,0.18)] bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[rgba(196,136,10,0.3)] hover:shadow-[0_12px_36px_rgba(80,40,10,0.12)] sm:p-5"
    >
      <div className="flex min-w-0 items-start gap-3 sm:gap-4">
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border border-[rgba(196,136,10,0.2)] bg-[#fdf3dc] text-[#c4880a]">
          <Icon aria-hidden className="h-5 w-5" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="block text-[10.5px] font-bold uppercase tracking-[0.14em] text-[#c4880a] [overflow-wrap:anywhere]">
            {title}
          </span>
          <span className="mt-2 block text-base font-semibold text-[#1e1408] [overflow-wrap:anywhere]">
            {value}
          </span>
        </span>
      </div>
    </a>
  );
}
