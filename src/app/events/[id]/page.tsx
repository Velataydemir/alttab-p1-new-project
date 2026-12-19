// Etkinlik detayı: bilgiler, özet kartı, kayıt formu ve katılımcı listesi.
import { notFound } from "next/navigation";
import { AttendeeList } from "@/components/AttendeeList";
import {
  CalendarCheckIcon,
  CalendarIcon,
  MapPinIcon,
  TriangleAlertIcon,
  UserPlusIcon,
  UsersIcon,
} from "@/components/icons";
import { RegistrationForm } from "@/components/RegistrationForm";
import { SummaryCard } from "@/components/SummaryCard";
import { formatDate } from "@/lib/format";
import { getEventDetail } from "@/lib/services";

interface Props {
  params: Promise<{ id: string }>;
}

export default async function EventDetailPage({ params }: Props) {
  const { id } = await params;
  const detail = getEventDetail(Number(id));
  if (!detail.ok) notFound();

  const { event, registrations, summary } = detail.value;

  return (
    <>
      <header className="page-header">
        <div className="page-title">
          <span className="page-icon">
            <CalendarCheckIcon />
          </span>
          <h1>{event.title}</h1>
        </div>
        <ul className="event-meta">
          <li>
            <CalendarIcon />
            {formatDate(event.date)}
          </li>
          <li>
            <MapPinIcon />
            {event.location}
          </li>
          <li>
            <UsersIcon />
            Kontenjan: {event.capacity}
          </li>
        </ul>
      </header>
      <SummaryCard summary={summary} />

      <div className="detail-grid">
        <section className="card">
          <h2 className="card-title">
            <UserPlusIcon />
            Katılımcı kaydı
          </h2>
          {summary.available > 0 ? (
            <RegistrationForm eventId={event.id} />
          ) : (
            <p className="notice" role="status">
              <TriangleAlertIcon />
              Bu etkinliğin kontenjanı doldu, yeni kayıt alınamıyor.
            </p>
          )}
        </section>

        <section className="card card-flush">
          <h2 className="card-title">
            <UsersIcon />
            Katılımcılar
          </h2>
          <AttendeeList registrations={registrations} />
        </section>
      </div>
    </>
  );
}
