// Var olmayan sayfa ve etkinliklerde gösterilir.
import Link from "next/link";
import { ArrowLeftIcon, CompassIcon } from "@/components/icons";

export default function NotFoundPage() {
  return (
    <section className="not-found">
      <span className="not-found-icon">
        <CompassIcon />
      </span>
      <p className="not-found-code">404</p>
      <h1>Aradığınız sayfa bulunamadı</h1>
      <Link href="/" className="button button-secondary">
        <ArrowLeftIcon />
        Ana sayfaya dön
      </Link>
    </section>
  );
}
