# Interest Accumulator

Express API for **daily interest calculation and accumulation** on wallet balances. Tracks interest at a fixed annual rate (27.5%) with leap-year–aware day counts, supports simple daily recording and compound interest over date ranges.

## Highlights

- **Daily interest** – formula: `(principal × 27.5 × days) / daysInYear / 100`; 365/366 days per year
- **Per-wallet recording** – store daily interest snapshots (`principal`, `dailyInterest`, `calculationDate`) per wallet
- **Date-range totals** – sum recorded daily interest between any start and end date
- **Compound interest** – project balance forward by applying daily interest day-by-day over a range
- **Precision** – `Decimal` (and `DECIMAL(20,8)` in DB) for money and interest
- **Auth & wallets** – signup/login and idempotent transfers; new accounts get 10,000 NAIRA

## Quick start

**Prerequisites:** Node.js 18+, pnpm, PostgreSQL.

1. **Clone and install**

   ```bash
   git clone <repository-url>
   cd interest-accumulator
   pnpm install
   ```

2. **Database**

   Create a PostgreSQL database, set `DATABASE_URL` in `.env`, then run migrations:

   ```bash
   npx sequelize-cli db:migrate
   ```

3. **Environment**

   Copy `.env.example` to `.env` and set:

   - `DATABASE_URL` – e.g. `postgresql://postgres:password@localhost:5432/interest_accumulator`
   - `JWT_SECRET`, `JWT_TOKEN_AUDIENCE`, `JWT_TOKEN_ISSUER` (and optional `PORT`, token TTLs)

4. **Run**

   ```bash
   pnpm dev
   ```

   API base: `http://localhost:4567/api/v1` (or your `PORT`). Swagger: `http://localhost:4567/api/docs`.

## Using the API

- **Auth** – `POST /api/v1/auth/signup` and `POST /api/v1/auth/login`;
- **Interest** – use the interest controller (e.g. record daily interest, get total interest for a range, or compound over a range) via your routes or services.

## Scripts

- `pnpm dev` – run with hot reload  
- `pnpm build` / `pnpm start` – production  
- `npx sequelize-cli db:migrate` – run migrations  
- `npx sequelize-cli db:migrate:undo` – undo last migration  

## License

ISC
