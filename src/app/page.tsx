// Ana sayfa: tarihe göre sıralı etkinlik listesi.
import Link from "next/link";
import { connection } from "next/server";
import {
  CalendarIcon,
  CalendarXIcon,
  MapPinIcon,
  UsersIcon,
} from "@/components/icons";
import { formatDate } from "@/lib/format";
import { listEvents } from "@/lib/services";

// Doluluk oranına göre rozet ve çubuk rengi: dolu, az kaldı (%80 ve üzeri) veya normal.
function occupancy(registered: number, capacity: number) {
  const percent =
    capacity > 0 ? Math.min(100, Math.round((registered / capacity) * 100)) : 0;
  const level =
    registered >= capacity ? "is-full" : percent >= 80 ? "is-high" : "is-low";
  return { percent, level };
}

export default async function HomePage() {
  await connection(); // sayfa derlemede değil, her istekte güncel veriyle üretilsin
  const events = listEvents();

  return (
    <>
      <header className="page-header">
        <div className="page-title">
          <span className="page-icon">
            <CalendarIcon />
          </span>
          <h1>Etkinlikler</h1>
        </div>
      </header>
      {events.length === 0 ? (
        <div className="empty-state">
          <span className="empty-state-icon">
            <CalendarXIcon />
          </span>
          <p className="muted">Henüz etkinlik yok.</p>
        </div>
      ) : (
        <div className="table-wrapper">
          <table className="stack-table">
            <thead>
              <tr>
                <th>Başlık</th>
                <th>Tarih</th>
                <th>Yer</th>
                <th>Kayıtlı / Kontenjan</th>
              </tr>
            </thead>
            <tbody>
              {events.map((event) => {
                const { percent, level } = occupancy(
                  event.registeredCount,
                  event.capacity,
                );
                return (
                  <tr key={event.id}>
                    <td className="cell-title">
                      <Link href={`/events/${event.id}`}>{event.title}</Link>
                    </td>
                    <td className="cell-nowrap">
                      <span className="cell-icon">
                        <CalendarIcon />
                        {formatDate(event.date)}
                      </span>
                    </td>
                    <td>
                      <span className="cell-icon">
                        <MapPinIcon />
                        {event.location}
                      </span>
                    </td>
                    <td data-label="Kayıtlı / Kontenjan">
                      <div className={`occupancy ${level}`}>
                        <span className="occupancy-text">
                          <UsersIcon />
                          {event.registeredCount} / {event.capacity}
                          <span className="badge occupancy-badge">
                            %{percent}
                          </span>
                        </span>
                        <span className="meter" aria-hidden="true">
                          <span
                            className="meter-bar"
                            style={{ width: `${percent}%` }}
                          />
                        </span>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
