import {
  type ArchitectureExample,
  EXAMPLE_PROVIDER_LABELS,
} from "../../../playground/src/examples";

export const META_DESCRIPTION_LIMIT = 155;

export const SECURE_VPC_SEO = {
  id: "secure-vpc-network",
  title: "AWS VPC Architecture Diagram: Public & Private Subnets | ArchLex",
  description:
    "AWS VPC architecture diagram with public and private subnets: ALB in a public subnet and isolated private subnets for ECS and RDS.",
} as const;

const PROVIDER_SHORT_NAME = {
  aws: "AWS",
  gcp: "GCP",
  k8s: "Kubernetes",
  cloudflare: "Cloudflare",
} as const;

export function examplePageTitle(example: ArchitectureExample): string {
  if (example.id === SECURE_VPC_SEO.id) return SECURE_VPC_SEO.title;

  const shortName = PROVIDER_SHORT_NAME[example.provider];
  const named = /\b(AWS|GCP|Google Cloud|Kubernetes|Cloudflare)\b/.test(
    example.title,
  )
    ? example.title
    : `${shortName} ${example.title}`;
  const heading = /Architecture$/.test(named)
    ? `${named} Diagram`
    : `${named} Architecture Diagram`;
  return heading.length > 55 ? heading : `${heading} | ArchLex`;
}

export function examplePageDescription(example: ArchitectureExample): string {
  if (example.id === SECURE_VPC_SEO.id) return SECURE_VPC_SEO.description;

  const providerName = EXAMPLE_PROVIDER_LABELS[example.provider];
  const base = example.description.replace(/\.\s*$/, "");
  return fitMetaDescription(`${base}. ${providerName} diagram as code.`);
}

export function fitMetaDescription(
  text: string,
  limit = META_DESCRIPTION_LIMIT,
): string {
  if (text.length <= limit) return text;
  const slice = text.slice(0, limit);
  const lastSpace = slice.lastIndexOf(" ");
  const trimmed = (lastSpace > 0 ? slice.slice(0, lastSpace) : slice).trimEnd();
  return trimmed.replace(/[.,;:!?-]+$/, "");
}
