import { describe, expect, it } from "vitest";
import { DocsRepository } from "../data/repositories/DocsRepository";
import "../data/content/api-reference/webhook-email-api";
import { ar } from "./pages/api-reference/ar";
import { de } from "./pages/api-reference/de";
import { en } from "./pages/api-reference/en";
import { es } from "./pages/api-reference/es";
import { fr } from "./pages/api-reference/fr";
import { ru } from "./pages/api-reference/ru";
import { zh } from "./pages/api-reference/zh";

const sections = new DocsRepository().getPage("api-reference/webhook-email-api")?.sections ?? [];
const endpoints = sections.flatMap((section) => ("endpoints" in section ? section.endpoints : []));
const examples = sections.flatMap((section) => (section.type === "tabs" ? section.tabs : []));

describe("manual email recipient contract", () => {
  it("keeps lookup separate from sending", () => {
    expect(endpoints).toContainEqual(
      expect.objectContaining({
        path: "/api/v1/emails/search-recipients",
        method: "GET",
        auth: "emails.view",
      }),
    );
    expect(endpoints).toContainEqual(
      expect.objectContaining({
        path: "/api/v1/emails/send",
        method: "POST",
        auth: "emails.create",
      }),
    );
  });

  it("uses the manual and bulk command shapes", () => {
    const request = (route: string) =>
      JSON.parse(
        examples.find((tab) => tab.filename === "POST /emails/" + route + " — Request")?.code ??
          "null",
      );
    expect(request("send")).toMatchObject({
      recipientType: "CustomerAccount",
      recipientEmail: expect.any(String),
      subject: expect.any(String),
      body: expect.any(String),
    });
    expect(request("send-bulk")).toMatchObject({
      recipientEmails: expect.arrayContaining([expect.any(String)]),
      subject: expect.any(String),
      body: expect.any(String),
    });
  });

  it.each([ar, de, en, es, fr, ru, zh])(
    "documents each supported recipient type in translation %#",
    (locale) => {
      const text = locale.apiReference.webhookEmailApi.sendEmailDesc;
      for (const value of ["Admin", "CustomerAccount", "Custom"]) expect(text).toContain(value);
    },
  );
});
