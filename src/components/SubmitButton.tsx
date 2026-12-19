// Form gönderim butonu: gönderim sürerken pasifleşir ve dönen yükleniyor ikonu gösterir.
"use client";

import type { ReactNode } from "react";
import { useFormStatus } from "react-dom";
import { LoaderIcon } from "./icons";

export function SubmitButton({
  children,
  icon,
  className = "button",
}: {
  children: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  const { pending } = useFormStatus();

  return (
    <button className={className} disabled={pending} aria-busy={pending}>
      {pending ? <LoaderIcon /> : icon}
      {children}
    </button>
  );
}
