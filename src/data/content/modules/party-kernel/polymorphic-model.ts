import { registerPage } from "../../../repositories/DocsRepository";
import type { DocSection } from "../../../../domain/entities/DocSection";

const sections: DocSection[] = [
  {
    type: "heading",
    level: 2,
    titleKey: "modules.partyKernel.polymorphic.modelTitle",
    id: "party-identity-contract",
  },
  {
    type: "code",
    language: "csharp",
    filename: "Contacts.Domain/Entities",
    code: `// Party.Type is assigned at creation and is immutable through ordinary updates.
public class Party : AuditableEntity<Guid>, ITenantAwareEntity
{
    public Guid? TenantId { get; init; }
    public PartyType Type { get; init; }
    public string DisplayName { get; set; }
}

// Person names preserve the entered full name. Structured parts are optional;
// legacy FirstName/LastName fields are retained without manufacturing a split.
public class PersonProfile : AggregateRoot<Guid>, ITenantAwareEntity
{
    public Guid PartyId { get; init; }
    public string? FullName { get; set; }
    public string? GivenName { get; set; }
    public string? MiddleNames { get; set; }
    public string? FamilyName { get; set; }
    public string? FirstName { get; set; }
    public string? LastName { get; set; }
}

public class OrganizationProfile : AuditableEntity<Guid>, ITenantAwareEntity
{
    public Guid PartyId { get; init; }
    public string LegalName { get; set; }
    public string? TaxId { get; set; }
}`,
  },
  {
    type: "heading",
    level: 2,
    titleKey: "modules.partyKernel.polymorphic.apiTitle",
    id: "safe-party-reads",
  },
  {
    type: "code",
    language: "http",
    filename: "Tenant-scoped profile and lookup routes",
    code: `# Profile uses the encrypted Party ID and a safe typed projection.
GET /api/v1/contacts/{encryptedContactId}/profile
# Requires contacts.view and person-profiles.view or organization-profiles.view.

# Selector results expose encrypted Party IDs and safe summary fields only.
GET /api/v1/contacts/people/lookup?page=1&pageSize=20&search=...
GET /api/v1/contacts/organizations/lookup?page=1&pageSize=20&search=...
# Requires contacts.view and the matching person-profiles.view / organization-profiles.view.
# The server derives tenant scope from the authenticated caller; request tenant IDs are ignored.`,
  },
];

registerPage({
  slug: "modules/party-kernel/polymorphic-model",
  titleKey: "modules.partyKernel.polymorphic.title",
  descriptionKey: "modules.partyKernel.polymorphic.description",
  category: "module-party-kernel",
  order: 2,
  sections,
  relatedSlugs: ["modules/party-kernel-overview", "modules/party-kernel/relationship-graph"],
  lastUpdated: "2026-10-14",
});
