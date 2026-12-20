const principles=[
 ["Unknown is a valid answer","Neither a barcode scan nor an AI guess can infer halal compliance, lifetime feed, laboratory findings or actual organic status."],
 ["Separate different evidence","Religious permissibility, GMO origin, organic claims, animal welfare, nutrition and food safety have different tests."],
 ["Check year, units and population","An acreage adoption number is not a halal-food prevalence number; import tons are not GM batch tests."],
 ["Get independent review","Qualified certifiers decide religious scope, accredited labs test hazards and trained operators decide food-safety release."],
 ["Never misrepresent health","Country diabetes rates do not establish that GM feed or halal meat caused disease."]
];
export const metadata={title:"Research Methodology | Halal Organic"};
export default function Methodology(){return <section className="section page"><p className="eyebrow">METHODS AND SCIENTIFIC SAFEGUARDS</p><h1>Trust is built by <em>showing the evidence.</em></h1><p className="lead">Food research should be useful without fear or overclaiming. Each number needs a source, unit, date and denominator.</p><div className="pillars">{principles.map(([title,desc])=><article key={title}><span>✓</span><h3>{title}</h3><p>{desc}</p></article>)}</div><p className="callout">Read the <a href="https://github.com/ummahbuild/halalorganic/blob/main/docs/research-methodology.md">research methods</a>, <a href="https://github.com/ummahbuild/halalorganic/blob/main/docs/standards-and-jurisprudence.md">standards</a> and <a href="https://github.com/ummahbuild/halalorganic/blob/main/research/health-and-safety.md">health evidence</a>.</p></section>}
