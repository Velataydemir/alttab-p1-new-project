// Etkinliğin kayıtlı, check-in yapan ve boş kontenjan sayılarını gösterir.
import type { EventSummary } from "@/lib/types";
import { TicketIcon, UserCheckIcon, UsersIcon } from "./icons";

export function SummaryCard({ summary }: { summary: EventSummary }) {
  return (
    <dl className="summary-card">
      <div className="stat stat-primary">
        <dt>
          <span className="stat-icon">
            <UsersIcon />
          </span>
          Kayıtlı
        </dt>
        <dd>{summary.registered}</dd>
      </div>
      <div className="stat stat-success">
        <dt>
          <span className="stat-icon">
            <UserCheckIcon />
          </span>
          Check-in yapan
        </dt>
        <dd>{summary.checkedIn}</dd>
      </div>
      <div
        className={`stat ${summary.available > 0 ? "stat-info" : "stat-warning"}`}
      >
        <dt>
          <span className="stat-icon">
            <TicketIcon />
          </span>
          Boş kontenjan
        </dt>
        <dd>{summary.available}</dd>
      </div>
    </dl>
  );
}
