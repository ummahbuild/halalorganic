# Structured contracts

`country.schema.json` — scoping reports with ISO and research status.

`claim.schema.json` — research claims with citations, units and evidence stage.

`passport.schema.json` — consumer product representation showing independently documented halal, organic, GM provenance and nutrition.

`lot-event.schema.json` — proposed GS1 EPCIS-inspired chain-of-custody event.

**No schema represents a halal fatwa or unconditional food safety.** Example objects are *demo data*, not real supplier records. Clients must preserve `unknown` and refusal of unsupported claims.

The production system will need a versioned API and additional schema for certificate scope, lab assay, reference units, tenant identity, user role, safety hold and corrective action.
