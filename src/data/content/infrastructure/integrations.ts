import { registerPage } from "../../repositories/DocsRepository";
import type { DocSection } from "../../../domain/entities/DocSection";

const sections: DocSection[] = [
  { type: "paragraph", contentKey: "modules.integrations.overview.access" },
  {
    type: "heading",
    level: 2,
    titleKey: "infrastructure.integrations.webhooksTitle",
    id: "webhooks",
  },
  { type: "paragraph", contentKey: "modules.webhooks.description" },
  {
    type: "heading",
    level: 2,
    titleKey: "infrastructure.integrations.apiKeysTitle",
    id: "api-keys",
  },
  { type: "paragraph", contentKey: "modules.integrations.overview.secret" },
  {
    type: "heading",
    level: 2,
    titleKey: "infrastructure.integrations.securityTitle",
    id: "security",
  },
  { type: "paragraph", contentKey: "modules.webhooks.payloadContent" },
  {
    type: "heading",
    level: 2,
    titleKey: "infrastructure.integrations.permissionsTitle",
    id: "permissions",
  },
  { type: "paragraph", contentKey: "modules.integrations.overview.managementIntro" },
];

registerPage({
  slug: "infrastructure/integrations",
  category: "infrastructure",
  order: 13,
  titleKey: "infrastructure.integrations.title",
  descriptionKey: "infrastructure.integrations.description",
  sections,
  relatedSlugs: [
    "modules/integrations-overview",
    "infrastructure/outbox-pattern",
    "modules/webhooks",
    "infrastructure/communication",
  ],
  lastUpdated: "2026-12-27",
});
