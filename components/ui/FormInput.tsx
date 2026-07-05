import { cn } from "@/lib/utils";

interface FormInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

export function FormInput({ label, error, id, className, ...props }: FormInputProps) {
  const inputId = id || props.name;
  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-mocha-brown">
        {label}
        {props.required && <span className="text-rose-red ml-0.5">*</span>}
      </label>
      <input
        id={inputId}
        className={cn(
          "w-full rounded-lg border border-mocha-brown/20 bg-white px-4 py-3 text-deep-brown placeholder:text-deep-brown/40 transition-colors focus:border-mocha-brown focus:outline-none focus:ring-1 focus:ring-mocha-brown",
          error && "border-rose-red focus:border-rose-red focus:ring-rose-red",
          className
        )}
        {...props}
      />
      {error && <p className="text-sm text-rose-red">{error}</p>}
    </div>
  );
}

interface FormTextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label: string;
  error?: string;
}

export function FormTextarea({ label, error, id, className, ...props }: FormTextareaProps) {
  const inputId = id || props.name;
  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-mocha-brown">
        {label}
        {props.required && <span className="text-rose-red ml-0.5">*</span>}
      </label>
      <textarea
        id={inputId}
        className={cn(
          "w-full resize-y rounded-lg border border-mocha-brown/20 bg-white px-4 py-3 text-deep-brown placeholder:text-deep-brown/40 transition-colors focus:border-mocha-brown focus:outline-none focus:ring-1 focus:ring-mocha-brown min-h-[120px]",
          error && "border-rose-red focus:border-rose-red focus:ring-rose-red",
          className
        )}
        {...props}
      />
      {error && <p className="text-sm text-rose-red">{error}</p>}
    </div>
  );
}

interface FormSelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function FormSelect({ label, error, options, id, className, ...props }: FormSelectProps) {
  const inputId = id || props.name;
  return (
    <div className="space-y-1.5">
      <label htmlFor={inputId} className="block text-sm font-medium text-mocha-brown">
        {label}
        {props.required && <span className="text-rose-red ml-0.5">*</span>}
      </label>
      <select
        id={inputId}
        className={cn(
          "w-full rounded-lg border border-mocha-brown/20 bg-white px-4 py-3 text-deep-brown transition-colors focus:border-mocha-brown focus:outline-none focus:ring-1 focus:ring-mocha-brown",
          error && "border-rose-red",
          className
        )}
        {...props}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error && <p className="text-sm text-rose-red">{error}</p>}
    </div>
  );
}
