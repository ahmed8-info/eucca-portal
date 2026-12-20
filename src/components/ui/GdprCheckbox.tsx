import React from "react";

interface GdprCheckboxProps {
  id: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
  label: string;
  required?: boolean;
}

export function GdprCheckbox({
  id,
  checked,
  onChange,
  label,
  required = true,
}: GdprCheckboxProps) {
  return (
    <label htmlFor={id} className="flex items-start gap-2.5 cursor-pointer select-none">
      <input
        id={id}
        type="checkbox"
        checked={checked}
        required={required}
        onChange={(e) => onChange(e.target.checked)}
        className="mt-0.5 w-4 h-4 accent-[#04218a] rounded-[2px] border border-grey-30 shrink-0"
      />
      <span className="font-ui text-xs text-ink leading-relaxed">{label}</span>
    </label>
  );
}
