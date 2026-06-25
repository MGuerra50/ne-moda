"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { gsap, registerGSAP } from "@/lib/gsap/registerGSAP";
import { useScrollState } from "@/context/ScrollContext";
import { cn } from "@/lib/cn";
import { Logo } from "@/components/layout/Logo";

const socialLinks = ["Instagram", "X", "LinkedIn"];

const footerLinks = [
  "Política de Privacidade",
  "Termos de Uso",
  "Envio & Devoluções",
  "Contato",
];

export function LuxuryFooter() {
  const footerRef = useRef<HTMLElement>(null);
  const { progress } = useScrollState();
  const isVisible = progress >= 0.92;

  useGSAP(() => {
    registerGSAP();
    const el = footerRef.current;
    if (!el || !isVisible) return;

    gsap.fromTo(
      el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        scrollTrigger: {
          trigger: el,
          start: "top 85%",
          end: "top 50%",
          scrub: 1,
        },
      }
    );
  }, [isVisible]);

  return (
    <footer
      ref={footerRef}
      className={cn(
        "relative z-20 min-h-screen bg-bg-elevated px-6 py-24 transition-opacity duration-700 md:px-10",
        isVisible ? "opacity-100" : "pointer-events-none opacity-0"
      )}
      aria-hidden={!isVisible}
    >
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-16 md:min-h-[60vh]">
        <div className="grid gap-12 md:grid-cols-3">
          <div>
            <Logo size="md" />
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-text-muted">
              Moda masculina de engenharia avançada. Edições limitadas para
              quem exige precisão.
            </p>
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] text-white/40">LEGAL</p>
            <ul className="mt-4 space-y-3">
              {footerLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-text-muted transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="text-xs tracking-[0.2em] text-white/40">SOCIAL</p>
            <ul className="mt-4 space-y-3">
              {socialLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="text-sm text-text-muted transition-colors hover:text-white"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8">
          <p className="text-xs tracking-widest text-white/30">
            © {new Date().getFullYear()} NE. Todos os direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
}
