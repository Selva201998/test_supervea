import { cn } from "@/lib/utils";

interface BrandLogoProps {
    className?: string;
}

const BrandLogo = ({ className }: BrandLogoProps) => (
    <span className={cn("font-bold text-2xl tracking-tight", className)}>Supervea</span>
);

export default BrandLogo;
