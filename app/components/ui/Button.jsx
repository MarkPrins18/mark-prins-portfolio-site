const base =
  "inline-flex items-center justify-center gap-2 font-mono text-[0.75rem] tracking-[.1em] uppercase transition-all duration-200 no-underline cursor-pointer";

export function PrimaryButton({
  href,
  onClick,
  children,
  className = "",
  fullWidth = false,
  type = "button",
  ...props
}) {
  const width = fullWidth ? "w-full" : "w-full sm:w-auto";
  const classes = `${base} ${width} bg-ink text-paper px-8 py-4 border-2 border-ink hover:bg-red hover:border-red active:scale-[.98] ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}

export function SecondaryButton({
  href,
  onClick,
  children,
  className = "",
  fullWidth = false,
  type = "button",
  ...props
}) {
  const width = fullWidth ? "w-full" : "w-full sm:w-auto";
  const classes = `${base} ${width} bg-transparent text-ink px-8 py-4 border-2 border-ink hover:bg-ink hover:text-paper active:scale-[.98] ${className}`;

  if (href) {
    return (
      <a href={href} onClick={onClick} className={classes} {...props}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes} {...props}>
      {children}
    </button>
  );
}
