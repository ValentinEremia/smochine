import Image from "next/image";
import { ArrowRight, Check, Heart, Leaf, MapPin, ShoppingBasket, Sparkles, Truck } from "lucide-react";
import { MobileMenu } from "@/components/mobile-menu";
import { Reveal } from "@/components/reveal";
import { ThemeToggle } from "@/components/theme-toggle";

const benefits = [
  { icon: Leaf, title: "Crescute natural", text: "Fructe îngrijite în ritmul grădinii." },
  { icon: ShoppingBasket, title: "Culese manual", text: "Alese una câte una, doar când sunt coapte." },
  { icon: Truck, title: "Proaspete", text: "De la noi din grădină, direct la tine." },
];

const steps = [
  ["01", "Privim", "În fiecare dimineață verificăm fructele care s-au copt peste noapte."],
  ["02", "Culegem", "Patrick și Alexia aleg smochinele moi, parfumate și sănătoase."],
  ["03", "Pregătim", "Le așezăm cu grijă în lădițe, fără să le înghesuim."],
];

export default function Home() {
  return (
    <main id="continut" className="overflow-hidden">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-[#203d2d]/10 bg-[#f8f5ed]/90 backdrop-blur-xl dark:border-white/10 dark:bg-[#101a14]/90">
        <div className="mx-auto flex h-20 max-w-[1320px] items-center justify-between px-5 lg:px-10">
          <a href="#acasa" className="flex items-center gap-3" aria-label="Grădina lui Patrick și Alexia — acasă">
            <span className="grid h-10 w-10 place-items-center rounded-full bg-[#173d29] text-white"><Leaf size={19}/></span>
            <span className="font-display text-[18px] font-semibold leading-[.95] text-[#173d29] dark:text-white">Grădina<br/><span className="font-sans text-[9px] font-bold uppercase tracking-[.18em] text-[#9a5547] dark:text-[#e0a899]">lui Patrick & Alexia</span></span>
          </a>
          <nav className="hidden items-center gap-9 text-[13px] font-semibold md:flex" aria-label="Navigație principală">
            <a className="nav-link" href="#acasa">Acasă</a><a className="nav-link" href="#smochine">Smochinele</a><a className="nav-link" href="#poveste">Povestea noastră</a><a className="nav-link" href="#proces">Cum culegem</a>
          </nav>
          <div className="flex items-center gap-2"><ThemeToggle/><a href="#comanda" className="hidden bg-[#173d29] px-5 py-3 text-[11px] font-bold uppercase tracking-[.12em] text-white transition hover:bg-[#28593f] sm:block">Comandă acum</a><MobileMenu/></div>
        </div>
      </header>

      <section id="acasa" className="anchor-section relative mt-[var(--header-height)] grid min-h-[calc(100svh-var(--header-height))] bg-[#173d29] text-white lg:grid-cols-[1.04fr_.96fr]">
        <div className="relative z-20 flex items-center px-6 py-20 sm:px-12 lg:px-[max(5vw,72px)]">
          <div className="hero-copy max-w-[650px]">
            <p className="mb-7 flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.24em] text-[#d8c5a4]"><span className="h-px w-10 bg-[#d8c5a4]"/> Recolta de vară · crescută acasă</p>
            <h1 className="font-display text-5xl font-medium leading-[.98] tracking-[-.03em] sm:text-7xl xl:text-[86px]">Smochine cu gust<br/><em className="font-normal text-[#e9c9ad]">de copilărie.</em></h1>
            <p className="mt-7 max-w-xl text-base leading-8 text-white/70 sm:text-lg">Culese cu mâna de Patrick și Alexia, din grădina familiei. Puține, parfumate și oferite exact așa cum le-a copt soarele.</p>
            <div className="mt-9 flex flex-wrap gap-3"><a href="#smochine" className="group inline-flex items-center gap-3 bg-[#f6f1e6] px-7 py-4 text-sm font-bold text-[#173d29] transition hover:bg-white">Descoperă recolta <ArrowRight size={17} className="transition group-hover:translate-x-1"/></a><a href="#poveste" className="inline-flex items-center border border-white/30 px-7 py-4 text-sm font-bold transition hover:bg-white/10">Povestea noastră</a></div>
            <div className="mt-12 flex flex-wrap gap-6 border-t border-white/15 pt-6 text-xs text-white/65"><span className="flex items-center gap-2"><Check size={15} className="text-[#b9cf92]"/> Fără grabă</span><span className="flex items-center gap-2"><Check size={15} className="text-[#b9cf92]"/> Fără pesticide</span><span className="flex items-center gap-2"><Check size={15} className="text-[#b9cf92]"/> Cu multă grijă</span></div>
          </div>
        </div>
        <div className="relative min-h-[520px] overflow-hidden lg:min-h-full"><Image src="/patrick-alexia-hero-v4.jpg" alt="Patrick și Alexia culegând smochine" fill priority quality={82} sizes="(max-width: 1024px) 100vw, 48vw" className="hero-image object-cover object-center"/><div className="absolute inset-0 bg-gradient-to-t from-[#173d29]/35 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#173d29]/25 lg:to-transparent"/><div className="absolute bottom-6 right-6 border border-white/30 bg-black/20 px-4 py-3 text-[10px] font-bold uppercase tracking-[.2em] text-white backdrop-blur-md">Culeasă în familie</div></div>
      </section>

      <section className="border-b border-[#173d29]/10 bg-[#f0eee6] py-10 dark:border-white/10 dark:bg-[#18221b]">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 md:grid-cols-3 lg:px-10">{benefits.map(({icon:Icon,title,text},index)=><div key={title} className={`flex items-center gap-5 ${index ? "md:border-l md:border-[#173d29]/15 md:pl-10 dark:md:border-white/15" : ""}`}><span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-[#dfe5d7] text-[#173d29] dark:bg-white/10 dark:text-[#d8e7d2]"><Icon size={21}/></span><div><h2 className="font-display text-xl font-semibold">{title}</h2><p className="mt-1 text-sm text-stone-600 dark:text-stone-400">{text}</p></div></div>)}</div>
      </section>

      <section id="poveste" className="anchor-section bg-[#faf8f2] py-24 dark:bg-[#111a14] lg:py-32">
        <div className="mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-[.9fr_1.1fr] lg:px-10">
          <Reveal direction="left" className="relative mx-auto w-full max-w-[520px]"><div className="overflow-hidden rounded-t-[150px]"><Image src="/patrick-alexia-poveste-v4.jpg" alt="Patrick și Alexia în grădina cu smochini" width={985} height={1597} quality={84} sizes="(max-width:1024px) 90vw, 520px" className="aspect-[4/5] w-full object-cover object-center transition duration-700 hover:scale-[1.02]"/></div><div className="absolute -bottom-7 right-0 w-48 bg-[#9a5547] p-6 text-white sm:-right-8"><Heart size={22} fill="currentColor"/><p className="mt-4 font-display text-xl italic">O vară trăită împreună.</p></div></Reveal>
          <Reveal direction="right" className="lg:pl-8"><p className="editorial-label">Povestea noastră</p><h2 className="mt-5 font-display text-4xl font-medium leading-[1.08] tracking-tight sm:text-6xl">O grădină mică.<br/>Doi culegători <em className="font-normal text-[#9a5547]">pricepuți.</em></h2><p className="mt-7 max-w-2xl text-lg leading-8 text-stone-600 dark:text-stone-300">Într-o dimineață de vară, Patrick a observat că smochinii familiei erau plini de fructe coapte. Alexia i s-a alăturat, iar prima lor lădiță a ajuns la vecini.</p><p className="mt-4 max-w-2xl leading-7 text-stone-600 dark:text-stone-400">Astăzi aleg împreună fiecare fruct. Nu vor să vândă mult — vor să ofere smochine bune, culese în ziua potrivită, oamenilor care le apreciază.</p><div className="mt-10 grid grid-cols-3 border-y border-[#173d29]/15 py-7 dark:border-white/15"><div><strong className="font-display text-3xl text-[#173d29] dark:text-white">2</strong><p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-stone-500">culegători</p></div><div className="border-l border-[#173d29]/15 pl-6 dark:border-white/15"><strong className="font-display text-3xl text-[#173d29] dark:text-white">100%</strong><p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-stone-500">manual</p></div><div className="border-l border-[#173d29]/15 pl-6 dark:border-white/15"><strong className="font-display text-3xl text-[#173d29] dark:text-white">1</strong><p className="mt-1 text-[10px] font-bold uppercase tracking-wider text-stone-500">grădină</p></div></div></Reveal>
        </div>
      </section>

      <section id="smochine" className="anchor-section bg-[#efede5] py-24 dark:bg-[#18221b] lg:py-32">
        <div className="mx-auto max-w-7xl px-6 lg:px-10"><div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end"><div><p className="editorial-label">Recolta de sezon</p><h2 className="mt-4 font-display text-4xl font-medium sm:text-5xl">Din grădină, pentru masa ta.</h2></div><p className="max-w-md text-sm leading-6 text-stone-600 dark:text-stone-400">Disponibilitatea se schimbă de la o zi la alta. Natura hotărăște cât culegem.</p></div>
          <div className="mt-14 grid gap-7 lg:grid-cols-3">
            <Reveal><article className="product-card"><div className="relative aspect-square overflow-hidden bg-[#d9d6ca]"><Image src="/recolta-smochine-premium.jpg" alt="Bol cu smochine proaspete" fill quality={84} sizes="(max-width:1024px) 90vw, 390px" className="object-cover transition duration-700 hover:scale-105"/><span className="product-tag">Proaspăt</span></div><div className="p-6"><h3 className="font-display text-2xl font-semibold">Smochine Fresh Select</h3><p className="mt-3 text-sm leading-6 text-stone-600 dark:text-stone-400">Fructe moi și parfumate, alese în dimineața ridicării.</p><a href="#comanda" className="product-link">Rezervă o lădiță <ArrowRight size={15}/></a></div></article></Reveal>
            <Reveal delay={100}><article className="product-card"><div className="relative aspect-square overflow-hidden bg-[#d9d6ca]"><Image src="/patrick-alexia-hero-v4.jpg" alt="Smochine culese de Patrick și Alexia" fill quality={80} sizes="(max-width:1024px) 90vw, 390px" className="object-cover object-[65%_center] transition duration-700 hover:scale-105"/><span className="product-tag">Cules manual</span></div><div className="p-6"><h3 className="font-display text-2xl font-semibold">Lădița lui Patrick & Alexia</h3><p className="mt-3 text-sm leading-6 text-stone-600 dark:text-stone-400">O selecție atentă, pregătită chiar de cei doi frați.</p><a href="#comanda" className="product-link">Află disponibilitatea <ArrowRight size={15}/></a></div></article></Reveal>
            <Reveal delay={200}><article className="product-card"><div className="relative aspect-square overflow-hidden bg-[#d9d6ca]"><Image src="/smochine-pe-ramura.jpg" alt="Smochine coapte pe ramură" fill quality={84} sizes="(max-width:1024px) 90vw, 390px" className="object-cover transition duration-700 hover:scale-105"/><span className="product-tag">Din copac</span></div><div className="p-6"><h3 className="font-display text-2xl font-semibold">Recolta zilei</h3><p className="mt-3 text-sm leading-6 text-stone-600 dark:text-stone-400">Ce s-a copt astăzi, pregătit simplu și fără drumuri lungi.</p><a href="#comanda" className="product-link">Întreabă-ne ce avem <ArrowRight size={15}/></a></div></article></Reveal>
          </div>
        </div>
      </section>

      <section id="proces" className="anchor-section bg-[#173d29] py-24 text-white lg:py-32"><div className="mx-auto max-w-7xl px-6 lg:px-10"><Reveal className="text-center"><p className="text-[10px] font-bold uppercase tracking-[.24em] text-[#d8c5a4]">În fiecare dimineață</p><h2 className="mt-4 font-display text-4xl font-medium sm:text-6xl">De la ramură la lădiță.</h2></Reveal><div className="relative mt-16 grid gap-10 md:grid-cols-3"><div className="absolute left-[16%] right-[16%] top-7 hidden border-t border-dashed border-white/25 md:block"/>{steps.map(([n,title,text],i)=><Reveal key={n} delay={i*120} className="relative text-center"><span className="mx-auto grid h-14 w-14 place-items-center rounded-full border border-[#d8c5a4] bg-[#173d29] font-display text-lg text-[#d8c5a4]">{n}</span><h3 className="mt-7 font-display text-2xl">{title}</h3><p className="mx-auto mt-3 max-w-xs text-sm leading-6 text-white/60">{text}</p></Reveal>)}</div></div></section>

      <section id="comanda" className="anchor-section relative bg-[#faf8f2] py-24 dark:bg-[#111a14] lg:py-32"><div className="absolute right-[-80px] top-[-80px] h-72 w-72 rounded-full border border-[#173d29]/10"/><Reveal className="relative mx-auto max-w-4xl px-6 text-center"><Sparkles className="mx-auto text-[#9a5547]"/><p className="editorial-label mt-6">Recoltă limitată</p><h2 className="mt-5 font-display text-4xl font-medium leading-tight sm:text-6xl">Fii primul care află<br/>când începe culesul.</h2><p className="mx-auto mt-6 max-w-xl leading-7 text-stone-600 dark:text-stone-400">Sună-ne și îți spunem când pregătim următoarele lădițe. Ridicarea și toate detaliile se stabilesc direct cu familia.</p><a href="tel:+40773745274" className="mt-9 inline-flex items-center gap-3 bg-[#9a5547] px-8 py-4 font-bold text-white transition hover:bg-[#7d4035]">Sună pentru o lădiță <ArrowRight size={17}/></a><p className="mt-5 flex items-center justify-center gap-2 text-xs text-stone-500"><MapPin size={14}/> Ridicare din grădină · detalii la telefon</p></Reveal></section>

      <footer className="bg-[#e8e6de] py-14 dark:bg-[#0d1510]"><div className="mx-auto grid max-w-7xl gap-10 px-6 sm:grid-cols-3 lg:px-10"><div><p className="font-display text-2xl font-semibold text-[#173d29] dark:text-white">Grădina</p><p className="mt-2 text-[10px] font-bold uppercase tracking-[.18em] text-[#9a5547]">lui Patrick & Alexia</p><p className="mt-5 max-w-xs text-sm leading-6 text-stone-600 dark:text-stone-400">O grădină mică, îngrijită cu răbdare și două perechi de mâini harnice.</p></div><div><p className="footer-title">Descoperă</p><div className="mt-5 grid gap-3 text-sm text-stone-600 dark:text-stone-400"><a href="#smochine">Smochinele</a><a href="#poveste">Povestea noastră</a><a href="#proces">Cum culegem</a></div></div><div><p className="footer-title">Contact</p><a href="tel:+40773745274" className="mt-5 block font-display text-xl">+40 773 745 274</a><p className="mt-3 text-sm text-stone-500">Detalii și disponibilitate la telefon</p></div></div><div className="mx-auto mt-12 flex max-w-7xl flex-col justify-between gap-3 border-t border-[#173d29]/10 px-6 pt-6 text-xs text-stone-500 sm:flex-row lg:px-10 dark:border-white/10"><p>© {new Date().getFullYear()} Grădina lui Patrick & Alexia.</p><p className="flex items-center gap-2">Culese cu <Heart size={13} fill="currentColor" className="text-[#9a5547]"/> în familie</p></div></footer>
    </main>
  );
}
