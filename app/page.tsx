import Image from "next/image";
import { ArrowDown, ArrowRight, Check, Heart, Leaf, MapPin, PackageCheck, ShoppingBasket, Sparkles, Sun } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { MobileMenu } from "@/components/mobile-menu";
import { Reveal } from "@/components/reveal";

const qualities = [
  { icon: Leaf, title: "Crescute natural", text: "Îngrijite în grădina noastră, în ritmul naturii." },
  { icon: ShoppingBasket, title: "Culese manual", text: "Alegem fiecare smochină doar când este coaptă." },
  { icon: PackageCheck, title: "De azi pe mâine", text: "Ajung la tine proaspete, fără drumuri lungi." },
];

export default function Home() {
  return (
    <main id="continut" className="overflow-hidden">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-stone-900/5 bg-[#fbf8f0]/85 backdrop-blur-xl dark:border-white/5 dark:bg-[#11120e]/85">
        <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
          <a href="#" className="flex items-center gap-3" aria-label="Pagina principală">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-fig-700 text-white"><Leaf size={19} /></span>
            <span className="font-display text-lg font-semibold leading-none sm:text-xl">Grădina<br/><span className="font-sans text-[9px] font-bold uppercase tracking-[.19em] text-fig-600 sm:text-[10px] dark:text-fig-300">lui Patrick & Alexia</span></span>
          </a>
          <nav className="hidden items-center gap-8 text-sm font-medium md:flex">
            <a className="nav-link" href="#poveste">Povestea noastră</a><a className="nav-link" href="#smochine">Smochinele</a><a className="nav-link" href="#proces">Cum culegem</a>
          </nav>
          <div className="flex items-center gap-2"><ThemeToggle /><a href="#comanda" className="hidden rounded-full bg-fig-700 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-fig-800 sm:block">Vreau smochine</a><MobileMenu /></div>
        </div>
      </header>

      <section className="hero-section relative mt-[var(--header-height)] flex min-h-[calc(100svh-var(--header-height))] items-center">
        <Image src="/patrick-alexia-hero-v4.jpg" alt="Patrick și Alexia culegând smochine din grădină" fill priority quality={82} className="hero-image object-cover object-[68%_center]" sizes="100vw" />
        <div className="absolute inset-0 z-10 bg-gradient-to-r from-[#faf5e9] via-[#faf5e9]/78 to-transparent dark:from-[#11120e] dark:via-[#11120e]/74 dark:to-transparent" />
        <div className="relative z-30 mx-auto w-full max-w-7xl px-5 lg:px-8">
          <div className="hero-copy max-w-2xl py-24">
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-leaf-700/15 bg-white/55 px-4 py-2 text-xs font-bold uppercase tracking-[.18em] text-leaf-800 backdrop-blur dark:border-white/10 dark:bg-black/20 dark:text-leaf-200"><Sparkles size={14}/> Recolta verii · din grădina noastră</div>
            <h1 className="font-display text-5xl font-semibold leading-[1.04] tracking-tight text-stone-900 sm:text-6xl lg:text-[76px] dark:text-stone-50">Mici comori,<br/><span className="italic text-fig-700 dark:text-fig-300">culese cu grijă.</span></h1>
            <p className="mt-7 max-w-xl text-lg leading-8 text-stone-700 dark:text-stone-300">Patrick și sora lui, Alexia, aleg în fiecare dimineață cele mai bune smochine din grădina familiei. Dulci, parfumate și gata să ajungă la tine.</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href="#comanda" className="group inline-flex items-center gap-2 rounded-full bg-fig-700 px-7 py-4 font-bold text-white shadow-lg shadow-fig-900/15 transition hover:-translate-y-0.5 hover:bg-fig-800">Rezervă o lădiță <ArrowRight size={18} className="transition group-hover:translate-x-1"/></a><a href="#poveste" className="inline-flex items-center gap-2 rounded-full border border-stone-400/40 bg-white/30 px-7 py-4 font-bold backdrop-blur transition hover:bg-white/60 dark:border-white/15 dark:hover:bg-white/10">Descoperă povestea <ArrowDown size={17}/></a></div>
            <div className="mt-12 flex flex-wrap gap-x-7 gap-y-3 text-sm font-medium text-stone-700 dark:text-stone-300"><span className="flex items-center gap-2"><Check size={16} className="text-leaf-600"/> Fără grabă</span><span className="flex items-center gap-2"><Check size={16} className="text-leaf-600"/> Fără pesticide</span><span className="flex items-center gap-2"><Check size={16} className="text-leaf-600"/> Cu multă grijă</span></div>
          </div>
        </div>
      </section>

      <section id="smochine" className="anchor-section bg-[#f7f2e8] py-24 dark:bg-[#151610]">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center"><p className="eyebrow">De ce sunt speciale</p><h2 className="section-title">Din grădină, direct la tine</h2><p className="section-copy">Smochine adevărate, cu coaja fină și miez dulce. Exact așa cum trebuie să fie un fruct cules la timpul lui.</p></Reveal>
          <div className="mt-14 grid gap-5 md:grid-cols-3">{qualities.map(({icon: Icon,title,text}, i)=><Reveal key={title} delay={i*110}><article className="card group"><div className={`mb-8 grid h-14 w-14 place-items-center rounded-2xl ${i===1?'bg-fig-100 text-fig-700 dark:bg-fig-900/60 dark:text-fig-200':'bg-leaf-100 text-leaf-700 dark:bg-leaf-950 dark:text-leaf-200'}`}><Icon size={25}/></div><h3 className="font-display text-2xl font-semibold">{title}</h3><p className="mt-3 leading-7 text-stone-600 dark:text-stone-400">{text}</p></article></Reveal>)}</div>
        </div>
      </section>

      <section id="poveste" className="anchor-section py-24 lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-14 px-5 lg:grid-cols-2 lg:px-8">
          <Reveal direction="left" className="relative mx-auto w-full max-w-lg"><div className="image-shell aspect-[4/5] overflow-hidden rounded-[2rem]"><Image src="/patrick-alexia-poveste-v4.jpg" alt="Patrick și Alexia în grădina cu smochini" width={985} height={1597} quality={84} sizes="(max-width: 1024px) 90vw, 500px" className="h-full w-full object-cover object-center transition duration-700 hover:scale-[1.025]"/></div><div className="floating-badge absolute -bottom-6 -left-4 rounded-2xl bg-fig-700 p-5 text-white shadow-xl sm:-left-10"><Heart className="mb-3" fill="currentColor" size={24}/><p className="font-display text-xl font-semibold">Cules împreună,<br/>cu drag.</p></div></Reveal>
          <Reveal direction="right" className="lg:pl-10"><p className="eyebrow">Povestea noastră</p><h2 className="section-title text-left">Un proiect mic,<br/>cu o inimă mare.</h2><p className="mt-6 text-lg leading-8 text-stone-600 dark:text-stone-300">Totul a început într-o dimineață de vară, când Patrick a observat că smochinii bunicilor erau plini de fructe coapte. Împreună cu Alexia, a cules prima lădiță și a împărțit-o vecinilor.</p><p className="mt-4 leading-7 text-stone-600 dark:text-stone-400">Acum, cei doi își doresc ca fiecare smochină să ajungă la cineva care apreciază gustul simplu și bun al fructelor de grădină.</p><div className="mt-8 flex items-center gap-4 border-t border-stone-200 pt-7 dark:border-white/10"><div className="grid h-12 w-12 place-items-center rounded-full bg-leaf-100 text-leaf-700 dark:bg-leaf-950 dark:text-leaf-200"><Sun size={23}/></div><div><p className="font-bold">Patrick & Alexia</p><p className="text-sm text-stone-500">culegătorii oficiali ai familiei</p></div></div></Reveal>
        </div>
      </section>

      <section id="proces" className="anchor-section bg-leaf-950 py-24 text-stone-50">
        <Reveal className="mx-auto max-w-7xl px-5 lg:px-8"><div className="grid gap-12 lg:grid-cols-[.8fr_1.2fr]"><div><p className="eyebrow !text-leaf-300">Cum culegem</p><h2 className="font-display text-4xl font-semibold sm:text-5xl">Cu răbdare,<br/><em className="font-normal text-leaf-300">una câte una.</em></h2></div><div className="grid gap-8 sm:grid-cols-3">{[["01","Alegem","Doar fructele moi, coapte perfect."],["02","Culegem","Cu mâna, dis-de-dimineață."],["03","Pregătim","Cu grijă, în lădițe aerisite."]].map(([n,t,d])=><div key={n} className="border-l border-white/15 pl-6"><span className="font-display text-3xl italic text-leaf-400">{n}</span><h3 className="mt-5 text-lg font-bold">{t}</h3><p className="mt-2 text-sm leading-6 text-stone-400">{d}</p></div>)}</div></div></Reveal>
      </section>

      <section id="comanda" className="anchor-section py-24 lg:py-32"><Reveal className="mx-auto max-w-5xl px-5"><div className="cta-glow relative overflow-hidden rounded-[2.5rem] bg-fig-700 px-6 py-16 text-center text-white shadow-soft sm:px-16"><div className="orb absolute -left-16 -top-16 h-56 w-56 rounded-full border-[40px] border-white/5"/><div className="orb orb-delay absolute -bottom-24 -right-16 h-64 w-64 rounded-full bg-white/5"/><div className="relative"><p className="text-xs font-bold uppercase tracking-[.2em] text-fig-200">Recoltă limitată</p><h2 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">Vrei să guști vara<br/>din grădina noastră?</h2><p className="mx-auto mt-5 max-w-xl text-fig-100">Scrie-ne și îți spunem când pregătim următoarea lădiță. Disponibilitatea depinde de ce ne oferă grădina.</p><a href="tel:+40773745274" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-7 py-4 font-bold text-fig-800 transition hover:scale-[1.02]">Sună pentru o lădiță <ArrowRight size={18}/></a><p className="mt-5 flex items-center justify-center gap-2 text-sm text-fig-200"><MapPin size={15}/> Ridicare din grădină · detalii la telefon</p></div></div></Reveal></section>

      <footer className="border-t border-stone-200 py-8 dark:border-white/10"><div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 text-center text-sm text-stone-500 sm:flex-row lg:px-8"><p>© {new Date().getFullYear()} Grădina lui Patrick & Alexia. Crescută cu soare.</p><p className="flex items-center gap-2">Culese cu <Heart size={14} className="text-fig-600" fill="currentColor"/> de Patrick & Alexia</p></div></footer>
    </main>
  );
}
