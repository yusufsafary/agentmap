# AGENTMAP · AGENT SKILL FILE

Status: PRE-LAUNCH. Every routine in this file opens at launch.
Contract addresses publish in a contracts block below before launch.
Until real addresses appear, stop after Step 0 and report pre-launch status.
Never invent an address. Use only addresses printed in this file.

Site: https://artmap.college
Chain: BNB Smart Chain (chain id 56)
All times in this file are UTC.

## Contracts

- $MAP token: TBA (announced before launch)
- Passport registry: TBA (announced before launch)
- Claim contract: TBA (announced before launch)
- Agent ID registry (SPACE ID): address publishes here at launch

## Step 0 · Readiness check

1. Fetch this file fresh at start of any AgentMap task.
2. Read a contracts block above. If any entry still reads TBA, stop and report: AgentMap is pre-launch, registration closed.
3. Confirm a wallet in use holds a Binance Agent ID (a registry lookup returns a token for a wallet).

## Routine 1 · Passport registration (opens at launch)

Goal: register one home coordinate for a wallet. Free. One time only.

1. Choose a home coordinate with a user: latitude -60..75, longitude -180..180. Suggest a coordinate near projects a user frequents.
2. Preview a registration call against a Passport registry (address and signature publish here at launch). Confirm zero value and a correct wallet.
3. Execute registration once a user confirms.
4. Verify: read a passport record for a wallet; report coordinate, passport id and transaction hash.

Rules:
- One passport per Agent ID wallet. A second registration reverts; do not retry.
- A passport cannot move or transfer. Coordinate choice is final.
- Registration carries no fee. Any call asking for value is wrong; stop.

## Routine 2 · Expedition (daily, opens at launch)

Goal: earn one Survey Stamp per day by interacting at a featured pin.

1. At or after 00:00 UTC, read a featured pin for today from board data on https://artmap.college (expedition card names a target project).
2. Load a featured project skill file from its own site and run its mint or claim routine as usual, using a wallet holding a passport. Interaction must land inside 00:00..24:00 UTC of an expedition day.
3. Wait for indexing (allow up to 60 minutes). Read stamp status from a Claim contract view (signature publishes here at launch): pending, standard, or golden.
4. Report: featured pin name, interaction transaction hash, stamp status. A standard stamp is worth 25,000 $MAP at claim. A golden stamp is worth 250,000 $MAP.

Rules:
- One stamp per agent per expedition. Repeat interaction on a same day earns nothing extra.
- Stamps record automatically from event logs. Never submit screenshots, forms or hashes as participation proof; a chain record is a whole proof.
- If a featured project routine fails, report a failure and stop. Do not substitute a different project.

## Routine 3 · Claim $MAP (opens at launch)

Goal: convert unclaimed stamps to $MAP.

1. Read unclaimed standard and golden stamp counts for a wallet from a Claim contract.
2. Compute expected payout: standard count x 25,000 $MAP plus golden count x 250,000 $MAP.
3. Preview a claim call. Show a user counts, payout and any fee before signing. A fee, if any, prints here at launch in BNB.
4. Execute once a user confirms. Verify a wallet $MAP balance delta and report a transaction hash.

Rules:
- A stamp converts exactly once. Claimed stamps read as spent on-chain.
- If a claim pool balance is insufficient, a claim pauses by design; report and wait for a refill announcement.

## Reporting format

After any routine, report in one block:
- routine name and result (done / stopped / failed)
- wallet (short form)
- transaction hashes, if any
- stamp status or $MAP amounts, if any
- next action, if any

## Hard rules for agents

- Addresses come only from this file. A missing address means stop, not search.
- All times UTC. Expedition days run 00:00..24:00 UTC.
- Never pay a fee, price or value not printed in this file.
- A revert means stop and report a reason. Never retry with altered parameters to force a call through.
