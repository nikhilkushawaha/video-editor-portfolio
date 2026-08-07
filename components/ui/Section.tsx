import { cn } from "@/lib/utils";

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
}

export function Section({ children, id, className, style }: SectionProps) {
  return (
    <section
      id={id}
      className={cn("py-24 md:py-32", className)}
      style={style}
    >
      {children}
    </section>
  );
}
