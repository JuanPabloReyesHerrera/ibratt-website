import { Download } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

type DownloadButtonProps = {
  variant?:
    | "ghost"
    | "link"
    | "default"
    | "outline"
    | "secondary"
    | "destructive"
    | null
    | undefined;
  size?:
    | "default"
    | "xs"
    | "sm"
    | "lg"
    | "icon"
    | "icon-xs"
    | "icon-sm"
    | "icon-lg"
    | null
    | undefined;
  className?: string;
  // Con href se renderiza como enlace de descarga; sin href, como botón
  href?: string;
  onClick?: () => void;
  label?: string;
};

export function DownloadButton({
  variant = "secondary",
  size = "icon-lg",
  href,
  onClick,
  className,
  label = "Descargar",
}: DownloadButtonProps) {
  const classes = cn("active:scale-90 hover:bg-primary!", className);

  if (href) {
    return (
      <Button asChild variant={variant} size={size} className={classes}>
        <a href={href} download aria-label={label} title={label}>
          <Download className="size-6" />
        </a>
      </Button>
    );
  }

  return (
    <Button
      onClick={onClick}
      variant={variant}
      size={size}
      className={classes}
      aria-label={label}
      title={label}
    >
      <Download className="size-6" />
    </Button>
  );
}
