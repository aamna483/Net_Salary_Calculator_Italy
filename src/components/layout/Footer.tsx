"use client";

import { Heading } from "@/components/ui/Heading";
import Link from "next/link";
import type { IconType } from "react-icons";
import {
  SiFacebook,
  SiInstagram,
  SiPinterest,
  SiQuora,
  SiReddit,
  SiX,
  SiYoutube,
} from "react-icons/si";
import { Logo } from "@/components/brand/Logo";
import { LogoLink } from "@/components/brand/LogoLink";
import {
  FOOTER_INFO_LINKS,
  FOOTER_NAV,
  LEGAL_LINKS,
  SITE_DESCRIPTION,
  SOCIAL_LINKS,
} from "@/lib/constants";
import styles from "./Footer.module.css";

type SocialPlatform = (typeof SOCIAL_LINKS)[number]["platform"];

const SOCIAL_ICONS: Record<SocialPlatform, IconType> = {
  youtube: SiYoutube,
  facebook: SiFacebook,
  instagram: SiInstagram,
  x: SiX,
  reddit: SiReddit,
  quora: SiQuora,
  pinterest: SiPinterest,
};

function SocialIcon({ platform }: { platform: SocialPlatform }) {
  const Icon = SOCIAL_ICONS[platform];
  return <Icon className={styles.socialIcon} aria-hidden />;
}

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className="container">
        <div className={styles.grid}>
          <div className={styles.brand}>
            <LogoLink className={styles.brandLink}>
              <Logo size="footer" />
            </LogoLink>
            <p>{SITE_DESCRIPTION}</p>
          </div>

          <div className={styles.column}>
            <Heading level={4}>Navigazione</Heading>
            <ul>
              {FOOTER_NAV.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <Heading level={4}>Legale</Heading>
            <ul>
              {LEGAL_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <Heading level={4}>Informazioni</Heading>
            <ul>
              {FOOTER_INFO_LINKS.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className={styles.column}>
            <Heading level={4}>Seguici</Heading>
            <p className={styles.socialText}>
              Resta aggiornato su stipendio, tasse e novità fiscali 2026.
            </p>
            <div className={styles.social}>
              {SOCIAL_LINKS.map((s) => (
                <a
                  key={s.platform}
                  href={s.href}
                  aria-label={s.label}
                  data-platform={s.platform}
                  className={styles.socialLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className={styles.socialGlow} aria-hidden />
                  <span className={styles.socialRing} aria-hidden />
                  <SocialIcon platform={s.platform} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.disclaimer}>
            I risultati sono stime a scopo informativo. Per consulenza ufficiale
            rivolgiti a un professionista qualificato.
          </p>
          <p className={styles.copyright}>
            © {new Date().getFullYear()} Calcolo Stipendio. Tutti i diritti riservati.
          </p>
        </div>
      </div>
    </footer>
  );
}
