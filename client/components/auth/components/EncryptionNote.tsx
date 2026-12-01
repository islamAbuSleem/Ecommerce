import { Icon } from "@/components/ui/components/Icon";

export function EncryptionNote() {
  return (
    <div className="mt-4 flex items-center justify-center gap-2 text-text-secondary">
      <Icon size="xs">lock</Icon>
      <span className="text-caption">Sign-in is kept in an HTTP-only session cookie.</span>
    </div>
  );
}
