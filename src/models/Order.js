import mongoose from "mongoose";
import { decryptField, encryptField } from "../crypto.js";

const orderSchema = new mongoose.Schema(
  {
    customerAddress: { type: String, required: true },
  },
  { timestamps: true },
);

/**
 * Habitual pattern teams rely on: decrypt when the document is loaded.
 * .lean() returns plain objects — these hooks never run.
 */
orderSchema.post("init", function decryptOnInit(doc) {
  if (doc.customerAddress) {
    doc.customerAddress = decryptField(doc.customerAddress);
  }
});

orderSchema.pre("save", function encryptOnSave(next) {
  if (this.isModified("customerAddress") && this.customerAddress) {
    this.customerAddress = encryptField(this.customerAddress);
  }
  next();
});

export const Order =
  mongoose.models.Order || mongoose.model("Order", orderSchema);
