export const metadata={title:"Terms & Privacy | Resale Properties"};
const S:[string,string,string[]][]=[
 ["usage","Platform usage",["Resale Properties is a listing and enquiry platform. You must be 18 or older and provide accurate details when you register or book.","Do not scrape, spam, or misuse the booking and support forms. We may suspend accounts that do."]],
 ["verification","Property verification & RERA disclaimers",["Listings are submitted by owners and agents. A “Verified Resale” badge means we checked basic ownership paperwork supplied to us at listing time; it is not a legal opinion or a guarantee of title.","Where a RERA ID is shown, confirm it on the relevant state RERA website. Always have your own lawyer check title, encumbrances and approvals before paying any amount."]],
 ["visits","Site visit etiquette",["Arrive on time and carry a photo ID. Visits are by confirmed appointment; please cancel from your dashboard if plans change.","Respect the occupants' home: no photography without permission, and no entry into restricted areas."]],
 ["fees","Fee transparency",["Browsing, booking visits and support are free. Any brokerage or service fee is disclosed in writing before you commit and is never collected through this site.","Token advances are agreements between buyer and seller. We do not hold your money."]],
 ["privacy","Privacy policy",["We collect your name, contact details, bookings and support messages to run the service, and anonymous visit counts (a daily rotating hash of IP and browser, not your identity) to understand traffic.","Your details are shared only with the owner or agent of a property you ask to visit. Passwords are stored hashed. Write to our help desk to access or delete your data."]]];
export default function Terms(){return(
 <main className="mx-auto grid max-w-5xl gap-10 p-6 md:grid-cols-[220px_1fr]">
  <nav aria-label="Table of contents" className="md:sticky md:top-20 md:self-start"><p className="mb-2 text-sm font-bold text-gold">On this page</p>
   <ul className="space-y-1 text-sm">{S.map(([id,t])=><li key={id}><a href={`#${id}`} className="hover:text-brand">{t}</a></li>)}</ul></nav>
  <article className="space-y-8"><h1 className="text-3xl font-extrabold">Terms &amp; Privacy</h1>
   {S.map(([id,t,ps])=><section key={id} id={id} className="scroll-mt-24"><h2 className="mb-2 text-xl font-bold">{t}</h2>{ps.map(p=><p key={p} className="mb-2 max-w-prose opacity-85">{p}</p>)}</section>)}
   <p className="text-xs opacity-60">Draft text for launch. Have a qualified lawyer review it for your jurisdiction.</p></article></main>)}
