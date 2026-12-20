# Contributing to Halal Organic

We welcome contributions from **food scientists, veterinarians, farmers, pharmacists, Islamic scholars, public health researchers, supply-chain specialists, data analysts and developers**.

## Before starting

1. Search existing issues; open a focused issue with country, claim, source and intended change.
2. For research, include **primary source URL**, institution, publication/event year, geography, denominator, crop or product class, measurement method, uncertainty and review status.
3. Mark each statement `verified-primary`, `verified-secondary`, `reported`, `hypothesis`, `unverified` or `disputed`. Claims about halal permissibility need qualified religious review.
4. Distinguish **GE acreage, imports, feed use, product ingredient origin and lab-confirmed GMO content**. Never turn one into another.
5. Open a PR; request independent review for country/legal/health claims. Use the research template under `.github/ISSUE_TEMPLATE/`.

## Country research template

Use the outline in [countries](research/countries/README.md). Record:
- Country / ISO code / language(s) / report date and author
- Regulatory body and official verification links
- Halal meat and processed food standards; current effective dates
- Poultry and ruminant production systems
- Feed ingredient origin, including HS 230400 (soy meal), 1201 (soybeans), 1005 (maize)
- Vegetable oils and frying practices with **specific source or unknown**
- Import/export establishment approvals, processing and packaging
- Health evidence (study population, period, design and limitations)
- Existing apps and certifier directories by language
- Potential organic/regenerative production opportunities and affordability
- Missing records, proposed interviews and open questions

## Evidence rules

Do not say “GMO meat” when you mean meat from conventionally bred animals fed GM plants. Do not label an unverified business haram, contaminated or fraudulent. A food may be halal, safe, unhealthy as a habitual diet choice, or unknown in different dimensions. Do not use unsupported national disease correlations to attribute effects to GMOs.

For studies: identify cohort, sampling method, analytical method, control group, confounders, limitations, conflicts and funding. For trade data: record reporter, partner, year, flow, HS version and quantity units. Customs records usually **lack GM segregation**.

No secrets, private records, personal identifiers, unpublished customer lists or nonpublic planning links. Never copy copyrighted standards or paywalled research wholesale; cite accessible official pages and paraphrase.

## Running validation

```sh
corepack enable
pnpm install
pnpm check
pnpm test
```

Current scripts and services may evolve; use [roadmap](docs/roadmap.md) for which features are actually implemented.

## PR checklist

- [ ] Accurate title, scope, country, data year and denominator
- [ ] Primary URLs and access dates
- [ ] Religious and health claims clearly separated
- [ ] Study caveats, counterevidence and unknowns documented
- [ ] No confidential links, personal records or unsupported accusations
- [ ] Source and content licenses respected
- [ ] Documentation and tests updated as applicable

Contributors agree to the [Code of Conduct](CODE_OF_CONDUCT.md).

## Contributor rights and review

By submitting a contribution, you confirm you have the right to submit it under the applicable repository license: MIT for original software, CC BY 4.0 for original research and data. Third-party rights remain intact. Disclose funding and conflicts. See [contributor tracks](docs/contributor-tracks.md) and [field protocol](docs/field-research-protocol.md). Use a feature branch and PR; do not commit confidential evidence. Reviewers should check source meaning, not merely URL presence.
