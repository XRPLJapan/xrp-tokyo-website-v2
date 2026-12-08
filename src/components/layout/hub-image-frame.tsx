import { cn } from "@/lib/utils";
import { BRAND_STYLES } from "@/lib/styles/common";

type HubImageFrameProps = {
  className?: string;
  children: React.ReactNode;
};

export function HubImageFrame({ className, children }: HubImageFrameProps) {
  return (
    <div className={cn("relative", BRAND_STYLES.hubImageFrame, className)}>
      {children}
    </div>
  );
}
