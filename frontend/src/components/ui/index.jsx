import React from "react";

// ─── Button ───────────────────────────────────────────────────
export const Button = ({
  children,
  variant = "primary",
  size = "md",
  isLoading = false,
  className = "",
  ...props
}) => {
  const variants = {
    primary: "bg-accent-500 hover:bg-accent-600 text-white border border-transparent",
    secondary: "bg-ink-100 hover:bg-ink-200 text-ink-800 border border-transparent",
    outline: "bg-transparent border border-ink-300 hover:border-ink-500 text-ink-700",
    ghost: "bg-transparent hover:bg-ink-100 text-ink-700 border border-transparent",
    danger: "bg-red-500 hover:bg-red-600 text-white border border-transparent",
    dark: "bg-ink-900 hover:bg-ink-800 text-white border border-transparent",
  };
  const sizes = {
    sm: "px-3 py-1.5 text-sm rounded-lg",
    md: "px-5 py-2.5 text-sm rounded-xl",
    lg: "px-7 py-3.5 text-base rounded-xl",
  };

  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 font-medium transition-all duration-150
        disabled:opacity-50 disabled:cursor-not-allowed
        ${variants[variant]} ${sizes[size]} ${className}
      `}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && (
        <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
        </svg>
      )}
      {children}
    </button>
  );
};

// ─── Input ────────────────────────────────────────────────────
export const Input = React.forwardRef(({ label, error, className = "", ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label className="text-sm font-medium text-ink-700">
        {label}
        {props.required && <span className="text-accent-500 ml-0.5">*</span>}
      </label>
    )}
    <input
      ref={ref}
      className={`
        w-full px-4 py-2.5 rounded-xl text-sm
        bg-white border transition-all duration-150
        placeholder:text-ink-300 text-ink-900
        focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent
        ${error ? "border-red-400 bg-red-50" : "border-ink-200 hover:border-ink-300"}
        ${className}
      `}
      {...props}
    />
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
));
Input.displayName = "Input";

// ─── Textarea ─────────────────────────────────────────────────
export const Textarea = React.forwardRef(({ label, error, className = "", ...props }, ref) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <label className="text-sm font-medium text-ink-700">
        {label}
        {props.required && <span className="text-accent-500 ml-0.5">*</span>}
      </label>
    )}
    <textarea
      ref={ref}
      className={`
        w-full px-4 py-2.5 rounded-xl text-sm resize-y min-h-[100px]
        bg-white border transition-all duration-150
        placeholder:text-ink-300 text-ink-900
        focus:outline-none focus:ring-2 focus:ring-accent-400 focus:border-transparent
        ${error ? "border-red-400 bg-red-50" : "border-ink-200 hover:border-ink-300"}
        ${className}
      `}
      {...props}
    />
    {error && <p className="text-xs text-red-500">{error}</p>}
  </div>
));
Textarea.displayName = "Textarea";

// ─── Badge ────────────────────────────────────────────────────
const badgeColors = {
  NEW: "bg-blue-100 text-blue-700",
  APPROVED: "bg-jade-100 text-jade-700",
  REJECTED: "bg-red-100 text-red-700",
  COMPLETED: "bg-purple-100 text-purple-700",
  PENDING: "bg-ink-100 text-ink-600",
  IN_PROGRESS: "bg-amber-100 text-amber-700",
  WAITING: "bg-ink-100 text-ink-600",
  SENT_TO_ARTIST: "bg-blue-100 text-blue-700",
  ON_THE_WAY: "bg-jade-100 text-jade-700",
  DELIVERED: "bg-jade-200 text-jade-800",
};

const badgeLabels = {
  NEW: "Yeni Sipariş",
  APPROVED: "Onaylandı",
  REJECTED: "Reddedildi",
  COMPLETED: "Tamamlandı",
  PENDING: "Bekliyor",
  IN_PROGRESS: "İşlemde",
  WAITING: "Beklemede",
  SENT_TO_ARTIST: "3D Artiste Gönderildi",
  ON_THE_WAY: "Yolda",
  DELIVERED: "Teslim Edildi",
};

export const StatusBadge = ({ status }) => (
  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${badgeColors[status] || "bg-ink-100 text-ink-600"}`}>
    {badgeLabels[status] || status}
  </span>
);

// ─── Card ─────────────────────────────────────────────────────
export const Card = ({ children, className = "", ...props }) => (
  <div className={`bg-white rounded-2xl border border-ink-100 shadow-sm ${className}`} {...props}>
    {children}
  </div>
);

// ─── Stat Card ────────────────────────────────────────────────
export const StatCard = ({ label, value, icon, color = "accent" }) => {
  const colors = {
    accent: "text-accent-500 bg-accent-50",
    jade: "text-jade-600 bg-jade-50",
    red: "text-red-500 bg-red-50",
    blue: "text-blue-500 bg-blue-50",
    purple: "text-purple-500 bg-purple-50",
  };
  return (
    <Card className="p-5 flex items-center gap-4">
      <div className={`w-12 h-12 rounded-xl flex items-center justify-center text-xl ${colors[color]}`}>
        {icon}
      </div>
      <div>
        <p className="text-2xl font-display font-bold text-ink-900">{value}</p>
        <p className="text-sm text-ink-500">{label}</p>
      </div>
    </Card>
  );
};

// ─── Modal ────────────────────────────────────────────────────
export const Modal = ({ isOpen, onClose, title, children }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-ink-950/60 backdrop-blur-sm" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl w-full max-w-lg animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-ink-100">
          <h2 className="text-lg font-display font-bold text-ink-900">{title}</h2>
          <button onClick={onClose} className="p-1.5 rounded-lg hover:bg-ink-100 text-ink-500 transition-colors">
            <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
};

// ─── Empty State ──────────────────────────────────────────────
export const EmptyState = ({ icon = "📦", title, description, action }) => (
  <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
    <div className="text-4xl mb-4">{icon}</div>
    <h3 className="text-lg font-display font-semibold text-ink-800 mb-2">{title}</h3>
    {description && <p className="text-sm text-ink-500 max-w-xs mb-6">{description}</p>}
    {action}
  </div>
);
