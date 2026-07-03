import { getExternalReferencesForPath } from "@/lib/external-references";
import styles from "./ExternalReferencesLine.module.css";

type ExternalReferencesLineProps = {
  path: string;
  linkClassName?: string;
  className?: string;
};

export function ExternalReferencesLine({
  path,
  linkClassName,
  className,
}: ExternalReferencesLineProps) {
  const refs = getExternalReferencesForPath(path);
  const linkClass =
    linkClassName === "" ? undefined : linkClassName ?? styles.link;

  return (
    <p className={className}>
      Per approfondire:{" "}
      <a
        href={refs.wikipedia.href}
        {...(linkClass ? { className: linkClass } : {})}
        target="_blank"
        rel="noopener noreferrer"
      >
        {refs.wikipedia.label}
      </a>{" "}
      e{" "}
      <a
        href={refs.government.href}
        {...(linkClass ? { className: linkClass } : {})}
        target="_blank"
        rel="noopener noreferrer"
      >
        {refs.government.label}
      </a>
      .
    </p>
  );
}
