import type { InputHTMLAttributes, ReactNode } from "react";
import { useFormContext, type RegisterOptions } from "react-hook-form";
import type { CheckoutValues } from "./schema";

export const inputClass =
  "h-12 w-full rounded-xl border border-line bg-card px-4 text-sm text-ink outline-none transition placeholder:text-muted focus:border-brand focus:ring-4 focus:ring-brand/10 aria-[invalid=true]:border-rose-500 aria-[invalid=true]:ring-rose-500/10";

interface FieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "name"> {
  name: keyof CheckoutValues;
  label: string;
  hint?: ReactNode;
  options?: RegisterOptions<CheckoutValues>;
}

export function Field({ name, label, hint, options, className, ...props }: FieldProps) {
  const {
    register,
    formState: { errors },
  } = useFormContext<CheckoutValues>();
  const error = errors[name]?.message as string | undefined;
  const id = `co-${name}`;

  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-semibold text-ink">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        {...register(name, options)}
        {...props}
        className={inputClass}
      />
      {hint && !error && <p className="mt-1 text-xs text-muted">{hint}</p>}
      {error && (
        <p id={`${id}-error`} className="mt-1.5 text-xs font-medium text-rose-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
