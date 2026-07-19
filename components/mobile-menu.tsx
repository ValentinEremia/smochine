"use client";

import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [["Produse și prețuri", "#produse"], ["Povestea", "#poveste"], ["Cum culegem", "#proces"]];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  return (
    <div className="md:hidden">
      <button type="button" className="grid h-10 w-10 place-items-center" onClick={() => setOpen(!open)} aria-label={open ? "Închide meniul" : "Deschide meniul"} aria-expanded={open} aria-controls="mobile-navigation">{open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}</button>
      {open && <nav id="mobile-navigation" aria-label="Navigație mobilă" className="absolute left-4 right-4 top-20 rounded-2xl border border-stone-200 bg-[#fffdf8] p-4 shadow-soft dark:border-white/10 dark:bg-[#171612]">{links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="block rounded-xl px-4 py-3 font-medium hover:bg-leaf-50 dark:hover:bg-white/5">{label}</a>)}</nav>}
    </div>
  );
}
