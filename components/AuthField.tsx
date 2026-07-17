type AuthFieldProps = {
  label: string;
  id: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
  placeholder?: string;
};

export function AuthField({
  label,
  id,
  name,
  type = "text",
  required = false,
  autoComplete,
  placeholder,
}: AuthFieldProps) {
  return (
    <div>
      <label
        htmlFor={id}
        className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-brass"
      >
        {label}
      </label>
      <input
        id={id}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className="w-full rounded-sm border border-ink/15 bg-muslin px-3 py-2.5 text-ink transition-colors placeholder:text-ink-soft/50 focus:border-madder focus:outline-none focus:ring-1 focus:ring-madder/30"
      />
    </div>
  );
}
