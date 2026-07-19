"use client";

import { FormEvent, useState } from "react";
import { ArrowRight, CheckCircle2, Mail, Phone } from "lucide-react";

const fieldClass = "mt-2 w-full rounded-2xl border border-[#173b25]/15 bg-white px-4 py-3.5 text-sm text-[#173b25] outline-none transition placeholder:text-[#688071]/55 focus:border-[#43843d] focus:ring-4 focus:ring-[#43843d]/10 dark:border-white/15";

export function OrderForm() {
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus("sending");
    const form = event.currentTarget;
    const body = new URLSearchParams();
    for (const [key, value] of new FormData(form).entries()) {
      body.append(key, String(value));
    }

    try {
      const response = await fetch("/forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: body.toString(),
      });
      if (!response.ok) throw new Error("Trimiterea nu a reușit");
      form.reset();
      setStatus("success");
    } catch {
      setStatus("error");
    }
  }

  return (
    <section id="formular" className="anchor-section bg-[#edf5e4] py-24 dark:bg-[#18281d] lg:py-32">
      <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[.8fr_1.2fr] lg:px-10">
        <div>
          <p className="green-kicker">Cerere de comandă</p>
          <h2 className="mt-5 font-display text-5xl font-semibold leading-[.95] sm:text-7xl">Spune-ne ce<br /><span className="text-[#72a83d]">ți-ar face poftă.</span></h2>
          <p className="mt-7 max-w-md text-base leading-7 text-[#52705c] dark:text-white/60">Completează formularul, iar noi îți confirmăm disponibilitatea, cantitatea și momentul în care poți ridica bunătățile.</p>
          <div className="mt-8 space-y-3 text-sm">
            <p className="flex items-center gap-3"><Phone size={17} className="text-[#43843d]" /><a href="tel:+40773745274">+40 773 745 274</a></p>
            <p className="flex items-center gap-3"><Mail size={17} className="text-[#43843d]" />Răspundem prin telefon sau email</p>
          </div>
        </div>

        <div className="rounded-[32px] bg-white p-6 shadow-[0_30px_70px_-45px_rgba(23,59,37,.45)] dark:bg-[#101b14] sm:p-9">
          {status === "success" ? (
            <div className="grid min-h-[480px] place-items-center text-center" role="status">
              <div><CheckCircle2 size={52} className="mx-auto text-[#43843d]" /><h3 className="mt-5 font-display text-4xl font-semibold">Cererea a plecat!</h3><p className="mx-auto mt-3 max-w-sm leading-7 text-[#688071] dark:text-white/60">Mulțumim! Verificăm recolta și revenim cât de curând cu toate detaliile.</p><button type="button" onClick={() => setStatus("idle")} className="mt-6 text-xs font-bold uppercase tracking-wider text-[#43843d]">Trimite altă cerere</button></div>
            </div>
          ) : (
            <form name="cerere-comanda" action="/forms.html" method="POST" data-netlify="true" data-netlify-honeypot="bot-field" onSubmit={handleSubmit}>
              <input type="hidden" name="form-name" value="cerere-comanda" />
              <input type="hidden" name="subject" value="Cerere nouă de pe site — Grădina lui Patrick & Alexia" />
              <p className="hidden"><label>Nu completa acest câmp: <input name="bot-field" /></label></p>

              <div className="grid gap-5 sm:grid-cols-2">
                <label className="text-xs font-bold uppercase tracking-[.1em]">Numele tău<input className={fieldClass} name="name" type="text" autoComplete="name" required placeholder="Cum te numești?" /></label>
                <label className="text-xs font-bold uppercase tracking-[.1em]">Telefon<input className={fieldClass} name="phone" type="tel" autoComplete="tel" required placeholder="07xx xxx xxx" /></label>
                <label className="text-xs font-bold uppercase tracking-[.1em]">Email<input className={fieldClass} name="email" type="email" autoComplete="email" required placeholder="nume@email.ro" /></label>
                <label className="text-xs font-bold uppercase tracking-[.1em]">Ce dorești?<select className={fieldClass} name="product" required defaultValue=""><option value="" disabled>Alege produsul</option><option>Brown Turkey — 22 lei/kg</option><option>Galben Românesc — 32 lei/kg</option><option>Dulceața Mihaelei — 25 lei/borcan</option><option>Mai multe produse</option><option>Doar informații</option></select></label>
                <label className="text-xs font-bold uppercase tracking-[.1em]">Cantitate<input className={fieldClass} name="quantity" type="text" placeholder="Ex: 2 kg / 3 borcane" /></label>
                <label className="text-xs font-bold uppercase tracking-[.1em]">Cum preferi răspunsul?<select className={fieldClass} name="reply-method" defaultValue="Telefon"><option>Telefon</option><option>Email</option><option>Oricare</option></select></label>
              </div>

              <label className="mt-5 block text-xs font-bold uppercase tracking-[.1em]">Mesaj<textarea className={`${fieldClass} min-h-28 resize-y`} name="message" placeholder="Spune-ne orice detaliu ne-ar ajuta..." /></label>
              <label className="mt-5 flex items-start gap-3 text-xs leading-5 text-[#688071] dark:text-white/55"><input className="mt-1 accent-[#43843d]" type="checkbox" name="consent" required />Sunt de acord ca datele mele să fie folosite pentru a primi un răspuns la această cerere.</label>

              {status === "error" && <p className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700" role="alert">Cererea nu a putut fi trimisă. Încearcă din nou sau sună-ne.</p>}
              <button disabled={status === "sending"} type="submit" className="group mt-7 inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#43843d] px-7 py-4 text-[11px] font-bold uppercase tracking-[.12em] text-white transition hover:bg-[#28682f] disabled:cursor-wait disabled:opacity-65">{status === "sending" ? "Se trimite..." : "Trimite cererea"}<ArrowRight size={16} className="transition group-hover:translate-x-1" /></button>
              <p className="mt-3 text-center text-[10px] text-[#688071] dark:text-white/40">Nu plătești nimic acum. Confirmăm personal fiecare cerere.</p>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
