// Yeni etkinlik oluşturma sayfası.
import { EventForm } from "@/components/EventForm";
import { CalendarPlusIcon } from "@/components/icons";

export default function NewEventPage() {
  return (
    <>
      <header className="page-header">
        <div className="page-title">
          <span className="page-icon">
            <CalendarPlusIcon />
          </span>
          <h1>Yeni etkinlik</h1>
        </div>
      </header>
      <div className="card card-form">
        <EventForm />
      </div>
    </>
  );
}
