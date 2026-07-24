import Link from "next/link";

const styles = {
  primary:
    "inline-flex items-center justify-center gap-3 bg-brass text-obsidian px-8 py-4 text-[0.8125rem] font-medium tracking-[0.14em] uppercase transition-colors duration-300 hover:bg-ivory disabled:opacity-50 disabled:pointer-events-none",
  outline:
    "inline-flex items-center justify-center gap-3 border border-brass/50 text-ivory px-8 py-4 text-[0.8125rem] tracking-[0.14em] uppercase transition-colors duration-300 hover:border-brass hover:text-brass disabled:opacity-50 disabled:pointer-events-none",
  ghost:
    "inline-flex items-center gap-2 text-[0.8125rem] tracking-[0.14em] uppercase text-stone transition-colors duration-300 hover:text-brass",
} as const;

type Variant = keyof typeof styles;

export function ButtonLink({
  href,
  variant = "primary",
  className = "",
  children,
}: {
  href: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Link href={href} className={`${styles[variant]} ${className}`}>
      {children}
    </Link>
  );
}

export function Button({
  variant = "primary",
  className = "",
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: Variant }) {
  return <button className={`${styles[variant]} ${className}`} {...props} />;
}
