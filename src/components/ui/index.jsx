import React from "react";

export const Card = ({ children, className = "" }) => (
  <div
    className={`rounded-2xl border border-white/5 bg-white/[0.02] backdrop-blur-xl shadow-xl ${className}`}
  >
    {children}
  </div>
);

export const Badge = ({ children, variant = "neutral", className = "" }) => {
  const variants = {
    neutral: "bg-slate-800 text-slate-300 border-slate-700",
    success: "bg-emerald-500/10 text-emerald-400 border-emerald-500/20",
    warning: "bg-amber-500/10 text-amber-400 border-amber-500/20",
    danger: "bg-rose-500/10 text-rose-400 border-rose-500/20",
    info: "bg-cyan-500/10 text-cyan-400 border-cyan-500/20",
    purple: "bg-purple-500/10 text-purple-400 border-purple-500/20",
  };
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
};

export const LoadingSpinner = ({ size = "md", className = "" }) => {
  const sizes = {
    sm: "h-4 w-4",
    md: "h-8 w-8",
    lg: "h-12 w-12",
  };
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <div
        className={`${sizes[size]} animate-spin rounded-full border-2 border-cyan-500/20 border-t-cyan-500`}
      />
    </div>
  );
};

export const ErrorMessage = ({ message, onRetry }) => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    <div className="h-16 w-16 rounded-full bg-rose-500/10 flex items-center justify-center mb-4">
      <svg
        className="h-8 w-8 text-rose-400"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L4.082 16.5c-.77.833.192 2.5 1.732 2.5z"
        />
      </svg>
    </div>
    <p className="text-slate-300 mb-4">{message || "Bir hata oluştu."}</p>
    {onRetry && (
      <button
        onClick={onRetry}
        className="rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 px-4 py-2 text-sm font-semibold hover:bg-cyan-500/20 transition-colors"
      >
        Tekrar Dene
      </button>
    )}
  </div>
);

export const EmptyState = ({ icon: Icon, title, description }) => (
  <div className="flex flex-col items-center justify-center py-12 text-center">
    {Icon && (
      <div className="h-16 w-16 rounded-full bg-slate-800/50 flex items-center justify-center mb-4">
        <Icon className="h-8 w-8 text-slate-500" />
      </div>
    )}
    <p className="text-slate-300 font-medium">{title}</p>
    {description && (
      <p className="text-slate-500 text-sm mt-1">{description}</p>
    )}
  </div>
);
