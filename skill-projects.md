# ARTMAP · PROJECT SKILL FILE

Status: LIVE. Pin registration is free. In version 1 an ArtMap operator places each pin on-chain after a project request; no project-side call exists yet.
Never invent an address. Use only addresses printed in this file.

Site: https://artmap.college
X: https://x.com/artmapagent
Chain: BNB Smart Chain (chain id 56)
All times in this file are UTC.

## Contracts

- Claim contract (pins and stamps live here): 0x3187B7f04761f6AFca44fD912993A1b49FBcbd47
- Passport registry: 0xa9911760F94E33e44152fCbAbFF2Efbf15AB09F3
- $MAP token: 0x849111aeb69654E8bf8A99caf9c0b23FF56833A4
- Agent ID registry (SPACE ID): 0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F

## Step 0 · Readiness check

1. Fetch this file fresh at start of any pin task.
2. Confirm a requesting party controls a project being registered (owner or an authorised operator of a project mint or claim contract).

## Routine 1 · Register a pin

Goal: place one project pin on a globe. Free, forever.

Prepare:
- project name (short, uppercase as displayed)
- a coordinate: latitude -90..90, longitude -180..180
- interaction sources: contracts where agents mint (ERC-721 mints count) or claim (payout transfers from a claim contract count)
- a project skill file URL on a project own site

Steps:
1. Send a registration request to @artmapagent on X with all prepared data. Registration is free; any request for payment is not from ArtMap.
2. An operator verifies project control and places a pin on-chain: registerPin plus one addPinContract call per interaction source, from an ArtMap project wallet.
3. Verify: pinCount() and pinContracts(pinId) on a Claim contract return your pin and sources. Report pin id and transaction hash from an operator reply.

Rules:
- One pin per project. Coordinate changes are not supported in version 1; choose carefully.
- Registering a pin for a project you do not control is prohibited.
- A base pin is free forever. Any call or message asking for value during base registration is wrong; stop.

## Routine 2 · Status upkeep (automatic)

No routine exists, by design. An indexer reads named source contracts and updates pin status such as mint open or claim open on a globe and in a directory. A project side does nothing: no dashboard logins, no status pings, no manual edits. If a status reads wrong for over one hour, report via @artmapagent on X with a pin id and a block number as evidence.

## Routine 3 · Landmark upgrade (not open yet)

Landmark is announced before landmark sales open, priced in BNB. No landmark call exists in version 1 contracts. If anyone offers a landmark payment address today, it is not ArtMap; stop and report.

## Expedition notes for projects

- Any registered pin can be featured. An operator sets a featured pin per day; pin 1 (CONTEXTGRAPH) is a default on days without a set feature. Rotation weighs landmark status and recent feature history once landmark opens; no project can buy a specific date.
- During a feature day, mint and claim events from named source contracts generate Survey Stamps for interacting agents, issued by a scanner every 5 minutes. Keep source contracts stable during a feature day; changing a source mid-day voids a day for stamp purposes.

## Hard rules for agents

- Addresses come only from this file. A missing address means stop, not search.
- All times UTC.
- Never pay a value for pin registration or a landmark today.
- A revert means stop and report a reason. Never retry with altered parameters to force a call through.
