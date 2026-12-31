import { cn } from "@/lib/utils";

function Skeleton({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div
      aria-hidden="true"
      data-slot="skeleton"
      className={cn(
        "rounded-lg bg-[#e6ebe0] motion-safe:animate-pulse dark:bg-[#22302a]",
        className
      )}
      {...props}
    />
  );
}

export { Skeleton };
