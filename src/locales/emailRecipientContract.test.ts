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

  it("assigns read and write permissions to the published email operations", () => {
    const rows = endpoints.filter((e) => e.path.startsWith("/api/v1/emails/"));
    expect(rows.map((e) => [e.method, e.path, e.auth])).toEqual(
      expect.arrayContaining([
        ["GET", "/api/v1/emails/sent", "emails.view"],
        ["GET", "/api/v1/emails/statistics", "emails.view"],
        ["POST", "/api/v1/emails/send-bulk", "emails.create"],
        ["POST", "/api/v1/emails/{id}/resend", "emails.create"],
        ["DELETE", "/api/v1/emails/{id}", "emails.create"],
      ]),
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
      for (const value of ["User", "CustomerAccount", "Custom"])
        expect(text).toMatch(new RegExp("\\b" + value + "\\b"));
      expect(text).not.toMatch(/\bAdmin\b/);
      const labels = locale.apiReference.webhookEmailApi;
      for (const description of [
        labels.searchRecipientsDesc,
        labels.listEmailsDesc,
        labels.emailStatsDesc,
      ]) {
        expect(description.match(/\bemails\.[\w-]+(?:\.[\w-]+)*/g)).toEqual(["emails.view"]);
      }
      for (const description of [
        text,
        labels.sendBulkDesc,
        labels.cancelEmailDesc,
        labels.resendEmailDesc,
      ]) {
        expect(description.match(/\bemails\.[\w-]+(?:\.[\w-]+)*/g)).toEqual(["emails.create"]);
      }
    },
  );
});
