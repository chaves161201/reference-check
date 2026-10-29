import { describe, it, expect } from "vitest";
import { validateLinkedInUrl } from "../validation";

describe("validateLinkedInUrl", () => {
  it("accepts standard URL", () => {
    expect(
      validateLinkedInUrl("https://www.linkedin.com/in/arthurchaves").valid,
    ).toBe(true);
  });

  it("accepts URL with trailing slash", () => {
    expect(
      validateLinkedInUrl("https://www.linkedin.com/in/arthurchaves/").valid,
    ).toBe(true);
  });

  it("accepts URL without www", () => {
    expect(
      validateLinkedInUrl("https://linkedin.com/in/arthurchaves").valid,
    ).toBe(true);
  });

  it("accepts URL with query params", () => {
    expect(
      validateLinkedInUrl(
        "https://www.linkedin.com/in/arthurchaves?trk=public_profile",
      ).valid,
    ).toBe(true);
  });

  it("accepts URL with percent-encoded Unicode (Maria Luísa)", () => {
    expect(
      validateLinkedInUrl(
        "https://www.linkedin.com/in/maria-lu%C3%ADsa-costa-3a0814191/",
      ).valid,
    ).toBe(true);
  });

  it("accepts URL with tilde and dot in slug", () => {
    expect(
      validateLinkedInUrl("https://www.linkedin.com/in/j.smith~test").valid,
    ).toBe(true);
  });

  it("accepts URL with multiple percent-encoded chars", () => {
    expect(
      validateLinkedInUrl(
        "https://www.linkedin.com/in/%C3%A9mile-%C3%B6zturk-123456/",
      ).valid,
    ).toBe(true);
  });

  it("rejects empty string", () => {
    const result = validateLinkedInUrl("");
    expect(result.valid).toBe(false);
  });

  it("rejects non-HTTP URL", () => {
    const result = validateLinkedInUrl("ftp://linkedin.com/in/test");
    expect(result.valid).toBe(false);
  });

  it("rejects non-LinkedIn URL", () => {
    const result = validateLinkedInUrl("https://google.com/in/test");
    expect(result.valid).toBe(false);
  });

  it("rejects LinkedIn URL without /in/ path", () => {
    const result = validateLinkedInUrl(
      "https://www.linkedin.com/company/test",
    );
    expect(result.valid).toBe(false);
  });

  it("rejects slug shorter than 3 chars", () => {
    const result = validateLinkedInUrl("https://www.linkedin.com/in/ab");
    expect(result.valid).toBe(false);
  });
});
