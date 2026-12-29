import React from 'react';

interface BaseFieldProps {
  id: string;
  label: string;
  error?: string;
  hint?: string;
  required?: boolean;
}

export function FormInput({
  id,
  label,
  error,
  hint,
  required,
  className = '',
  ...props
}: BaseFieldProps & React.InputHTMLAttributes<HTMLInputElement>) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-[#19263A]">
        {label}
        {required && <span className="ml-1 text-[#F15A24]" aria-hidden="true">*</span>}
      </label>
      <input
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-[#19263A] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
            : 'border-slate-300 focus:border-[#274A9B] focus:ring-[#274A9B]/15'
        } ${className}`}
        {...props}
      />
      {hint && !error && <p className="text-xs text-[#667085]">{hint}</p>}
      {error && (
        <p id={errorId} className="text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export interface SelectOption {
  value: string;
  label: string;
}

export function SelectInput({
  id,
  label,
  options,
  placeholder,
  error,
  required,
  className = '',
  ...props
}: BaseFieldProps &
  React.SelectHTMLAttributes<HTMLSelectElement> & {
    options: SelectOption[];
    placeholder?: string;
  }) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-[#19263A]">
        {label}
        {required && <span className="ml-1 text-[#F15A24]" aria-hidden="true">*</span>}
      </label>
      <select
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full min-h-[46px] rounded-xl border bg-white px-4 py-2.5 text-sm sm:text-base text-[#19263A] transition-colors focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
            : 'border-slate-300 focus:border-[#274A9B] focus:ring-[#274A9B]/15'
        } ${className}`}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && (
        <p id={errorId} className="text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

export function TextareaField({
  id,
  label,
  error,
  hint,
  required,
  className = '',
  ...props
}: BaseFieldProps & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const errorId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="block text-sm font-semibold text-[#19263A]">
        {label}
        {required && <span className="ml-1 text-[#F15A24]" aria-hidden="true">*</span>}
      </label>
      <textarea
        id={id}
        required={required}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`w-full rounded-xl border bg-white px-4 py-3 text-sm sm:text-base text-[#19263A] placeholder:text-slate-400 transition-colors focus:outline-none focus:ring-2 ${
          error
            ? 'border-red-500 focus:border-red-600 focus:ring-red-200'
            : 'border-slate-300 focus:border-[#274A9B] focus:ring-[#274A9B]/15'
        } ${className}`}
        {...props}
      />
      {hint && !error && <p className="text-xs text-[#667085]">{hint}</p>}
      {error && (
        <p id={errorId} className="text-xs font-medium text-red-600" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
