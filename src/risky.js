import { Order } from "./models/Order.js";
import { looksEncrypted } from "./crypto.js";

/** ❌ Risky — ciphertext returned as-is on the "fast" path */
export async function loadOrderRisky(id) {
  const order = await Order.findById(id).lean();
  return {
    customerAddress: order?.customerAddress,
    _note: "Returned via .lean() — init middleware skipped",
  };
}

export function printRisky(result) {
  console.log("\n=== RISKY (.lean()) ===");
  console.log(result);
  console.log(
    "Looks encrypted?",
    looksEncrypted(result.customerAddress) ? "YES — PII leak shape" : "no",
  );
}
