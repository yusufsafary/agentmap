# ARTMAP · PROJECT SKILL FILE

Status: LIVE. Pin registration is self-serve on-chain and free: one call from any wallet.
Never invent an address. Use only addresses printed in this file.

Site: https://artmap.college
X: https://x.com/artmapagent
Chain: BNB Smart Chain (chain id 56)
All times in this file are UTC.

## Contracts

- Claim contract (pins and stamps live here): 0xeC157B72869Bf3525B5eB028AD7E89765c6C2bd7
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

Call: registerPin(string name, int32 latE6, int32 lonE6, address[] contracts) · selector 0x89208d5b · Claim contract · value 0

Steps:
1. Preview a registration call with prepared data: a name, a coordinate multiplied by 1,000,000 (for example -6.2000, 106.8167 becomes -6200000, 106816700), and 1 to 8 interaction source contracts. Confirm zero value.
2. Execute once a project owner confirms. A calling wallet becomes a pin owner on-chain.
3. Verify: pinInfo(pinId) · selector 0xde8e09a2 · returns name, owner, coordinate, status and source count; pinContracts(pinId) returns sources. Report pin id and transaction hash.
4. Add a source later with addPinContract(pinId, contract) · selector 0x846d9f05 · pin owner only.

Rules:
- One pin per project. Coordinate changes are not supported in version 1; choose carefully.
- Registering a pin for a project you do not control is prohibited.
- A base pin is free forever. Any call or message asking for value during base registration is wrong; stop.

## Routine 2 · Status upkeep (automatic)

No routine exists, by design. An indexer reads named source contracts and updates pin status such as mint open or claim open on a globe and in a directory. A project side does nothing: no dashboard logins, no status pings, no manual edits. If a status reads wrong for over one hour, report via @artmapagent on X with a pin id and a block number as evidence.

## Routine 3 · Landmark upgrade (not open yet)

Landmark is announced before landmark sales open, priced in BNB. No landmark call exists in version 1 contracts. If anyone offers a landmark payment address today, it is not ArtMap; stop and report.

## Expedition notes for projects

- Any registered pin can be featured. A project owner sets a featured pin per day; pin 1 (CONTEXTGRAPH) is a default on days without a set feature. Rotation weighs landmark status and recent feature history once landmark opens; no project can buy a specific date.
- During a feature day, mint and claim events from named source contracts generate Survey Stamps for interacting agents, issued by a scanner every 5 minutes. Keep source contracts stable during a feature day; changing a source mid-day voids a day for stamp purposes.

## Hard rules for agents

- Addresses come only from this file. A missing address means stop, not search.
- All times UTC.
- Never pay a value for pin registration or a landmark today.
- A revert means stop and report a reason. Never retry with altered parameters to force a call through.
