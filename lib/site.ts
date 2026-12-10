// Adresse publique du site. Peut être remplacée via NEXT_PUBLIC_SITE_URL (par exemple pour un
// aperçu de test), sans « / » final.
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://institut-lemoine.fr"
).replace(/\/$/, "");

// Adresse de contact : la boîte doit exister chez le fournisseur du nom de domaine.
export const CONTACT_EMAIL = "contact@institut-lemoine.fr";

export const DONATION_URL =
  "https://www.helloasso.com/associations/institut-lemoine-accessibilite/formulaires/1";

export const SITE_NAME = "Institut Lemoine Accessibilité";

// Uppgifter om föreningen som visas i sidfot, mentions légales och strukturerad data.
export const ORG_RNA = "W751287217";
export const ORG_SIREN = "133 523 639";
export const ORG_SIRET = "133 523 639 00010";
export const ORG_STREET = "1 rue d’Enghien";
export const ORG_POSTAL_CODE = "75010";
export const ORG_CITY = "Paris";

export const SITE_SLOGAN = "Pour un monde numérique sans barrières.";

export const SITE_TOPICS = [
  "Accessibilité numérique",
  "Inclusion numérique",
  "Handicap et numérique",
  "WCAG",
  "RGAA",
  "Logiciels open source",
];

// Ne décrit que la mission de l'association, pas de prestations non encore proposées.
export const SITE_DESCRIPTION =
  "Association française pour l’inclusion numérique : solutions open-source accessibles et accompagnement des organisations vers un web conforme aux WCAG et au RGAA.";
