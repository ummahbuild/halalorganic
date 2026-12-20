# Technical architecture — public research → verifiable supply chains

## Proposed stack

- **Research:** version-controlled Markdown and typed CSV/JSON, validation scripts, primary-source registry, scheduled source freshness checks.
- **Public web:** Next.js App Router, React, accessible components, server-rendered country atlas and demo product passport.
- **Consumer mobile (future):** Expo / React Native camera barcode + optional offline read-only cached facts, localized language support.
- **Supplier/operator API:** Node.js API (starter scaffold in `services/api`; later consider Fastify/Hono), signed accounts and structured access control.
- **Database (future):** PostgreSQL with tenant ID + row-level security, append-only lot events, transaction/audit tables, PostGIS for optional farm/transport locations.
- **Storage:** encrypted object storage for certificates, lab PDFs and evidence media; checksum, expiry and access policy.
- **Ingest:** ETL for Comtrade, FAOSTAT, public official certifier registries where licensed; vendor APIs only by consent and contract.
- **Telematics:** calibrated BLE/LoRa/cellular temperature/humidity sensors; event time, device ID, calibration state, tamper flags.
- **Integrations:** GS1 GTIN/GLN and EPCIS 2.0-like event structure; accredited lab information interfaces; official verification URLs.
- **Cloud:** deploy stateless web/API behind CDN, private queue workers and data backend. No live deployment is claimed.

## Service topology

```text
               ┌──────── Research Markdown & source registry ────────┐
               │                       |                             │
Web / Mobile ───┤  Public API / Research API / Certificate links       │
               │                       |                             │
Restaurants ────┤  AuthZ + evidence API + event validation             │
Farms/Feed Mills┤            |                    |                   │
Labs/Auditors ──┤   PostgreSQL & event log    Encrypted files          │
               │            |                    |                   │
IoT gateway ────┤    Rule engine / hold queue / human review           │
               └─────────── analytics & transparency exports ─────────┘
```

## Bounded contexts

| Context | Responsibility |
| --- | --- |
| `research` | Source-claim graph with country scope, year and uncertainty |
| `identity` | Tenants, roles, certifiers, farms and site identities |
| `compliance` | Certificate scope, validation, issuer attestation and claims |
| `traceability` | Animal cohort, feed lot, transformation lot and shipment |
| `quality` | Test results, recalls, manual hold/release workflows |
| `telemetry` | Time series, thresholds, calibrated sensors and alerts |
| `consumer` | Search, GTIN lookup, profile view and privacy-safe ratings |
| `data-import` | Licensed structured sources and source freshness metadata |

## Critical invariants

1. **No automatic religious verdict.** A product's halal attribute is a dated issuer and scope record with jurisdiction context.
2. **No blanket GMO percentage inference.** Unknown feed origin stays unknown; source-country acreage is background research only.
3. **No self-approved lab results.** Laboratory organization, certificate of analysis and batch link must be independently reviewed.
4. **No silent lot release.** Disposition requires authorized personnel and immutable audit entry; alerts cannot be silently suppressed.
5. **No overwritten provenance.** Append correction events with provenance; preserve history and allow revocation.
6. **No data leak across tenants.** Roles: producer, feed mill, processor, logistics, restaurant, lab, certifier, research reviewer, public.
7. **No pay-to-pass claims.** Separate subscriptions and advertising from scientific, food-safety and religious review.
8. **No false organic assurances.** Certified status requires an appropriate valid certificate for the relevant product chain.

## Data entities

`Country`, `SourceDocument`, `ResearchClaim`, `PersonRole`, `Organization`, `Site`, `Certificate`, `CertificationScope`, `CropLot`, `FeedFormula`, `FeedBatch`, `AnimalCohort`, `SlaughterBatch`, `ProcessingBatch`, `Ingredient`, `OilLot`, `PackagingSpec`, `Shipment`, `TemperatureObservation`, `LaboratorySample`, `LabResult`, `QualityDeviation`, `CorrectiveAction`, `LotDisposition`, `Restaurant`, `ProductGTIN`, `ConsumerProductPassport`.

Use UUIDs internally, GTIN externally where applicable. External IDs are namespaced and not unique proof of origin.

## Event sequence

`FEED_LOT_RECEIVED` → `RATION_CONFIRMED` → `ANIMAL_COHORT_RAISED` → `SLAUGHTER_ATTESTED` → `CARCASS_PROCESSED` → `PACKAGED` → `SHIPPED` → `TEMP_RECORDED` → `RECEIVED` → `KITCHEN_PREPARED`. Capture source IDs, issuer, timestamp, location (access-controlled), input/output quantities and validation state. GS1 EPCIS 2.0 is the target interoperability model ([GS1](https://www.gs1.org/standards/epcis)).

## Starter implementation

`apps/web`: public research landing and sample-only passport; `services/api`: read-only research data and sample provenance API; `packages/domain`: pure evidence functions; `scripts/`: validation. No production claims, payments, RFID, sensors, Supabase, certificate service or consumer medical model are implemented. See [PRD](product-requirements.md), [data contracts](../schemas/README.md), [roadmap](roadmap.md).
