import type { LucideIcon } from "lucide-react";
import { PackageCheck, ShoppingBasket, Sun, Truck } from "lucide-react";
import { Reveal } from "@/components/reveal";

type PromiseItem = {
  icon: LucideIcon;
  title: string;
  text: string;
  color: string;
};

const promises: PromiseItem[] = [
  { icon: Sun, title: "Coapte natural", text: "Lăsate în pom până când gustul este deplin.", color: "bg-[#fff0b8]" },
  { icon: ShoppingBasket, title: "Culese manual", text: "Alese una câte una de Patrick și Alexia.", color: "bg-[#e5f0da]" },
  { icon: PackageCheck, title: "Așezate cu grijă", text: "În lădițe mici, ca să ajungă intacte la tine.", color: "bg-[#f2dce6]" },
  { icon: Truck, title: "Locale și proaspete", text: "Fără depozite și fără drumuri inutile.", color: "bg-[#dcecf1]" },
];

export function PromiseStrip() {
  return (
    <section className="relative z-20 -mt-3 pb-24 lg:-mt-14">
      <div className="mx-auto grid max-w-7xl gap-4 px-6 sm:grid-cols-2 lg:grid-cols-4 lg:px-10">
        {promises.map(({ icon: Icon, title, text, color }, index) => (
          <Reveal key={title} delay={index * 75}>
            <article className={`${color} group h-full rounded-[28px] p-6 text-[#173b25] shadow-[0_18px_45px_-28px_rgba(23,59,37,.35)] transition hover:-translate-y-2`}>
              <div className="grid h-12 w-12 place-items-center rounded-full bg-white/70"><Icon size={21} /></div>
              <h2 className="mt-7 font-display text-2xl font-semibold">{title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#52705c]">{text}</p>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
