// Katılımcı kayıt formu. Hataları gösterebilmek için tarayıcıda çalışır.
"use client";

import { useActionState } from "react";
import { registerAttendeeAction } from "@/app/actions";
import { FormErrors } from "./FormErrors";
import { CheckIcon, MailIcon, UserIcon } from "./icons";
import { SubmitButton } from "./SubmitButton";

export function RegistrationForm({ eventId }: { eventId: number }) {
  const [state, formAction] = useActionState(
    registerAttendeeAction.bind(null, eventId),
    { errors: [], values: {} },
  );

  return (
    <form action={formAction} className="form" noValidate>
      <label>
        Ad soyad
        <span className="input-with-icon">
          <UserIcon />
          <input name="fullName" defaultValue={state.values.fullName} />
        </span>
      </label>
      <label>
        E-posta
        <span className="input-with-icon">
          <MailIcon />
          <input name="email" type="email" defaultValue={state.values.email} />
        </span>
      </label>
      <SubmitButton icon={<CheckIcon />}>Kaydet</SubmitButton>
      <FormErrors errors={state.errors} />
    </form>
  );
}
