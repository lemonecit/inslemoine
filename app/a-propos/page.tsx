import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "À propos",
  description:
    "L’Institut Lemoine Accessibilité est une association à but non lucratif basée à Paris, dédiée à l’accessibilité numérique selon les WCAG 2.2 et le RGAA.",
  alternates: { canonical: "/a-propos" },
};

export default function AProposPage() {
  return (
    <LegalPage eyebrow="Notre association" title="À propos">
      <p>
        <strong>Institut Lemoine Accessibilité</strong> est une association à
        but non lucratif régie par la loi du 1<sup>er</sup> juillet 1901,
        basée à Paris.
      </p>
      <p>
        Notre mission est de promouvoir et de rendre concrète l’accessibilité
        numérique pour toutes et tous, conformément aux référentiels
        internationaux <strong>WCAG 2.2</strong> et français{" "}
        <strong>RGAA</strong>.
      </p>
      <p>
        Nous accompagnons les citoyens, les associations et les organisations
        à travers l’éducation, la sensibilisation et le développement d’outils
        numériques libres et accessibles, afin que personne ne soit exclu des
        services en ligne essentiels.
      </p>
    </LegalPage>
  );
}
