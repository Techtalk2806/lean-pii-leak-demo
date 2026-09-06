/**
 * Demo-only crypto stand-in.
 * Real systems use proper KMS / field-level encryption — this just makes
 * ciphertext vs plaintext obvious in console output.
 */

const PREFIX = "enc:";

export function encryptField(plain) {
  const encoded = Buffer.from(String(plain), "utf8").toString("base64");
  return `${PREFIX}${encoded}`;
}

export function decryptField(value) {
  const raw = String(value ?? "");
  if (!raw.startsWith(PREFIX)) return raw;
  return Buffer.from(raw.slice(PREFIX.length), "base64").toString("utf8");
}

export function looksEncrypted(value) {
  return String(value ?? "").startsWith(PREFIX);
}
