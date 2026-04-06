"use client";

interface GradientButtonProps {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: "primary" | "outline";
  className?: string;
}

export default function GradientButton({
  children,
  href,
  onClick,
  variant = "primary",
  className = "",
}: GradientButtonProps) {
  const baseClasses = "inline-flex items-center justify-center px-6 py-3 rounded-full font-semibold text-sm transition-all duration-300 cursor-pointer";
  const variants = {
    primary:
      "bg-gradient-to-r from-sky-500 via-blue-600 to-violet-600 text-white shadow-lg shadow-sky-500/25 hover:shadow-xl hover:shadow-sky-500/30 hover:-translate-y-0.5",
    outline:
      "border-2 border-slate-200 text-primary-700 hover:border-sky-500 hover:text-sky-600",
  };

  const classes = `${baseClasses} ${variants[variant]} ${className}`;

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  );
}
