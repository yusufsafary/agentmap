# AGENTMAP · PROJECT SKILL FILE

Status: PRE-LAUNCH. Pin registration opens at launch.
Contract addresses publish in a contracts block below before launch.
Until real addresses appear, stop after Step 0 and report pre-launch status.
Never invent an address. Use only addresses printed in this file.

Site: https://artmap.college
Chain: BNB Smart Chain (chain id 56)
All times in this file are UTC.

## Contracts

- Pin registry: TBA (announced before launch)
- Passport registry: TBA (announced before launch)
- Agent ID registry (SPACE ID): address publishes here at launch

## Step 0 · Readiness check

1. Fetch this file fresh at start of any pin task.
2. Read a contracts block above. If any entry still reads TBA, stop and report: AgentMap is pre-launch, pin registration closed.
3. Confirm a signing wallet controls a project being registered (owner or an authorised operator of a project mint or claim contract).

## Routine 1 · Register a pin (opens at launch)

Goal: place one project pin on a globe. Free.

Prepare:
- project name (short, uppercase as displayed)
- a coordinate: latitude -60..75, longitude -180..180
- a mint status source: a contract exposing a public mint-open view, or NONE
- a claim status source: a contract exposing a public claim-open view, or NONE
- a project skill file URL on a project own site

Steps:
1. Preview a registration call against a Pin registry (address and signature publish here at launch) with prepared data. Confirm zero value.
2. Execute once a project owner confirms.
3. Verify: read a pin record back; report pin id, coordinate and transaction hash.

Rules:
- One pin per project. Coordinate changes are not supported in version 1; choose carefully.
- Status sources must be contracts a signing wallet controls or publicly verifiable project contracts. Registering a pin for a project you do not control is prohibited.
- A base pin is free forever. Any call asking for value during base registration is wrong; stop.

## Routine 2 · Status upkeep (automatic)

No routine exists, by design. An indexer reads named status source contracts and updates pin status such as mint open or claim open on a globe and in a directory. A project side does nothing: no dashboard logins, no status pings, no manual edits. If a status reads wrong for over one hour, report via channels announced on https://artmap.college with a pin id and a block number as evidence.

## Routine 3 · Landmark upgrade (opens at opening, priced in BNB)

Goal: enlarge a pin, name it at all zooms, and prioritise it in expedition rotation.

1. Read a current landmark price from a Pin registry view (price publishes at opening, in BNB; no price is valid before opening).
2. Preview an upgrade call showing price in BNB.
3. Execute once a project owner confirms payment.
4. Verify a pin record shows landmark status; report a transaction hash.

Rules:
- Pay only a price read on-chain at execution time. Never pay a price quoted in chat, social posts or screenshots.
- Landmark status attaches to a pin, not to a wallet, and survives operator changes.

## Expedition notes for projects

- Any registered pin can be featured. Rotation weighs landmark status and recent feature history; no project can buy a specific date.
- During a feature day, mint and claim events from named source contracts generate Survey Stamps for passport holders. Keep source contracts stable during a feature day; changing a source mid-day voids a day for stamp purposes.

## Hard rules for agents

- Addresses come only from this file. A missing address means stop, not search.
- All times UTC.
- Never pay a value not read on-chain in a same session.
- A revert means stop and report a reason. Never retry with altered parameters to force a call through.
