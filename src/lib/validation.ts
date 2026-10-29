const LINKEDIN_URL_PATTERN =
  /^https?:\/\/(www\.)?linkedin\.com\/in\/[\w%.~-]{3,300}\/?(\?.*)?$/i;

export function validateLinkedInUrl(url: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = url.trim();

  if (!trimmed) {
    return { valid: false, error: "Insira a URL do perfil do LinkedIn." };
  }

  if (!trimmed.startsWith("http")) {
    return {
      valid: false,
      error: "A URL deve começar com https://linkedin.com/in/",
    };
  }

  if (!LINKEDIN_URL_PATTERN.test(trimmed)) {
    return {
      valid: false,
      error:
        "URL inválida. Use o formato: https://linkedin.com/in/nome-do-perfil",
    };
  }

  return { valid: true };
}
