// Katılımcı tablosu: her satırda check-in butonu veya check-in saati bulunur.
import { checkInAction } from "@/app/actions";
import { formatTime } from "@/lib/format";
import type { Registration } from "@/lib/types";
import { CheckIcon, MailIcon, UserCheckIcon, UsersIcon } from "./icons";
import { SubmitButton } from "./SubmitButton";

const AVATAR_TONES = 4;

// "Ayşe Yılmaz" → "AY"
function initials(fullName: string): string {
  const parts = fullName.trim().split(/\s+/).filter(Boolean);
  const letters =
    parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0][0];
  return (letters ?? "").toLocaleUpperCase("tr-TR");
}

export function AttendeeList({
  registrations,
}: {
  registrations: Registration[];
}) {
  if (registrations.length === 0) {
    return (
      <div className="empty-state">
        <span className="empty-state-icon">
          <UsersIcon />
        </span>
        <p className="muted">Henüz kayıtlı katılımcı yok.</p>
      </div>
    );
  }

  return (
    <div className="table-wrapper">
      <table className="stack-table">
        <thead>
          <tr>
            <th>Ad soyad</th>
            <th>E-posta</th>
            <th>Check-in</th>
          </tr>
        </thead>
        <tbody>
          {registrations.map((registration) => (
            <tr key={registration.id}>
              <td className="cell-title">
                <span className="person">
                  <span
                    className={`avatar avatar-tone-${registration.id % AVATAR_TONES}`}
                    aria-hidden="true"
                  >
                    {initials(registration.fullName)}
                  </span>
                  {registration.fullName}
                </span>
              </td>
              <td className="muted">
                <span className="cell-icon">
                  <MailIcon />
                  {registration.email}
                </span>
              </td>
              <td className="cell-nowrap">
                <CheckInCell registration={registration} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CheckInCell({ registration }: { registration: Registration }) {
  const { id, eventId, checkedInAt } = registration;
  if (checkedInAt) {
    return (
      <span className="badge badge-success">
        <CheckIcon />
        {formatTime(checkedInAt)}
      </span>
    );
  }

  return (
    <form action={checkInAction.bind(null, eventId, id)} className="actions">
      <SubmitButton
        className="button button-secondary button-small"
        icon={<UserCheckIcon />}
      >
        Check-in yap
      </SubmitButton>
    </form>
  );
}
