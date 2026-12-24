import { cn } from "#/lib/utils";

/** The club's wordmark beside its full name. `compact` shows only the wordmark on phones, to make room beside it. */
export function Brand({ className, compact = false }: { className?: string; compact?: boolean }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <img
        src="/wordmark.png"
        alt=""
        width={76}
        height={24}
        className={cn("h-6 w-auto shrink-0", !compact && "max-[359px]:hidden")}
      />
      <span
        className={cn(
          "text-[15px] font-semibold tracking-tight whitespace-nowrap text-foreground",
          compact && "max-md:sr-only",
        )}
      >
        NYP Technopreneurship
      </span>
    </span>
  );
}
