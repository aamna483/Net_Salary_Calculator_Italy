import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildWebApplicationSchema,
  type ArticleSchemaInput,
  type BreadcrumbItem,
} from "@/lib/structured-data";

type PageStructuredDataProps = {
  breadcrumbs: BreadcrumbItem[];
  article?: ArticleSchemaInput;
  webApplication?: boolean;
  extra?: Record<string, unknown> | Record<string, unknown>[];
};

export function PageStructuredData({
  breadcrumbs,
  article,
  webApplication = false,
  extra,
}: PageStructuredDataProps) {
  const schemas: Record<string, unknown>[] = [
    buildBreadcrumbSchema(breadcrumbs),
  ];

  if (article) {
    schemas.push(buildArticleSchema(article));
  }

  if (webApplication) {
    schemas.push(buildWebApplicationSchema());
  }

  if (extra) {
    const extras = Array.isArray(extra) ? extra : [extra];
    schemas.push(...extras);
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemas) }}
    />
  );
}
