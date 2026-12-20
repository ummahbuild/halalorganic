import "./globals.css";
export const metadata={title:"Halal Organic — From seed to stomach",description:"Open research on halal food, GM crop feed, organic agriculture and verifiable food supply chains."};
export default function Layout({children}){
 return <html lang="en"><body><div className="site">
  <header className="nav"><a href="/" className="brand"><span className="logo">🌱</span><span>halal<strong>organic</strong><small>OPEN RESEARCH & QUALITY</small></span></a>
  <nav aria-label="Primary navigation"><a href="/countries">Country atlas</a><a href="/passport">Food passport</a><a href="/methodology">Methodology</a><a href="https://github.com/ummahbuild/halalorganic" target="_blank" rel="noopener noreferrer">GitHub ↗</a></nav></header>
  <main>{children}</main>
  <footer className="footer"><strong>Halal Organic</strong><span>Evidence over assumptions. Not a halal certifier or medical service.</span><a href="https://github.com/ummahbuild/halalorganic">Contribute ↗</a></footer>
 </div></body></html>;
}
