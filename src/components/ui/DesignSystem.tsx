import { AlertCircle, AlertTriangle, CheckCircle2, Info, X } from 'lucide-react';
import React, { useEffect } from 'react';

export type SurfaceTone = 'white' | 'navy' | 'canary' | 'sky' | 'lime' | 'pink' | 'lavender';

const TONE_MAP: Record<SurfaceTone, string> = {
  white: 'bg-white text-[#111111]',
  navy: 'bg-gradient-to-br from-[#1E2A78] to-[#2B3990] text-white',
  canary: 'bg-gradient-to-br from-[#F7D046] to-[#FDE68A] text-[#111111]',
  sky: 'bg-[#56CCF2]/18 text-[#111111]',
  lime: 'bg-[#A3E635]/22 text-[#111111]',
  pink: 'bg-[#FF85C0]/20 text-[#111111]',
  lavender: 'bg-gradient-to-br from-[#6B4CE6] to-[#9B6BFF] text-white',
};

export interface SurfaceCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: SurfaceTone;
  shadow?: 'sm' | 'md' | 'lg' | 'none';
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function SurfaceCard({
  tone = 'white',
  shadow = 'md',
  padding = 'md',
  className = '',
  children,
  ...rest
}: SurfaceCardProps) {
  const shadowCls =
    shadow === 'none'
      ? ''
      : shadow === 'sm'
      ? 'shadow-[3px_3px_0_#111111]'
      : shadow === 'lg'
      ? 'shadow-[6px_6px_0_#111111]'
      : 'shadow-[5px_5px_0_#111111]';

  const padCls =
    padding === 'none'
      ? ''
      : padding === 'sm'
      ? 'p-4'
      : padding === 'lg'
      ? 'p-7 sm:p-9'
      : 'p-5 sm:p-6';

  return (
    <div
      className={`rounded-2xl border-2 border-[#111111] ${TONE_MAP[tone]} ${shadowCls} ${padCls} ${className}`}
      {...rest}
    >
      {children}
    </div>
  );
}

export type ButtonVariant = 'primary' | 'secondary' | 'navy' | 'lime' | 'outline' | 'danger';
export type ButtonSize = 'sm' | 'md' | 'lg';

export interface FestivalButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
}

const BUTTON_VARIANT_MAP: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-[#FF5CA8] to-[#FF85C0] hover:brightness-105 text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0_#111111]',
  secondary:
    'bg-[#FFE600] hover:bg-[#F7D046] text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0_#111111]',
  navy: 'bg-[#1E2A78] hover:bg-[#2B3990] text-[#FFE600] border-2 border-[#111111] shadow-[3px_3px_0_#111111]',
  lime: 'bg-gradient-to-r from-[#A3E635] to-[#84CC16] hover:brightness-105 text-[#111111] border-2 border-[#111111] shadow-[3px_3px_0_#111111]',
  outline:
    'bg-white hover:bg-[#FDE68A]/70 text-[#111111] border-2 border-[#111111] shadow-[2px_2px_0_#111111]',
  danger:
    'bg-white hover:bg-[#FF85C0]/25 text-[#111111] border-2 border-[#111111]',
};

const BUTTON_SIZE_MAP: Record<ButtonSize, string> = {
  sm: 'px-3.5 py-2 text-xs min-h-[36px]',
  md: 'px-5 py-2.5 text-sm min-h-[42px]',
  lg: 'px-6 py-3.5 text-sm sm:text-base min-h-[48px]',
};

export function FestivalButton({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  className = '',
  children,
  ...rest
}: FestivalButtonProps) {
  return (
    <button
      type={type}
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-extrabold whitespace-normal sm:whitespace-nowrap text-center transition-transform duration-150 hover:-translate-y-0.5 disabled:opacity-55 disabled:pointer-events-none cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6B4CE6] ${BUTTON_VARIANT_MAP[variant]} ${BUTTON_SIZE_MAP[size]} ${fullWidth ? 'w-full' : ''} ${className}`}
      {...rest}
    >
      {children}
    </button>
  );
}

export interface PageHeaderProps {
  eyebrow: string;
  title: string;
  description?: string;
  justifyDescription?: boolean;
  action?: React.ReactNode;
}

export function PageHeader({
  eyebrow,
  title,
  description,
  justifyDescription = true,
  action,
}: PageHeaderProps) {
  return (
    <header className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
      <div className="space-y-2.5 max-w-3xl">
        <p className="text-xs font-extrabold uppercase tracking-wider text-[#6B4CE6]">{eyebrow}</p>
        <h1 className="font-display font-extrabold text-3xl sm:text-5xl text-[#1E2A78] tracking-tight text-balance">
          {title}
        </h1>
        {description && (
          <p
            className={`text-sm sm:text-base text-[#111111]/85 leading-relaxed ${
              justifyDescription ? 'text-justify' : ''
            }`}
          >
            {description}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </header>
  );
}

export interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  subtitle?: string;
  dark?: boolean;
  action?: React.ReactNode;
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  dark = false,
  action,
}: SectionHeadingProps) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
      <div className="max-w-2xl">
        <p
          className={`text-xs font-extrabold uppercase tracking-wider mb-1 ${
            dark ? 'text-[#A3E635]' : 'text-[#6B4CE6]'
          }`}
        >
          {eyebrow}
        </p>
        <h2
          className={`font-display font-extrabold text-2xl sm:text-4xl tracking-tight ${
            dark ? 'text-[#FFE600]' : 'text-[#1E2A78]'
          }`}
        >
          {title}
        </h2>
        {subtitle && (
          <p className={`text-sm mt-2 leading-relaxed ${dark ? 'text-white/85' : 'text-[#111111]/80'}`}>
            {subtitle}
          </p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export type BannerType = 'success' | 'error' | 'warning' | 'info';

const BANNER_STYLE: Record<BannerType, { cls: string; Icon: typeof Info }> = {
  success: { cls: 'bg-[#A3E635] text-[#111111]', Icon: CheckCircle2 },
  error: { cls: 'bg-[#FF85C0]/35 text-[#111111]', Icon: AlertCircle },
  warning: { cls: 'bg-[#FFE600] text-[#111111]', Icon: AlertTriangle },
  info: { cls: 'bg-[#56CCF2]/25 text-[#111111]', Icon: Info },
};

export function StatusBanner({
  type,
  title,
  children,
  className = '',
}: {
  type: BannerType;
  title?: string;
  children: React.ReactNode;
  className?: string;
}) {
  const { cls, Icon } = BANNER_STYLE[type];
  return (
    <div
      role={type === 'error' || type === 'warning' ? 'alert' : 'status'}
      className={`rounded-2xl border-2 border-[#111111] shadow-[3px_3px_0_#111111] px-4 py-3.5 flex items-start gap-3 text-sm ${cls} ${className}`}
    >
      <Icon className="w-5 h-5 shrink-0 mt-0.5 text-[#1E2A78]" />
      <div className="space-y-1 leading-relaxed">
        {title && <div className="font-display font-extrabold text-[#1E2A78]">{title}</div>}
        <div className="font-medium">{children}</div>
      </div>
    </div>
  );
}

export const INPUT_BASE_CLS =
  'w-full px-3.5 py-2.5 rounded-xl bg-[#56CCF2]/10 border-2 border-[#111111]/25 text-sm text-[#111111] placeholder:text-[#111111]/45 focus:outline-none focus:border-[#6B4CE6] focus:bg-white transition-colors';

export function FormField({
  htmlFor,
  label,
  required = false,
  error,
  hint,
  className = '',
  children,
}: {
  htmlFor: string;
  label: string;
  required?: boolean;
  error?: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className="block text-xs font-extrabold text-[#111111] mb-1.5">
        {label}{' '}
        {required && (
          <span className="text-[#FF5CA8]" aria-hidden="true">
            *
          </span>
        )}
      </label>
      {children}
      {hint && !error && <p className="text-[11px] text-[#111111]/65 mt-1">{hint}</p>}
      {error && (
        <p id={`${htmlFor}-error`} role="alert" className="text-xs text-[#6B4CE6] mt-1 font-extrabold">
          {error}
        </p>
      )}
    </div>
  );
}

export function ModalDialog({
  open,
  onClose,
  title,
  eyebrow,
  maxWidth = 'max-w-lg',
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  maxWidth?: string;
  children: React.ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-dialog-title"
      className="fixed inset-0 z-50 bg-[#111111]/70 flex items-center justify-center p-3 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className={`w-full ${maxWidth} rounded-2xl bg-white border-2 border-[#111111] shadow-[6px_6px_0_#111111] p-5 sm:p-7 space-y-5 max-h-[90vh] overflow-y-auto`}
      >
        <div className="flex items-start justify-between gap-4 border-b-2 border-[#111111]/15 pb-3.5">
          <div>
            {eyebrow && (
              <p className="text-xs font-extrabold uppercase tracking-wider text-[#6B4CE6]">
                {eyebrow}
              </p>
            )}
            <h2 id="modal-dialog-title" className="font-display font-extrabold text-xl text-[#1E2A78] mt-0.5">
              {title}
            </h2>
          </div>
          <button
            type="button"
            aria-label="Tutup jendela"
            onClick={onClose}
            className="p-2 rounded-xl border-2 border-[#111111]/20 hover:bg-[#FFE600] hover:border-[#111111] text-[#111111] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}
