import { Input } from "@/components/ui/components/Input";

type Props = {
  id?: string;
  label?: string;
  placeholder?: string;
  value: string;
  onChange: (value: string) => void;
};

export function EmailField({
  id = "email",
  label = "Email address",
  placeholder = "you@example.com",
  value,
  onChange,
}: Props) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-semibold text-ink" htmlFor={id}>
        {label}
      </label>
      <Input
        id={id}
        type="email"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        icon="mail"
        iconPosition="left"
        autoComplete="email"
        required
      />
    </div>
  );
}
