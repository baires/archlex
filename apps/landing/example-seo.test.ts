import { describe, expect, it } from "vitest";
import { ARCHITECTURE_EXAMPLES } from "../playground/src/examples";
import {
  examplePageDescription,
  examplePageTitle,
  fitMetaDescription,
  META_DESCRIPTION_LIMIT,
  SECURE_VPC_SEO,
} from "./src/data/example-seo";

function exampleById(id: string) {
  const example = ARCHITECTURE_EXAMPLES.find((item) => item.id === id);
  if (!example) {
    throw new Error(`missing example ${id}`);
  }
  return example;
}

describe("example page SEO", () => {
  it("sets the VPC page title and description for AWS VPC searches", () => {
    const example = exampleById(SECURE_VPC_SEO.id);
    expect(examplePageTitle(example)).toBe(SECURE_VPC_SEO.title);
    expect(examplePageDescription(example)).toBe(SECURE_VPC_SEO.description);
    expect(SECURE_VPC_SEO.title.endsWith(" | ArchLex")).toBe(true);
    expect(SECURE_VPC_SEO.description.length).toBeLessThanOrEqual(
      META_DESCRIPTION_LIMIT,
    );
    expect(SECURE_VPC_SEO.description).toMatch(/AWS VPC/);
    expect(SECURE_VPC_SEO.description).toMatch(/public and private subnets/i);
  });

  it("keeps every example meta description within 155 characters and unique", () => {
    const overflow = ARCHITECTURE_EXAMPLES.map((example) => ({
      id: example.id,
      description: examplePageDescription(example),
      length: examplePageDescription(example).length,
    })).filter((item) => item.length > META_DESCRIPTION_LIMIT);
    expect(overflow).toEqual([]);

    const descriptions = ARCHITECTURE_EXAMPLES.map(examplePageDescription);
    expect(new Set(descriptions).size).toBe(descriptions.length);
  });

  it("leaves existing short titles suffixed and trims long descriptions at a word", () => {
    const short = exampleById("minimal-slice");
    expect(examplePageTitle(short)).toBe(
      "AWS Minimal Vertical Slice Architecture Diagram | ArchLex",
    );
    expect(examplePageDescription(short)).toBe(
      "RDS Proxy, RDS Database, and ECS Service. AWS diagram as code.",
    );
    expect(fitMetaDescription("Alpha beta gamma delta epsilon.", 20)).toBe(
      "Alpha beta gamma",
    );
  });
});
