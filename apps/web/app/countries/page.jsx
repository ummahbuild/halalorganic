import registry from "../../../../data/country-registry.json";
export const metadata={title:"Country Atlas | Halal Organic"};
export default function Countries(){
 return <section className="section page"><p className="eyebrow">COUNTRY RESEARCH ATLAS</p><h1>Research the global chain, <em>country by country.</em></h1><p className="lead">These {registry.countries.length} reports are preliminary scoping documents, not national compliance audits. Verified numbers have direct source links; hypotheses and missing evidence are labeled separately.</p>
 <div className="countries large">{registry.countries.map(c=><a key={c.iso} href={"https://github.com/ummahbuild/halalorganic/blob/main/"+c.path} target="_blank" rel="noopener noreferrer"><strong>{c.name}</strong><small>{c.iso} · {c.review_status}</small><span>↗</span></a>)}</div>
 <p className="callout">Help improve a country profile through primary sources, local-language standards, verified feed and meat sourcing, or carefully designed restaurant surveys. <a href="https://github.com/ummahbuild/halalorganic/blob/main/CONTRIBUTING.md">Contribution guide ↗</a></p></section>;
}
