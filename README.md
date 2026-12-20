# Halal Organic 🌱🥩

**Open research and open-source infrastructure for healthier, more transparent halal food — from seed to feed to farm to slaughter to package to plate.**

Halal Organic is a public, interdisciplinary project investigating the global halal food supply chain, including genetically engineered crops (GMOs), commercial animal feeds, religious compliance, animal welfare, contamination, food processing, restaurant oils, cold chains, nutrition, food safety and the opportunities for independently verified organic halal products.

[![MIT License](https://img.shields.io/badge/license-MIT-green.svg)](LICENSE) [![Validation](https://github.com/ummahbuild/halalorganic/actions/workflows/validate.yml/badge.svg)](https://github.com/ummahbuild/halalorganic/actions/workflows/validate.yml)

## Start here

**50 country profiles** (34 initial profiles plus 16 new scoping agendas). [Browse the atlas](research/countries/README.md) · [Find an issue](https://github.com/ummahbuild/halalorganic/issues) · [Contribute](CONTRIBUTING.md).

## Why this exists

A halal certificate answers religious-compliance questions within its **actual scope**. It does **not**, by itself, prove the product is organic, non-GMO, low-sodium, pasture-raised or nutritionally optimal. Modern meat production may involve maize and soybean meal feed, veterinary medicines, processing aids, packaging, global logistics and restaurant cooking oils. Each needs separate evidence.

The Qur'an connects the lawful and good: [Al-Baqarah 2:168](https://quran.com/2/168), [Al-Ma'idah 5:88](https://quran.com/5/88). **Tayyib** (good, wholesome) is not equivalent to any single contemporary certification. We work with qualified Islamic scholars rather than making independent fatwas.

**Important scientific distinction:** A conventional animal fed a genetically engineered crop is *not* itself genetically modified. The [US FDA](https://www.fda.gov/food/agricultural-biotechnology/gmo-crops-and-food-animals) estimates over 95% of US meat/dairy animals eat GM crops; it reports no demonstrated nutritional, safety or quality difference in food from animals fed approved GM versus non-GM feed. That figure is **US-wide, not halal-specific**. USDA reports over 90% GE acreage adoption for major US maize, soy and cotton crops ([USDA ERS](https://www.ers.usda.gov/data-products/adoption-of-genetically-engineered-crops-in-the-united-states/recent-trends-in-ge-adoption)); acreage is not a global halal GMO percentage.

## Research questions

1. **Religious integrity:** Where do existing halal standards cover feed, animal welfare, processing aids, packaging, logistics, cooking and cross-contact? How are requirements implemented in different jurisdictions? What qualifies as *al-jallalah*?
2. **GMO exposure:** How much **GM-origin crop material** enters conventional halal animal feed and cooking oils? Separate direct ingredients, feed exposure and genetically engineered animals.
3. **Health:** What are the demonstrated effects of contaminants, foodborne pathogens, veterinary drug residues, antimicrobial resistance, sodium, processing and cooking? Do **not** infer GMO health causation from country-level diabetes rates.
4. **Food sovereignty:** Which commodities and companies connect importing Muslim-majority countries to exporting agricultural economies, and where are regional alternatives feasible?
5. **Solutions:** How can technology *prevent* unsafe or nonconforming batches, not just create appealing dashboards? Can a dual halal + organic product compete on documented quality, taste and affordability?

## Repository navigation

| Area | Contents |
| --- | --- |
| [Research methods](docs/research-methodology.md) | Evidence tiers, denominators, uncertainties, citation policy |
| [Entire lifecycle](docs/supply-chain-lifecycle.md) | Seed → feed → farm → slaughter → processing → packaging → transport → kitchen |
| [Halal & standards](docs/standards-and-jurisprudence.md) | Codex, national halal/food-safety/organic standards, scholarly review |
| [GMO & feed](research/gmo-feed-oils.md) | Core facts, exposure calculation, oil categories |
| [Health](research/health-and-safety.md) | Causal evidence versus hypotheses |
| [Country atlas](research/countries/README.md) | Regional source pathways and audit questions |
| [App / competitor landscape](research/apps-and-competitors.md) | Halal scanners, certification, nutrition and sourcing apps |
| [Product requirements](docs/product-requirements.md) | Actors, features, acceptance criteria, MVP stages |
| [Architecture](docs/architecture.md) | Monorepo services, domain model, data pipelines, safety controls |
| [Data model](schemas/README.md) | Source, claim, supplier, lot, certificate and laboratory evidence |
| [Roadmap](docs/roadmap.md) | Pilots, validation gates and open research tasks |
| [Contributing](CONTRIBUTING.md) | Research review, corrections, country submissions and PR guidance |

## Country research

Prioritize **Indonesia, Malaysia, Saudi Arabia, UAE, Türkiye, Egypt, Pakistan, Bangladesh, Nigeria, Kenya, Thailand, Brazil, Argentina, United States, China, India, Australia and New Zealand**. Every profile must distinguish verified legal standards, current official evidence, trade observations, commercial hypotheses and unknowns. Country religions and national market assumptions are **not** evidence that an individual product is halal or GM-related.

## Monorepo structure

```text
apps/            research website · consumer scanner · supplier portal
services/        provenance · certificates · rules · recalls · research ingest
packages/        schemas · types · shared UI · evidence utilities
research/        source-backed reports · country atlas · datasets
docs/            specifications · standards · methodology · runbooks
schemas/         structured JSON data contract
scripts/         validation / import / reproducibility checks
.github/         issue templates and validation workflows
```

**Implementation status:** The Next.js research explorer and read-only API are implemented; production certification, mobile scanning and database integrations are **planned, not deployed**. See [roadmap](docs/roadmap.md).

## Proposed product: Halal & Tayyib Passport

For a meat or restaurant product, display **independent, verifiable fields**: active halal certificate and scope, ingredient origin, GMO provenance status, feed origin, organic certification if any, welfare audit, microbiology and residue tests, nutrition, package material compliance, transport excursions and kitchen oil management. `unknown` must be a valid state — it is not equivalent to haram or unsafe. No algorithm can issue a fatwa, declare food safe from a photograph or convert a national GMO adoption rate into a specific product claim.

**Preventative functions**: signed supplier attestations, lot-level chain-of-custody, document expiry controls, cold-chain alerts, out-of-spec batch quarantine, independent lab result ingestion, human-reviewed recalls and corrective actions. A QR code should link to evidence, not an unverifiable aggregate “purity score.”

## First public datasets and authoritative sources

- [FAOSTAT](https://www.fao.org/faostat/) — crop, livestock and commodity production.
- [UN Comtrade](https://comtradeplus.un.org/) — commodity trade; HS codes usually do not identify GM status.
- [World Bank WITS](https://wits.worldbank.org/) — trade mirror and country breakdowns.
- [USDA ERS GE adoption](https://www.ers.usda.gov/data-products/adoption-of-genetically-engineered-crops-in-the-united-states/recent-trends-in-ge-adoption).
- [US FDA on GM crops in animal feed](https://www.fda.gov/food/agricultural-biotechnology/gmo-crops-and-food-animals).
- [Codex halal guidelines CAC/GL 24-1997](https://www.fao.org/4/y2770e/y2770e08.htm) — advisory, with country-level interpretation.
- [WHO GMO Q&A](https://www.who.int/news-room/questions-and-answers/item/food-genetically-modified).
- [WHO healthy diet](https://www.who.int/news-room/fact-sheets/detail/healthy-diet).
- [IDF Diabetes Atlas](https://diabetesatlas.org/) — outcome data, not causal evidence of GMO exposure.
- [USDA organic standards](https://www.ams.usda.gov/grades-standards/organic-standards).

## Principles

**Evidence over alarmism.** No blanket claims that GMO feed causes diabetes or cancer, that all halal food is healthy, or that all industrial meat is impure. Organic is not equivalent to zero chemical residues; no food is literally “toxin-free.” Report sampling, dates, confidence and conflicts. Publish food safety, religious compliance, nutrition, animal welfare and organic claims as **separate dimensions**.

**Independent and accessible.** Researchers, farmers, scholars, veterinarians, dietitians and engineers are welcome. Respect supplier confidentiality, food safety and privacy. No doxxing, unsupported allegations or fake certificates.

**Licensing:** original software is MIT-licensed; original research prose and data are CC BY 4.0 where contributors have the necessary rights. No third-party source material is relicensed by inclusion. See [LICENSE](LICENSE) and [DATA-LICENSE.md](DATA-LICENSE.md).

**This repository does not issue halal certifications or medical advice.**
## Quick start

```sh
git clone https://github.com/ummahbuild/halalorganic.git
cd halalorganic
corepack enable
pnpm install
pnpm check
pnpm test
pnpm dev
```

Web: http://localhost:3000 · API: http://localhost:4000/v1/countries

## Help wanted

See [contributor tracks](docs/contributor-tracks.md), [field protocols](docs/field-research-protocol.md) and [open issues](https://github.com/ummahbuild/halalorganic/issues).

## Public research directories and fieldwork

[Certification authorities](research/directories/certification-authorities.md) · [Meat and feed companies](research/directories/meat-feed-companies.md) · [Laboratory discovery](research/directories/laboratories.md) · [Organic assurance](research/directories/organic-assurance.md) · [Fieldwork instruments](research/fieldwork/README.md).
