import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Nous soutenir",
  description:
    "Soutenez l’Institut Lemoine Accessibilité : adhésion, dons, partenariats et mécénat pour maintenir des outils d’accessibilité gratuits.",
  alternates: { canonical: "/nous-soutenir" },
};

export default function NousSoutenirPage() {
  return (
    <LegalPage eyebrow="Agir avec nous" title="Nous soutenir">
      <p>
        <strong>Institut Lemoine Accessibilité</strong> est une association
        indépendante qui a vocation à être financée par les dons, les
        adhésions et les subventions dédiées à l’inclusion numérique.
      </p>
      <p>
        Votre soutien permettra de maintenir nos outils d’accessibilité
        gratuits et accessibles à tous, et de financer nos actions de
        formation.
      </p>
      <ul>
        <li>
          <strong>Adhérer à l’association</strong> ou{" "}
          <strong>faire un don</strong> : contactez-nous directement à{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> pour obtenir
          nos coordonnées bancaires ou connaître les modalités d’adhésion.
        </li>
        <li>
          <strong>Partenariats et mécénat :</strong> écrivez-nous à{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> pour
          soutenir un projet spécifique ou collaborer sur une initiative
          d’accessibilité.
        </li>
      </ul>
    </LegalPage>
  );
}
