"use client";

import { useState } from "react";
import { AlertCircle, Eye, EyeOff, Lock } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { getPasswordStrength } from "@/lib/validation/auth";
import { cn } from "@/lib/utils";

const STRENGTH_COLORS = ["", "bg-red-500", "bg-amber-500", "bg-teal-500", "bg-emerald-600"];

interface PasswordFieldProps {
  label: string;
  name: string;
  error?: string;
  required?: boolean;
  autoComplete: "current-password" | "new-password";
  showStrength?: boolean;
}

export function PasswordField({ label, name, error, required, autoComplete, showStrength }: PasswordFieldProps) {
  const [visible, setVisible] = useState(false);
  const [value, setValue] = useState("");
  const strength = getPasswordStrength(value);
  const errorId = `${name}-error`;

  return (
    <div className="space-y-2">
      <Label htmlFor={name}>
        {label}
        {required && <span className="text-red-600">*</span>}
      </Label>
      <div className="relative">
        <Lock className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-slate-500" />
        <Input
          id={name}
          name={name}
          type={visible ? "text" : "password"}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          autoComplete={autoComplete}
          required={required}
          aria-invalid={!!error}
          aria-describedby={error ? errorId : undefined}
          className="h-11 px-10"
        />
        <button
          type="button"
          onClick={() => setVisible((v) => !v)}
          aria-label={visible ? "Masquer le mot de passe" : "Afficher le mot de passe"}
          className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-700"
        >
          {visible ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
        </button>
      </div>

      {showStrength && (
        <div className="space-y-1.5" aria-live="polite">
          <div className="grid grid-cols-4 gap-1.5">
            {[1, 2, 3, 4].map((i) => (
              <span
                key={i}
                className={cn("h-1 rounded-full", i <= strength.score ? STRENGTH_COLORS[strength.score] : "bg-slate-200")}
              />
            ))}
          </div>
          <p className="text-xs text-slate-500">
            Force : {strength.label} — 8 caractères minimum, dont un chiffre.
          </p>
        </div>
      )}

      {error && (
        <p id={errorId} className="flex items-center gap-1.5 text-sm text-red-600">
          <AlertCircle className="size-4 shrink-0" />
          {error}
        </p>
      )}
    </div>
  );
}