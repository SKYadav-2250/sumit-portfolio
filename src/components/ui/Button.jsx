import { Link } from "react-router-dom";

const variants = {
  primary: "bg-ink text-canvas hover:bg-[#2b2b2b]",
  secondary: "border border-line bg-surface text-ink hover:border-ink",
  light: "bg-canvas text-ink hover:bg-white",
  ghost: "text-ink hover:text-accent",
};

export default function Button({
  to,
  href,
  variant = "primary",
  className = "",
  children,
  ...props
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded px-5 py-3 text-sm font-medium transition-colors duration-200 ${variants[variant]} ${className}`;

  if (to) {
    return (
      <Link to={to} className={classes} {...props}>
        {children}
      </Link>
    );
  }

  if (href) {
    return (
      <a href={href} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type="button" className={classes} {...props}>
      {children}
    </button>
  );
}
