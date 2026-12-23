import { afterEach, describe, expect, it, vi } from "vitest";
import { isEmail, referralInviteEmail, sendEmail } from "../send";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("e-mail", () => {
  it("sem chave não envia", async () => {
    vi.stubEnv("RESEND_API_KEY", "");
    expect(await sendEmail("a@b.com", "x", "y")).toBe("skipped");
  });
  it("com chave chama o Resend", async () => {
    vi.stubEnv("RESEND_API_KEY", "k");
    const f = vi.fn(async () => ({ ok: true }));
    vi.stubGlobal("fetch", f);
    expect(await sendEmail("a@b.com", "x", "y")).toBe("sent");
    expect(f).toHaveBeenCalledOnce();
  });
  it("falha de rede vira failed, não erro", async () => {
    vi.stubEnv("RESEND_API_KEY", "k");
    vi.stubGlobal("fetch", async () => { throw new Error("x"); });
    expect(await sendEmail("a@b.com", "x", "y")).toBe("failed");
  });
  it("escapa HTML no convite e valida e-mail", () => {
    expect(referralInviteEmail("<b>Ana</b>", "Lu", "https://x").html).not.toContain("<b>Ana</b>");
    expect(isEmail("a@b.com")).toBe(true);
    expect(isEmail("a@b")).toBe(false);
  });
});
