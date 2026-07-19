import Image from "next/image";
import { ArrowRight, Check, Leaf, Sparkles } from "lucide-react";

const highlights = ["Fără pesticide", "Culese dimineața", "Recoltă mică"];

export function HeroSection() {
  return (
    <section id="acasa" className="anchor-section relative mt-[var(--header-height)] bg-white dark:bg-[#132118]">
      <div className="pointer-events-none absolute left-[3%] top-[16%] hidden rotate-[-24deg] text-[#86b34c]/35 sm:block"><Leaf size={54} /></div>
      <div className="pointer-events-none absolute right-[4%] top-[12%] rotate-[28deg] text-[#86b34c]/35"><Leaf size={38} /></div>
      <div className="mx-auto grid min-h-[calc(100svh-var(--header-height))] max-w-[1440px] items-center lg:grid-cols-[.82fr_1.18fr]">
        <div className="hero-copy relative z-10 px-6 py-16 sm:px-12 lg:px-16 xl:px-20">
          <p className="inline-flex items-center gap-2 rounded-full bg-[#edf5e4] px-4 py-2 text-[10px] font-bold uppercase tracking-[.2em] text-[#397337] dark:bg-white/10 dark:text-[#b8db82]"> Recolta verii · din grădina noastră</p>
          <h1 className="mt-7 font-display text-[clamp(3.8rem,7.2vw,7.2rem)] font-semibold leading-[.84] tracking-[-.055em] text-[#173b25] dark:text-white">Smochine<br /><span className="text-[#72a83d]">bune,</span><br />culese cu drag.</h1>
          <p className="mt-7 max-w-lg text-base leading-7 text-[#52705c] dark:text-white/65">Patrick și sora lui, Alexia, aleg cele mai bune smochine din grădina familiei. Dulci, parfumate și gata să ajungă la tine.</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#formular" className="group inline-flex items-center gap-3 rounded-full bg-[#43843d] px-7 py-4 text-[11px] font-bold uppercase tracking-[.12em] text-white transition hover:-translate-y-1 hover:bg-[#28682f]">Rezervă o lădiță <ArrowRight size={16} className="transition group-hover:translate-x-1" /></a>
            <a href="#poveste" className="inline-flex items-center rounded-full border border-[#173b25]/20 px-7 py-4 text-[11px] font-bold uppercase tracking-[.12em] transition hover:border-[#43843d] hover:text-[#43843d] dark:border-white/20">Descoperă povestea</a>
          </div>
          <div className="mt-9 flex flex-wrap gap-x-6 gap-y-3 text-xs font-medium text-[#52705c] dark:text-white/55">
            {highlights.map((item) => <span key={item} className="flex items-center gap-2"><Check size={15} className="text-[#72a83d]" />{item}</span>)}
          </div>
        </div>
        <div className="relative h-[63vw] min-h-[230px] max-h-[400px] self-stretch bg-white sm:h-[660px] sm:max-h-none lg:h-full lg:min-h-[720px]">
          <Image src="/patrick-alexia-hero-bright.jpg" alt="Patrick și Alexia alături de recolta lor de smochine" fill priority quality={88} sizes="(max-width:1024px) 100vw, 60vw" className="hero-image object-contain object-center sm:object-cover" />
          <div className="absolute inset-y-0 left-0 z-10 hidden w-48 bg-gradient-to-r from-white to-transparent dark:from-[#132118] lg:block" />
        </div>
      </div>
    </section>
  );
}
