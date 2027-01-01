import { MongoMemoryServer } from "mongodb-memory-server";
import mongoose from "mongoose";
import { Order } from "./models/Order.js";
import { loadOrderRisky, printRisky } from "./risky.js";
import { loadOrderForApi, printFixed } from "./fixed.js";

async function main() {
  const mongod = await MongoMemoryServer.create();
  await mongoose.connect(mongod.getUri());

  const seeded = await Order.create({
    customerAddress: "42 Baker Street, London",
  });

  console.log("Seeded order id:", seeded.id);
  console.log(
    "Stored in DB (raw):",
    (await Order.collection.findOne({ _id: seeded._id })).customerAddress,
  );

  // `npm start` runs both paths; `npm run risky` / `npm run fixed` run one.
  const only = process.argv[2];
  if (only !== "fixed") printRisky(await loadOrderRisky(seeded.id));
  if (only !== "risky") printFixed(await loadOrderForApi(seeded.id));

  await mongoose.disconnect();
  await mongod.stop();
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
