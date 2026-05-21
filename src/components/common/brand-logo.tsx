import { cn } from "@/lib/utils";

type BrandLogoProps = {
  className?: string;
};

const BrandLogo = ({ className }: BrandLogoProps) => {
  return (
    <span className={cn("font-bold text-2xl tracking-tight", className)}>
      Supervea
    </span>
  );
};

export default BrandLogo;
