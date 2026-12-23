import { cn } from "#/lib/utils";

/** The club's wordmark beside its full name. */
export function Brand({ className }: { className?: string }) {
  return (
    <span className={cn("flex items-center gap-2.5", className)}>
      <img src="/wordmark.png" alt="" width={76} height={24} className="h-6 w-auto shrink-0 max-[359px]:hidden" />
      <span className="text-[15px] font-semibold tracking-tight whitespace-nowrap text-foreground">
        NYP Technopreneurship
      </span>
    </span>
  );
}
