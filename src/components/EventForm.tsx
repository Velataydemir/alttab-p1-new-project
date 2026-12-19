// Etkinlik oluşturma formu. Hataları gösterebilmek için tarayıcıda çalışır.
"use client";

import { useActionState } from "react";
import { createEventAction } from "@/app/actions";
import { FormErrors } from "./FormErrors";
import {
  CalendarIcon,
  MapPinIcon,
  PlusIcon,
  TypeIcon,
  UsersIcon,
} from "./icons";
import { SubmitButton } from "./SubmitButton";

export function EventForm() {
  const [state, formAction] = useActionState(createEventAction, {
    errors: [],
    values: {},
  });

  return (
    <form action={formAction} className="form" noValidate>
      <label>
        Başlık
        <span className="input-with-icon">
          <TypeIcon />
          <input name="title" defaultValue={state.values.title} />
        </span>
      </label>
      <label>
        Tarih
        <span className="input-with-icon">
          <CalendarIcon />
          <input name="date" type="date" defaultValue={state.values.date} />
        </span>
      </label>
      <label>
        Yer
        <span className="input-with-icon">
          <MapPinIcon />
          <input name="location" defaultValue={state.values.location} />
        </span>
      </label>
      <label>
        Kontenjan
        <span className="input-with-icon">
          <UsersIcon />
          <input
            name="capacity"
            type="number"
            defaultValue={state.values.capacity}
          />
        </span>
      </label>
      <SubmitButton icon={<PlusIcon />}>Etkinliği oluştur</SubmitButton>
      <FormErrors errors={state.errors} />
    </form>
  );
}
