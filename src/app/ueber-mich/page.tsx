import type { Metadata } from "next";
import "@/styles/UeberMichPage.css";

export const metadata: Metadata = {
  title: "Über mich",
  description:
    "Dr. med. Carmen Müller über ihren Weg zur Kinderärztin – von Stuttgart über England bis zur eigenen Praxis in Heidelberg-Handschuhsheim.",
  alternates: { canonical: "/ueber-mich/" },
};

export default function UeberMichPage() {
  return (
    <div className="page-content ueber-mich-content">
      <h2 className="page-title">Über mich</h2>

      <div className="ueber-mich-layout">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          className="ueber-mich-photo"
          src="/img/carmen-kind.jpg"
          alt="Dr. med. Carmen Müller als Kind"
        />

        <div className="ueber-mich-text">
          <p>Dass ich Kinderärztin werden möchte, wusste ich schon sehr früh!</p>

          <p>
            Geboren und aufgewachsen in Stuttgart, im Ruhrgebiet studiert – und
            wieder zurück im Schwabenland, wo ich meine Facharztausbildung am
            Olgahospital in Stuttgart begann. Weitere Stationen führten mich nach
            England (Kent, in der Nähe von London), bevor ich meine Facharztzeit
            in Heidelberg abschloss.
          </p>

          <p>
            Seit 2004 bin ich in Heidelberg-Handschuhsheim niedergelassen. Von
            2019 bis 2024 war ich zudem – gemeinsam mit weiteren Kolleg:innen –
            anteilig für die Neugeborenenbetreuung am St. Elisabeth-Krankenhaus
            zuständig.
          </p>

          <p>
            Als Mama von zwei – wie könnte es anders sein – großartigen,
            inzwischen erwachsenen Kindern habe ich nie aufgehört, mich von der
            Faszination, die Kinderaugen ausstrahlen, anstecken zu lassen.
          </p>
        </div>
      </div>
    </div>
  );
}
