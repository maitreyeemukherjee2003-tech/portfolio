import { Label } from "@/components/ui/label";

type FormFieldProps = { id: string; label: string; children: React.ReactNode };

/** Label paired with the control that has the same id. */
export function FormField({ id, label, children }: FormFieldProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor={id}>{label}</Label>
      {children}
    </div>
  );
}
