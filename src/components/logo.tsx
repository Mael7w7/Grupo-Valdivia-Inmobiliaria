import gvLogo from "@/assets/gv-logo.png";

interface LogoProps {
  size?: "xs" | "sm" | "md" | "lg";
  withBackground?: boolean;
  className?: string;
}

const sizeMap = {
  xs: "h-6 w-6",
  sm: "h-7 w-7",
  md: "h-8 w-8",
  lg: "h-10 w-10",
};

export function LogoImage({ size = "md", withBackground = false, className = "" }: LogoProps) {
  const sizeClass = sizeMap[size];
  const bgClass = withBackground ? "bg-white" : "";
  
  return (
    <img
      src={gvLogo}
      alt="Grupo Valdivia - Inversión Inmobiliaria"
      title="Grupo Valdivia"
      loading="lazy"
      className={`rounded-full ${sizeClass} ${bgClass} ${className}`}
    />
  );
}

export function CompanyBranding() {
  return (
    <div className="flex items-center gap-2.5">
      <LogoImage size="md" />
      <div className="hidden sm:block leading-tight">
        <div className="font-display font-bold text-[15px] tracking-tight">Grupo Valdivia</div>
        <div className="text-[10px] uppercase tracking-[0.18em]">Inversión Inmobiliaria</div>
      </div>
    </div>
  );
}
