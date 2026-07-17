import { InputHTMLAttributes, ReactNode, SelectHTMLAttributes, TextareaHTMLAttributes, forwardRef } from "react";

type FieldShellProps = {
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
};

function FieldShell({ label, hint, error, children }: FieldShellProps) {
  return (
    <label className="field">
      <span className="field__label">{label}</span>
      {children}
      <span className={`field__hint ${error ? "field__hint--error" : ""}`}>{error ?? hint ?? ""}</span>
    </label>
  );
}

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string;
  hint?: string;
  error?: string;
};

export const Input = forwardRef<HTMLInputElement, InputProps>(function Input(
  { label, hint, error, className = "", ...props },
  ref,
) {
  return (
    <FieldShell label={label} hint={hint} error={error}>
      <input ref={ref} className={`field__control ${className}`.trim()} {...props} />
    </FieldShell>
  );
});

type SelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  label: string;
  hint?: string;
  error?: string;
};

export const Select = forwardRef<HTMLSelectElement, SelectProps>(function Select(
  { label, hint, error, className = "", children, ...props },
  ref,
) {
  return (
    <FieldShell label={label} hint={hint} error={error}>
      <select ref={ref} className={`field__control ${className}`.trim()} {...props}>
        {children}
      </select>
    </FieldShell>
  );
});

type TextareaProps = TextareaHTMLAttributes<HTMLTextAreaElement> & {
  label: string;
  hint?: string;
  error?: string;
};

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(function Textarea(
  { label, hint, error, className = "", ...props },
  ref,
) {
  return (
    <FieldShell label={label} hint={hint} error={error}>
      <textarea ref={ref} className={`field__control field__control--textarea ${className}`.trim()} {...props} />
    </FieldShell>
  );
});
