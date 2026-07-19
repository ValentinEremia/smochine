import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/reveal";

const products = [
  {
    name: "Brown Turkey",
    label: "Preferatele tuturor",
    description: "Smochine mov, moi și parfumate, cu miez dulce și bogat — soiul clasic pe care îl aștepți toată vara.",
    price: "22 lei",
    unit: "/ kg",
    image: "/recolta-smochine-premium.jpg",
    accent: "bg-[#eadce7]",
    features: ["Miez rubiniu", "Gust intens", "Recoltă zilnică"],
  },
  {
    name: "Galben Românesc",
    label: "Recoltă rară",
    description: "Smochine galbene românești, delicate, cu pulpă aurie și aromă fină de miere. Puține și greu de uitat.",
    price: "32 lei",
    unit: "/ kg",
    image: "/smochine-galben-romanesc-v2.jpg",
    accent: "bg-[#fff0b8]",
    features: ["Aromă de miere", "Textură catifelată", "Cantitate limitată"],
  },
  {
    name: "Dulceața Mihaelei",
    label: "Făcută în casă",
    description: "Smochine coapte încet, transformate de mătușa Mihaela într-un borcan plin de vară.",
    price: "25 lei",
    unit: "/ borcan · 300 g",
    image: "/dulceata-mihaela-v1.jpg",
    accent: "bg-[#e5f0da]",
    features: ["Loturi mici", "Textură bogată", "Perfectă pentru deserturi"],
  },
];

export function ProductsSection() {
  return (
    <section id="produse" className="anchor-section bg-[#f7f3e9] py-24 dark:bg-[#132118] lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <p className="green-kicker">Din grădină și din cămară</p>
            <h2 className="mt-5 max-w-3xl font-display text-5xl font-semibold leading-[.95] sm:text-7xl">Alege gustul care<br /><span className="text-[#72a83d]">te cheamă la masă.</span></h2>
          </div>
          <p className="max-w-sm text-base leading-7 text-[#688071] dark:text-white/60">Recolta este mică și se schimbă de la o zi la alta. Rezervă din timp ce îți place.</p>
        </Reveal>

        <div className="mt-16 grid gap-6 lg:grid-cols-3">
          {products.map((product, index) => (
            <Reveal key={product.name} delay={index * 100} className="h-full">
              <article className="group flex h-full flex-col overflow-hidden rounded-[30px] border border-[#173b25]/10 bg-white dark:border-white/10 dark:bg-white/5">
                <div className="relative aspect-square overflow-hidden">
                  <Image src={product.image} alt={product.name} fill quality={86} sizes="(max-width:1024px) 92vw, 380px" className="object-cover transition duration-700 group-hover:scale-[1.04]" />
                  <span className="absolute left-5 top-5 rounded-full bg-white/90 px-4 py-2 text-[9px] font-bold uppercase tracking-[.16em] text-[#28682f] backdrop-blur">{product.label}</span>
                </div>
                <div className={`${product.accent} flex flex-1 flex-col p-7 text-[#173b25]`}>
                  <h3 className="font-display text-3xl font-semibold">{product.name}</h3>
                  <p className="mt-3 min-h-[72px] text-sm leading-6 text-[#52705c]">{product.description}</p>
                  <div className="mt-6 space-y-2">{product.features.map((feature) => <p key={feature} className="flex items-center gap-2 text-xs font-medium"><Check size={14} className="text-[#43843d]" />{feature}</p>)}</div>
                  <div className="mt-8 flex items-end justify-between border-t border-[#173b25]/15 pt-6">
                    <p><strong className="font-display text-3xl">{product.price}</strong><span className="ml-1 text-[10px] font-bold uppercase tracking-wider text-[#52705c]">{product.unit}</span></p>
                    <a href="#formular" aria-label={`Rezervă ${product.name}`} className="grid h-11 w-11 place-items-center rounded-full bg-[#28682f] text-white transition hover:scale-110"><ArrowRight size={17} /></a>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal className="mt-10 rounded-[28px] bg-[#28682f] px-7 py-7 text-white sm:flex sm:items-center sm:justify-between">
          <div><p className="font-display text-2xl font-semibold">Nu știi ce să alegi?</p><p className="mt-1 text-sm text-white/65">Spune-ne pentru câte persoane pregătești masa și îți recomandăm noi combinația potrivită.</p></div>
          <a href="#formular" className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#ffd85a] px-6 py-3 text-[10px] font-bold uppercase tracking-[.12em] text-[#173b25] sm:mt-0">Cere o recomandare <ArrowRight size={15} /></a>
        </Reveal>
      </div>
    </section>
  );
}
