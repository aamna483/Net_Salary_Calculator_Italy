import { getExternalReferencesForPath } from "@/lib/external-references";
import type { ExternalLinkPart } from "@/lib/external-references";
import styles from "./ExternalReferencesLine.module.css";

type ExternalReferencesLineProps = {
  path: string;
  linkClassName?: string;
  className?: string;
};

function renderPart(
  part: ExternalLinkPart,
  refs: ReturnType<typeof getExternalReferencesForPath>,
  linkClass: string | undefined,
  key: number,
) {
  if (part.type === "text") {
    return <span key={key}>{part.value}</span>;
  }

  const reference = part.type === "wiki" ? refs.wikipedia : refs.government;

  return (
    <a
      key={key}
      href={reference.href}
      {...(linkClass ? { className: linkClass } : {})}
      target="_blank"
      rel="noopener noreferrer"
    >
      {reference.anchor}
    </a>
  );
}

export function ExternalReferencesLine({
  path,
  linkClassName,
  className,
}: ExternalReferencesLineProps) {
  const refs = getExternalReferencesForPath(path);
  const linkClass =
    linkClassName === "" ? undefined : linkClassName ?? styles.link;
  const blockClassName = className
    ? `${styles.block} ${className}`
    : styles.block;

  return (
    <div className={blockClassName}>
      {refs.paragraphs.map((paragraph, paragraphIndex) => (
        <p key={paragraphIndex}>
          {paragraph.map((part, partIndex) =>
            renderPart(part, refs, linkClass, partIndex),
          )}
        </p>
      ))}
    </div>
  );
}
