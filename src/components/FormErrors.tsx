// Formların altında gösterilen hata listesi.
import { CircleAlertIcon } from "./icons";

export function FormErrors({ errors }: { errors: string[] }) {
  if (errors.length === 0) return null;

  return (
    <div className="form-errors" role="alert">
      <CircleAlertIcon />
      <ul>
        {errors.map((error) => (
          <li key={error}>{error}</li>
        ))}
      </ul>
    </div>
  );
}
