import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Nos projets",
  description:
    "Outils libres d’accessibilité, audit et sensibilisation RGAA / WCAG 2.2, formation et inclusion numérique : les trois axes d’action de l’Institut Lemoine Accessibilité.",
  alternates: { canonical: "/nos-projets" },
};

export default function NosProjetsPage() {
  return (
    <LegalPage eyebrow="Nos actions" title="Nos projets">
      <p>Nos actions s’articulent autour de trois axes prioritaires :</p>
      <ul>
        <li>
          <strong>Outils libres d’accessibilité :</strong> développement
          d’utilitaires gratuits permettant d’analyser, de corriger et
          d’améliorer l’accessibilité des documents numériques (PDF
          accessibles, navigation au clavier, compatibilité lecteurs d’écran).
        </li>
        <li>
          <strong>Audit et sensibilisation RGAA / WCAG 2.2 :</strong>{" "}
          accompagnement méthodologique et ressources pédagogiques pour aider
          les créateurs de contenus et développeurs à concevoir des interfaces
          inclusives.
        </li>
        <li>
          <strong>Formation et inclusion numérique :</strong> ateliers et
          guides pratiques destinés aux publics éloignés du numérique et aux
          personnes en situation de handicap.
        </li>
      </ul>
    </LegalPage>
  );
}
