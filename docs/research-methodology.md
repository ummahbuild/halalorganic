# Evidence methodology and claim governance

## What we measure

There is currently **no defensible global percentage of halal food exposed to GM inputs**. Build separate measurements:

1. **Direct GM-derived food inputs:** documented crops/ingredients (soy, maize, canola, cottonseed oil) and identity-preserved status.
2. **GM-origin feed share:** mass of GM-origin components of a known feed formula, **not** GM DNA content of meat.
3. **Animals receiving GM-containing feed:** farm or production cohort share with verified ration records.
4. **Certified halal coverage:** certified products/facilities/tonnage within an explicitly defined denominator.
5. **Organic and non-GM status:** independent certificate and verified lot-level supply chain (not inferred from country of origin).
6. **Safety outcomes:** actual tests, deviations and recall outcomes for specified hazards; never a composite “purity” metric.

## Evidence status

`verified-primary` (official regulation, original measured dataset or peer-reviewed primary trial) • `verified-secondary` (rigorous review of primary evidence) • `reported` (credible non-primary account) • `hypothesis` (question to test) • `unverified` (not examined) • `disputed` (conflicting sources). Status is not a scientific quality score.

Every evidence item must record `source_url`, `publisher`, `publication_date`, `event_year` (if different), `retrieved_at`, `country`, `claim`, `population_or_denominator`, `method`, `limitations`, `reviewer`, `status` and `license`.

## Trade calculation

For a given country `c`, year `y`, crop or ingredient `i`, origin `o`, and *documented actual shipment*:

```
GM-origin feed mass = Σ(mass[c,y,i,o] × observed_GM_share[c,y,i,o])
GM-origin ratio = GM-origin feed mass / observed_total_feed_mass
```

When observed GM share is absent, report **scenarios** with explicit assumptions, not measured values. A national GE acreage adoption percentage is a weak proxy for actual import batches and cannot establish halal feed status. **Do not sum soybeans and soymeal indiscriminately**: crushing creates transformation and potential double counting. Separate food, feed, biodiesel and re-export uses; note mass balance, stock changes and coverage. Trade HS numbers do not encode GM status or whether an end product is halal.

Compare importer-reported vs exporter-reported bilateral trade cautiously; both reflect different valuation, re-export and reporting practices. Convert kg to tonnes dividing by 1,000 and retain the original series unit.

## Health inference

Prioritize randomized trials where feasible, cohort studies with actual diet/exposure measurements, toxicology measured at relevant dose and independently replicated surveillance. Country diabetes rates cannot identify GMO or halal causation. Account for age, income, diet, physical activity, urbanization, healthcare access, testing rates and other confounders.

Pre-register prospective studies and record positive, null and adverse findings. Never claim absence of evidence is proof of every possible absence of risk; likewise do not claim hypothetical hazards are proven harms.

## Islamic and commercial assurance

A certifier's scope may be site, batch, SKU or enterprise. Store **actual scope**, standard revision, certifier accreditation/recognition, issuer, effective and expiry dates. Include jurisprudential differences with scholarly citations; code must allow `requires_scholar_review` rather than asserting a universal religious ruling. Do not issue “halal” verdicts through optical scanning or AI.

## Data release and correction

Attach provenance metadata, source license, version, normalization code, reviewer and correction history to every public dataset. Publish a transparent issue-based corrections process. Record unknown instead of silently backfilling. Never publish company-level contamination allegations from unconfirmed reports. Source dates matter more than retrieval dates.
