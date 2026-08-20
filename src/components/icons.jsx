export function Icon({ children, className = '', viewBox = '0 0 24 24', ...props }) {
  return (
    <svg viewBox={viewBox} className={className} fill="none" stroke="currentColor" {...props}>
      {children}
    </svg>
  );
}

export const CheckIcon = (props) => <Icon strokeWidth="2.6" {...props}><path d="M5 13l4 4L19 7" /></Icon>;
export const ErrorIcon = (props) => <Icon strokeWidth="2" {...props}><circle cx="12" cy="12" r="9" /><path d="M12 8v4M12 16h.01" /></Icon>;
export const LockIcon = (props) => <Icon strokeWidth="1.8" {...props}><rect x="4" y="11" width="16" height="9" rx="2" /><path d="M8 11V7a4 4 0 0 1 8 0v4" /></Icon>;
export const MailIcon = (props) => <Icon strokeWidth="1.8" {...props}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="M3 7l9 6 9-6" /></Icon>;
export const GlobeIcon = (props) => <Icon strokeWidth="2" {...props}><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18 15 15 0 0 1 0-18z" /></Icon>;
export const ChevronIcon = (props) => <Icon strokeWidth="2.6" {...props}><path d="M6 9l6 6 6-6" /></Icon>;
export const ArrowIcon = (props) => <Icon strokeWidth="2" {...props}><path d="M5 12h14M13 6l6 6-6 6" /></Icon>;
export const BackIcon = (props) => <Icon strokeWidth="2.4" {...props}><path d="M19 12H5M11 18l-6-6 6-6" /></Icon>;
export const EyeIcon = (props) => <Icon strokeWidth="2" {...props}><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" /><circle cx="12" cy="12" r="3" /></Icon>;
export const EyeOffIcon = (props) => <Icon strokeWidth="2" {...props}><path d="M17.9 17.9A10.4 10.4 0 0 1 12 20C5 20 1 12 1 12a19 19 0 0 1 5.1-6M9.9 4.2A10.9 10.9 0 0 1 12 4c7 0 11 8 11 8a19 19 0 0 1-2.2 3.2M1 1l22 22" /></Icon>;
export const MoonIcon = (props) => <Icon strokeWidth="2" {...props}><path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" /></Icon>;
export const SunIcon = (props) => <Icon strokeWidth="2" {...props}><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></Icon>;
