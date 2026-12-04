import Link from "next/link";
import BrandLink from "@/components/BrandLink";
import BrandMark from "@/components/BrandMark";
import ConsentManageButton from "@/components/ConsentManageButton";
import {
  CONTACT_EMAIL,
  ORG_CITY,
  ORG_POSTAL_CODE,
  ORG_RNA,
  ORG_SIREN,
  ORG_STREET,
} from "@/lib/site";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <BrandLink className="brand footer-brand">
          <BrandMark />
          <span className="brand-text">
            <span>Institut Lemoine</span>
            <span>Accessibilité</span>
          </span>
        </BrandLink>
        <address className="footer-identity">
          <p>Association régie par la loi du 1<sup>er</sup> juillet 1901</p>
          <p>
            <strong>RNA :</strong> {ORG_RNA} | <strong>SIREN :</strong> {ORG_SIREN}
          </p>
          <p>
            <strong>Siège social :</strong> {ORG_STREET}, {ORG_POSTAL_CODE} {ORG_CITY}, France
          </p>
          <p>
            <strong>Président et directeur de la publication :</strong> Pierre
                        LEMON
          </p>
          <p>
            <strong>Contact :</strong>{" "}
            <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
          </p>
        </address>
        <nav aria-label="L’association">
          <ul className="footer-links">
            <li>
              <Link href="/a-propos" prefetch={false}>À propos</Link>
            </li>
            <li>
              <Link href="/nos-projets" prefetch={false}>Nos projets</Link>
            </li>
            <li>
              <Link href="/nous-soutenir" prefetch={false}>Nous soutenir</Link>
            </li>
          </ul>
        </nav>
        <nav aria-label="Informations légales">
          <ul className="footer-links">
            <li>
              <Link href="/declaration-accessibilite" prefetch={false}>
                Déclaration d’accessibilité
              </Link>
            </li>
            <li>
              <Link href="/mentions-legales" prefetch={false}>Mentions légales</Link>
            </li>
            <li>
              <Link href="/confidentialite" prefetch={false}>Politique de confidentialité</Link>
            </li>
            <ConsentManageButton />
          </ul>
        </nav>
      </div>
    </footer>
  );
}
