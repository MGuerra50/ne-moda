import Image from "next/image";
import { cn } from "@/lib/cn";

type LogoProps = {
  className?: string;
  size?: "sm" | "md";
  priority?: boolean;
};

const sizes = {
  sm: { width: 96, height: 32, className: "h-7 w-auto" },
  md: { width: 120, height: 40, className: "h-9 w-auto" },
} as const;

export function Logo({ className, size = "sm", priority = false }: LogoProps) {
  const { width, height, className: sizeClass } = sizes[size];

  return (
    <Image
      src="/logo.png"
      alt="NEXUS"
      width={width}
      height={height}
      priority={priority}
      className={cn(
        sizeClass,
        "opacity-[0.88] mix-blend-screen brightness-110 transition-opacity duration-300 hover:opacity-100",
        className
      )}
    />
  );
}
