import { Arrow } from "./Icons";

type Props = { href: string; children: React.ReactNode; variant?: "light" | "dark" | "gold"; size?: "sm" | "md" };

export default function Button({ href, children, variant = "light", size = "md" }: Props) {
  const cls = ["btn", variant !== "light" && variant, size === "sm" && "sm"].filter(Boolean).join(" ");
  return (
    <a href={href} className={cls} {...(href.startsWith("http") ? { target: "_blank", rel: "noreferrer" } : {})}>
      <span className="label">{children}</span>
      <span className="arrow"><Arrow size={size === "sm" ? 14 : 16} /></span>
    </a>
  );
}
