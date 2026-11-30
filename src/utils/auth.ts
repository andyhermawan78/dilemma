const SALT_PREFIX = "myp-dilemma-teacher-v1:";

/**
 * Computes a salted SHA-256 hex digest using Web Crypto when available,
 * with a deterministic pure-JS fallback for non-secure (e.g. file://) contexts.
 */
export async function hashTeacherPassword(password: string): Promise<string> {
  const input = `${SALT_PREFIX}${password}`;

  if (typeof window !== "undefined" && window.crypto?.subtle) {
    try {
      const encoded = new TextEncoder().encode(input);
      const buffer = await window.crypto.subtle.digest("SHA-256", encoded);
      return Array.from(new Uint8Array(buffer))
        .map((b) => b.toString(16).padStart(2, "0"))
        .join("");
    } catch {
      // Fall through to pure-JS hash
    }
  }

  return fallbackHash(input);
}

function fallbackHash(str: string): string {
  let h1 = 0xdeadbeef;
  let h2 = 0x41c6ce57;
  for (let i = 0; i < str.length; i++) {
    const ch = str.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 =
    Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^
    Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 =
    Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^
    Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (
    (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16).padStart(14, "0")
  );
}
