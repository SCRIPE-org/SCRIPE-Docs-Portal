import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import { ApiTable } from "./ApiTable";
import { DocsI18nProvider } from "../../providers/DocsI18nProvider";

describe("ApiTable", () => {
  it("renders optional ep.permission badges alongside auth status without adding empty chips", () => {
    const html = renderToStaticMarkup(
      <DocsI18nProvider>
        <ApiTable
          endpoints={[
            {
              method: "GET",
              path: "/api/v1/webhooks/summary",
              descriptionKey: "modules.webhooks.summaryEndpointDesc",
              auth: "Bearer JWT",
              permission: "webhooks.view",
            },
            {
              method: "POST",
              path: "/api/v1/integrations/apikeys/{id}/rotate",
              descriptionKey: "modules.integrations.api.RotateApiKey",
              auth: "Required",
              permission: "apikeys.update",
            },
            {
              method: "GET",
              path: "/api/v1/webhooks/health",
              descriptionKey: "apiReference.webhookEmailApi.listWebhooksDesc",
              auth: "",
            },
          ]}
        />
      </DocsI18nProvider>,
    );

    expect(html).toContain("/api/v1/webhooks/summary");
    expect(html).toContain('class="docs-permission-badge');
    expect(html).toContain('dir="ltr">webhooks.view</code>');
    expect(html).toContain('dir="ltr">apikeys.update</code>');
    expect(html.match(/docs-permission-badge/g)).toHaveLength(2);
  });
});
