import type { ReactNode } from "react";
import { eyebrowClass } from "@/lib/styles";

export function SectionHeading({
  eyebrow,
  title,
  accent,
  description,
  index,
  aside,
  suffix,
}: {
  eyebrow: string;
  title: string;
  accent?: ReactNode;
  description?: string;
  index?: string;
  aside?: ReactNode;
  suffix?: ReactNode;
}) {
  return (
    <div className="mb-8 flex flex-col gap-4 sm:mb-9 sm:flex-row sm:items-end sm:justify-between">
      <div className="max-w-197.5">
        <div className={eyebrowClass}>
          <span className="h-px w-8 bg-mint" />
          {eyebrow}
        </div>
        <div className="mt-4 flex items-start gap-3 sm:gap-4">
          {index && (
            <span className="mt-2 shrink-0 font-mono text-[10px] text-mint sm:mt-3 sm:text-[11px]">
              {index}
            </span>
          )}
          <h2 className="font-editorial text-[clamp(2.35rem,5.2vw,4rem)] font-medium leading-[1.04] tracking-[-0.045em] text-copy">
            {title}{" "}
            {suffix}
            {accent && (
              <em className="font-normal text-mint">
                {accent}
              </em>
            )}
          </h2>
        </div>
        {description && (
          <p className="mt-4 max-w-170 text-[13px] leading-[1.8] text-muted sm:text-[15px]">
            {description}
          </p>
        )}
      </div>
      {aside && <div className="hidden shrink-0 text-mint sm:block">{aside}</div>}
    </div>
  );
}
