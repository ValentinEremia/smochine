import { Leaf } from "lucide-react";
import { MobileMenu } from "@/components/mobile-menu";
import { ThemeToggle } from "@/components/theme-toggle";

const navigation = [
  { href: "#produse", label: "Produse & prețuri" },
  { href: "#poveste", label: "Povestea noastră" },
  { href: "#proces", label: "Cum culegem" },
];

export function SiteHeader() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-[#173b25]/10 bg-[#fffdf8]/92 backdrop-blur-xl dark:border-white/10 dark:bg-[#101b14]/92">
      <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-5 lg:px-10">
        <a href="#acasa" className="flex items-center gap-3" aria-label="Grădina lui Patrick și Alexia — acasă">
          <span className="grid h-11 w-11 place-items-center rounded-full bg-[#43843d] text-white"><Leaf size={20} /></span>
          <span className="font-display text-[19px] font-semibold leading-[.88]">Grădina<br /><small className="font-sans text-[8px] font-bold uppercase tracking-[.2em] text-[#74a33b]">Patrick & Alexia</small></span>
        </a>
        <nav className="hidden items-center gap-9 text-[11px] font-bold uppercase tracking-[.12em] md:flex" aria-label="Navigație principală">
          {navigation.map((item) => <a key={item.href} className="nav-link" href={item.href}>{item.label}</a>)}
        </nav>
        <div className="flex items-center gap-2">
          <ThemeToggle />
          <a href="#formular" className="hidden rounded-full bg-[#43843d] px-5 py-3 text-[10px] font-bold uppercase tracking-[.13em] text-white transition hover:bg-[#28682f] sm:block">Vreau smochine</a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
