# Commodity codes and reproducible trade analysis

Use [UN Comtrade](https://comtradeplus.un.org/) and [World Bank WITS](https://wits.worldbank.org/), noting HS revision, reporter, partner, flow, gross/net units, valuation and calendar year.

| HS code | Commodity | Interpretation limitation |
| --- | --- | --- |
| 1201 / 120100 | Soybeans | Raw beans can become food, seed, oil, animal feed; no GMO flag |
| 2304 / 230400 | Soybean oilcake / extraction residues | Typically feed; no GMO status, re-export and mixed origins |
| 1005 / 100590 | Maize (excl. seed as applicable) | Food, feed, industrial; cannot infer ration |
| 1507 / 150710 | Soybean oil | Refined vs crude subcodes matter; no GMO flag |
| 1514 | Rapeseed/canola oil | GM-origin varies by source region |
| 1511 | Palm oil | Not proof of processing quality |
| 1512 | Sunflower/cottonseed oils | Subcode splits require care |
| 0207 | Poultry meat | Slaughter/certification not encoded |
| 0201/0202 | Bovine meat | Halal, feed, organic status not encoded |
| 1601/1602 | Sausages/prepared meats | Ingredients and halal not encoded |

**Template**: `data/research-imports.csv` with country, partner, HS, year, kg, source URL and `gmo_status=unknown`. For country share, divide partner quantity by total imports for that same reporter+year+code and document missing/unallocated quantity. Source-audited sample: [Indonesia 2025 soymeal](https://wits.worldbank.org/trade/comtrade/en/country/IDN/year/2025/tradeflow/Imports/partner/ALL/product/230400).
