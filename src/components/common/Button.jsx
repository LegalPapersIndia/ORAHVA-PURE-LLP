import { Link } from "react-router-dom";

const variants = {
  // Deep berry, for light backgrounds
  primary:
    "bg-berry-600 text-cream-50 shadow-card hover:bg-berry-700 hover:shadow-soft",
  // Gold gradient, for dark backgrounds or strong CTAs
  gold:
    "bg-gradient-to-r from-gold-400 to-gold-500 text-berry-800 shadow-[0_8px_24px_-8px_rgba(201,162,77,0.7)] hover:shadow-[0_12px_28px_-8px_rgba(201,162,77,0.9)]",
  // Outline, for light backgrounds
  outline:
    "border border-berry-600 text-berry-600 hover:bg-berry-600 hover:text-cream-50",
  // Outline, for dark backgrounds
  outlineLight:
    "border border-cream-100/50 text-cream-50 hover:border-cream-50 hover:bg-cream-50 hover:text-berry-700",
};

const sizes = {
  sm: "px-5 py-2.5 text-xs",
  md: "px-7 py-3.5 text-[13px]",
  lg: "px-9 py-4 text-sm",
};

export default function Button({
  children,
  variant = "primary",
  size = "md",
  to,
  href,
  icon: Icon,
  iconPosition = "left",
  fullWidth = false,
  className = "",
  ...rest
}) {
  const classes = [
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold uppercase tracking-wider",
    "transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0",
    "focus:outline-none focus-visible:ring-2 focus-visible:ring-gold-400 focus-visible:ring-offset-2",
    variants[variant],
    sizes[size],
    fullWidth ? "w-full" : "",
    className,
  ].join(" ");

  const content = (
    <>
      {Icon && iconPosition === "left" && <Icon size={size === "lg" ? 18 : 16} />}
      {children}
      {Icon && iconPosition === "right" && <Icon size={size === "lg" ? 18 : 16} />}
    </>
  );

  // Internal route
  if (to) {
    return (
      <Link to={to} className={classes} {...rest}>
        {content}
      </Link>
    );
  }

  // External link (WhatsApp, mail, etc.)
  if (href) {
    const isWebLink = href.startsWith("http");
    return (
      <a
        href={href}
        className={classes}
        {...(isWebLink ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        {...rest}
      >
        {content}
      </a>
    );
  }

  // Normal button
  return (
    <button type="button" className={classes} {...rest}>
      {content}
    </button>
  );
}