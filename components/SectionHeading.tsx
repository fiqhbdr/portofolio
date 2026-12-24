import Decode from "./Decode";
import Icon, { type IconName } from "./Icons";

export default function SectionHeading({
  children,
  icon,
  action,
}: {
  children: React.ReactNode;
  icon: IconName;
  action?: React.ReactNode;
}) {
  return (
    <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
      <div className="flex items-center gap-4">
        <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-line bg-surface text-accent">
          <Icon name={icon} />
        </span>
        <h2 className="font-display text-[26px] font-semibold tracking-[-0.03em] text-ink md:text-[34px]">
          {typeof children === "string" ? <Decode text={children} /> : children}
        </h2>
      </div>
      {action}
    </div>
  );
}
