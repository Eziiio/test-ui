import { cva } from 'class-variance-authority';
import { cn } from '../lib/cn';
import { ErrorIcon, EyeIcon, EyeOffIcon } from './icons';

export const buttonVariants = cva('btn', {
  variants: {
    variant: {
      primary: 'btn-primary',
      ghost: 'btn-ghost',
      outline: 'btn-outline',
      danger: 'btn-danger',
    },
    size: {
      default: '',
      large: 'loginbig',
    },
  },
  defaultVariants: { variant: 'primary', size: 'default' },
});

export function Button({ variant, size, className, children, loading = false, ...props }) {
  return (
    <button className={cn(buttonVariants({ variant, size }), className, loading && 'is-loading')} {...props}>
      {loading && <span className="spinner-sm" aria-hidden="true" />}
      {children}
    </button>
  );
}

export function Field({ label, htmlFor, children }) {
  return <div className="field"><label htmlFor={htmlFor}>{label}</label>{children}</div>;
}

export function PasswordField({ id, value, onChange, placeholder = '••••••••', visible, onToggle, onInput }) {
  return (
    <div className="pwfield">
      <input id={id} type={visible ? 'text' : 'password'} value={value} onChange={onChange} onInput={onInput} placeholder={placeholder} autoComplete="off" />
      <button type="button" className="pweye" onClick={onToggle} tabIndex={-1} aria-label={visible ? 'Hide password' : 'Show password'}>
        {visible ? <EyeIcon /> : <EyeOffIcon />}
      </button>
    </div>
  );
}

export function FormError({ show, children }) {
  return <div className={cn('formerr', show && 'show')} role="alert"><ErrorIcon /><span>{children}</span></div>;
}

export function Checkbox({ checked, onChange, children }) {
  return (
    <label className="check">
      <input type="checkbox" checked={checked} onChange={onChange} />
      <span className="box"><svg viewBox="0 0 24 24" strokeWidth="3"><path d="M5 13l4 4L19 7" /></svg></span>
      <span>{children}</span>
    </label>
  );
}
