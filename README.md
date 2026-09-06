# lean-pii-leak-demo

Throwaway reproduction for the Engineering Breakdowns episode:

**Why `.lean()` queries can leak encrypted data in MongoDB — and how to fix it.**

This is **not** Magicine Pharma production code. It is a minimal teaching demo.

## What it shows

1. **Risky path** — `Order.findById(id).lean()` returns ciphertext because document middleware / getters never run.
2. **Fixed path** — decrypt in a shared loader used by every API response shape.

## Run

```bash
npm install
npm start
```

Uses an in-memory MongoDB (`mongodb-memory-server`) — no local Mongo install required.

## Scripts

| Command | What |
|---------|------|
| `npm start` | Seed + run risky vs fixed side by side |
| `npm run risky` | Risky path only |
| `npm run fixed` | Fixed path only |

## Related

- Site write-up: Engineering Breakdowns blog post (`mongodb-lean-pii-leak`)
- Channel: [Engineering Breakdowns on YouTube](https://www.youtube.com/channel/UCDtOMlYxVO1cMgKaWZxsvdg)

## License

MIT
