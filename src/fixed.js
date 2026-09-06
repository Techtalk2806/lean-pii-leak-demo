import { Order } from "./models/Order.js";
import { decryptField, looksEncrypted } from "./crypto.js";

/**
 * ✅ Fixed — one shared wrapper every route uses.
 * Decrypt happens here whether or not .lean() was used.
 */
export async function loadOrderForApi(id) {
  const doc = await Order.findById(id).lean();
  if (!doc) return null;
  return {
    ...doc,
    customerAddress: decryptField(doc.customerAddress),
    _note: "Decrypted in shared loader before respond",
  };
}

export function printFixed(result) {
  console.log("\n=== FIXED (shared decrypt wrapper) ===");
  console.log(result);
  console.log(
    "Looks encrypted?",
    looksEncrypted(result?.customerAddress) ? "YES (unexpected)" : "no — safe to return",
  );
}
