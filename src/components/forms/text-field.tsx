import type { ComponentProps } from "react";
import { AlertCircle, type LucideIcon } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";

interface TextFieldProps extends ComponentProps<typeof Input> {
  label: string;
  name: string;
  error?: string;
  icon?: LucideIcon;
}

export function TextField({ label, name, error, icon: Icon, required, className, ...props }: TextFieldProps) {
  const errorId = `${name}-error`;
  return (
    <div className="space-y-2">
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-red-600">*</span>}
      </Label>
      <div className="relative">
        {Icon && <Icon className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />}
        <Input
          id={name}
          name={name}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className={cn("h-11", Icon && "pl-10", error && "pr-10", className)}
          {...props}
        />
        {error && (
          <AlertCircle className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-red-600" />
        )}
      </div>
      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-sm text-red-600">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}