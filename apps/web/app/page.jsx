import registry from "../../../data/country-registry.json";
const pillars=[
 ["🌾","Farm & feed","GM crop sourcing, balanced rations, permissible ingredients and separately verified organic claims."],
 ["🐄","Welfare & slaughter","Animal housing, veterinary care, humane handling and authoritative halal certification."],
 ["📦","Processing & logistics","Meat additives, cold chains, packaging, labs and lot-level accountability."],
 ["🍽️","Kitchen & health","Frying oils, sodium, foodborne hazards, nutrition and preparation methods."]
];
export default function Home(){
 return <>
  <section className="hero"><div className="heroCopy"><p className="eyebrow">THE HALAL FOOD SUPPLY CHAIN, OPENLY RESEARCHED</p><h1>Halal should be<br/><em>good from the beginning.</em></h1><p className="lead">From the seed planted for animal feed to the oil in a restaurant fryer, the story goes far beyond a slaughter certificate. We're making the whole chain visible — with evidence, nuance and tools to improve quality.</p>
  <div className="actions"><a className="btn primary" href="/countries">Explore country research ↗</a><a className="btn secondary" href="/passport">Preview product passport →</a></div>
  <p className="disclaimer">🌍 Research-first. A conventional animal fed GM crops is not genetically engineered. Unknown means unknown.</p></div>
  <div className="journeyCard"><div className="tiny">SEED → STOMACH</div>{["🌱 Organic & conventional crops","🌽 Animal feed","🐓 Farm & animal welfare","☪️ Halal slaughter","📦 Processing & packaging","🚚 Cold-chain transport","🍲 Restaurant & household"].map((s,i)=><div key={s} className="journeyStep">{s}{i<6&&<small>↓</small>}</div>)}<p>Every stage has different evidence and quality controls.</p></div></section>
  <section className="numbers"><div><strong>{registry.countries.length}</strong><span>country research profiles</span></div><div><strong>95%+</strong><span>US meat/dairy animals eat GM crops*</span></div><div><strong>5.96M t</strong><span>Indonesian soymeal imports, 2025**</span></div></section>
  <p className="footnote">* <a href="https://www.fda.gov/food/agricultural-biotechnology/gmo-crops-and-food-animals">US FDA</a> — not a halal-specific statistic. ** <a href="https://wits.worldbank.org/trade/comtrade/en/country/IDN/year/2025/tradeflow/Imports/partner/ALL/product/230400">WITS / UN Comtrade</a> — import quantity, not lab-confirmed GMO content.</p>
  <section className="section"><div className="sectionHeading"><p className="eyebrow">INDEPENDENT EVIDENCE LAYERS</p><h2>What should we actually verify?</h2><p>Religious compliance, organic status, nutritional quality and food safety are different questions. No one label answers them all.</p></div><div className="pillars">{pillars.map(([emoji,name,desc])=><article key={name}><span>{emoji}</span><h3>{name}</h3><p>{desc}</p></article>)}</div></section>
  <section className="section muted"><div className="sectionHeading"><p className="eyebrow">COUNTRY ATLAS</p><h2>Follow food across borders.</h2><p>Explore source-linked country studies, trade flows and explicitly documented gaps.</p></div><div className="countries">{registry.countries.slice(0,12).map(c=><a key={c.iso} target="_blank" rel="noopener noreferrer" href={"https://github.com/ummahbuild/halalorganic/blob/main/"+c.path}><strong>{c.name}</strong><small>{c.iso} · scoping evidence</small><span>↗</span></a>)}</div><a className="more" href="/countries">Explore all {registry.countries.length} countries ↗</a></section>
  <section className="cta"><div><p className="eyebrow">OPEN SOURCE, OPEN RESEARCH</p><h2>Build systems that prevent quality failures.</h2><p>Certificate verification, feed provenance, lab evidence, cold-chain alerts and traceable meat from farm to fork — without inventing claims.</p></div><a className="btn light" href="https://github.com/ummahbuild/halalorganic">Read requirements on GitHub ↗</a></section>
 </>;
}
