import sample from "../../../../data/demo-passport.json";
import {statusLabel} from "@halalorganic/domain";
const names={halal:"☪️ Halal certificate",organic:"🌱 Certified organic",feed_gmo:"🌽 Feed and GMO provenance",nutrition:"🥗 Nutritional information",food_safety:"🧪 Food safety tests"};
export const metadata={title:"Food Passport Concept | Halal Organic"};
export default function Passport(){
 return <section className="section page"><p className="eyebrow">PROPOSED QUALITY ASSURANCE PRODUCT</p><h1>Every meal has a history. <em>Show the evidence.</em></h1><p className="lead">An illustrative food passport showing how halal certification, organic status, feed provenance and safety results can remain distinct — and explicitly unknown when not verified.</p>
 <article className="passport"><header><div><span className="warning">DEMO — NOT A VERIFIED PRODUCT</span><h2>{sample.product.name}</h2><small>Reference: {sample.id}</small></div><span className="meatEmoji">🥩</span></header>
 {Object.entries(sample.dimensions).map(([name,d])=><div className="dimension" key={name}><div><strong>{names[name]}</strong><p>{statusLabel(d.status)}</p></div><span>{d.status}</span></div>)}
 <div className="passportNotes">{sample.notes.map(n=><p key={n}>• {n}</p>)}</div></article>
 <p className="callout">QR records alone do not guarantee authenticity. Live versions would need actual issuer verification, supplier lot genealogy, accredited tests and human safety decisions. <a href="https://github.com/ummahbuild/halalorganic/blob/main/docs/product-requirements.md">See technical requirements ↗</a></p></section>;
}
