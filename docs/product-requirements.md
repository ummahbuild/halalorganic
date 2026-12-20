# Halal Organic — product requirements (PRD v0.1)

**Status:** proposed platform. No live certification, laboratory integration or regulated safety decision exists. Our product must never claim to replace governmental authorities, accredited certifiers or competent veterinarians.

## Users and jobs to be done

- **Consumer:** “Can I verify halal certificate scope and product nutrition, and learn what is actually known about feed, oil, organic status and meat processing?”
- **Restaurant:** “Can I prove current supplier sources and kitchen oil handling without publishing confidential invoices?”
- **Farmer and feed mill:** “Can I demonstrate an actual feed formula, safe ingredients, treatments and welfare records for defined cohorts?”
- **Manufacturer/packer:** “Can I link product batches to certified sites, pack dates, safe handling and required tests?”
- **Halal certifier / organic certifier:** “Can I verify issuer, certificate scope, status and expiry without having my decision replaced by software?”
- **Laboratory:** “Can I link signed test results to a correctly collected sample and relevant batch?”
- **Regulator and auditor:** “Can I investigate a lot and trace both upstream and downstream shipments?”
- **Researcher:** “Can I read country evidence with transparent denominators, linked sources and missing data?”

## Product layers

1. **Public evidence atlas**: country/commodity/company/app pages with provenance and uncertainty.
2. **Consumer scanner**: barcode and restaurant search, official certifier links, nutrition and ingredients; **unknown-by-default**.
3. **Business passport**: feed, farm, production, packing, transport and restaurant procurement evidence, batch history.
4. **Quality controls**: preventive rules, temperature alerts, sample tests, qualified review, lot release/hold/recall.
5. **Organic halal procurement**: optional certified-organic and documented feed-origin purchasing, with price and availability.

## Functional requirements

| ID | User story / behavior | Acceptance criteria | Phase |
| --- | --- | --- | --- |
| R-001 | Browse countries and authoritative sources | Every quantitative claim shows year, units, source and confidence label | 1 |
| R-002 | Scan GTIN/barcode | Product found or “unknown”; never infer halal from barcodes | 2 |
| R-003 | Verify halal certificate | Issuer, authority link, entity, scope and expiration; stale status shown | 2 |
| R-004 | Show ingredient provenance | Each ingredient has source, batch, unknowns and allergen warnings | 2 |
| R-005 | Show organic status | Only independently validated certificate can display certified | 2 |
| R-006 | Explain GM feed | Distinguish animal feed from engineered animal; never produce fabricated % | 2 |
| R-007 | Public correction | Users submit error with evidence; status pending review | 2 |
| R-008 | Supplier portal | RBAC, onboarding, certificates and upload evidence | 3 |
| R-009 | Lot genealogy | Split/merge transformations including input quantities and yield | 3 |
| R-010 | Cold-chain alert | Calibrated telemetry and jurisdiction-specific threshold; holds require human decision | 3 |
| R-011 | Accredited lab | Validate facility/method and attach chain of custody + result | 3 |
| R-012 | Safety hold/recall | No nonconforming batch can be marked released without recorded authorized review | 3 |
| R-013 | Restaurant kitchen audit | Oil supplier, fryer quality, food handling, cross-contact and cooking log | 3 |
| R-014 | Multi-country legal rules | Rule edition, locale, review date and scholarly disputes are inspectable | 3 |
| R-015 | Arabic/Indonesian/Malay/English localization | Locale-specific legal caveats and RTL, no machine-translated fatwas | 3 |
| R-016 | Consumer choice study | Consent, sampling, paid conversion and retention tracked without sensitive inference | 4 |

## Core states

- Certificate: `unknown | declared | verified | expired | revoked | disputed`.
- Evidence review: `unverified | under_review | verified_primary | verified_secondary | disputed | superseded`.
- Product GMO provenance: `unknown | source_documented_gm | source_documented_non_gm | identity_preserved | lab_result`. **Not a medical or halal judgement**.
- Food-safety lot: `draft | awaiting_tests | review_required | approved | on_hold | rejected | recalled`; only qualified personnel can change release state.
- Halal determination: **source-linked certifier decision**, not AI classification. If certifications differ, show ambiguity.

## Nonfunctional requirements

- Security: tenant isolation, least-privilege access, audit logs, signed documents, object access control, secure uploads, rate limits, secret management.
- Reliability: idempotent sensor and event ingestion, outbox pattern for holds, durable event log, source freshness alarms.
- Performance: read-heavy public endpoints; cache with expiration; preserve fresh certifier query for “verified” when available.
- Accessibility: WCAG 2.2 AA; screen reader labels, mobile-first, RTL tests.
- Transparency: raw source link, change history, confidence/missingness. Distinguish demo, self-declared, audited and regulatory datasets visually.
- Compliance: respect GDPR, PDPA and national regulations as applicable; data minimization, consent and deletion procedures; research ethics review for health studies.
- Safety: no automated certification or food-safety release decision. Claims about health always need scientific review.

## MVP acceptance examples

- Scan an unknown product → **“No verified data available”**, not “halal” or “haram”.
- Show a current genuine certification only if the exact covered product or site is verified against its issuing body.
- A 2025 country soymeal import can be plotted **as imported meal tonnes** but **not GMO percentage**.
- A chicken batch with unknown feed can remain halal certified where applicable but display **feed provenance: unknown**.
- A negative Salmonella test does not imply universal pathogen freedom; show method, batch, sampled quantity and date.
- Expired organic evidence removes the “certified organic” display until revalidated.
- A temperature excursion triggers recorded alert and human-led disposition before release.
- All demo pages display clear **sample only** labels.

## Avoid

No absolute “toxin-free” claims; no health superiority implied by halal alone; no confidence fabricated by OCR; no assertions of producer wrongdoing from unverified allegations; no trading halal certification for advertising payment.
