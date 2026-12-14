import { useState } from "react";
import Reveal from "./Reveal";
import synexisCert from "@/assets/certs/synexis-nasa-cert.webp.asset.json";
import itcCert from "@/assets/certs/itc-2026-visiontrack-cert.webp.asset.json";
import nasaPersonalCert from "@/assets/certs/nasa-cert-mohamed-nasser.webp.asset.json";
import nasaSedikCert from "@/assets/certs/nasa-cert-mohamed-nasser-sedik.webp.asset.json";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

type Cert = {
  title: string;
  tag: string;
  detail: string;
  src: string;
};

const certs: Cert[] = [
  {
    title: "Galactic Problem Solver",
    tag: "NASA Space Apps 2026",
    detail:
      "Awarded to team Synexis for outstanding participation in the 2026 NASA Space Apps Challenge.",
    src: synexisCert.url,
  },
  {
    title: "Certificate of Appreciation",
    tag: "ITC-Egypt 2026",
    detail:
      "Outstanding performance in the ITC-Egypt 2026 competition with the Vision Track AI project.",
    src: itcCert.url,
  },
  {
    title: "Galactic Problem Solver",
    tag: "NASA Space Apps 2026 — Synexis",
    detail:
      "Personal certificate awarded to Mohamed Nasser for the 2026 NASA Space Apps Challenge with team Synexis.",
    src: nasaPersonalCert.url,
  },
  {
    title: "Galactic Problem Solver",
    tag: "NASA Space Apps 2026 — Quartella Apex",
    detail:
      "Awarded to Mohamed Nasser Sedik for the 2026 NASA Space Apps Challenge (Giza, online) with team Quartella Apex and the FieldWise project.",
    src: nasaSedikCert.url,
  },
];

const SiteCertificates = () => {
  const [open, setOpen] = useState<Cert | null>(null);

  return (
    <section id="certificates" className="bg-reel-paper px-5 py-20 md:px-10">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <span className="inline-block -rotate-2 border-2 border-black bg-reel-yellow px-3 py-1 text-xs font-bold uppercase tracking-widest text-black">
            proof of work
          </span>
          <h2 className="mt-4 font-display text-4xl uppercase leading-none text-black md:text-6xl">
            certificates<span className="text-reel-red">.</span>
          </h2>
        </Reveal>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {certs.map((cert) => (
            <Reveal key={cert.src}>
              <button
                type="button"
                onClick={() => setOpen(cert)}
                className="group block w-full border-2 border-black bg-white text-left shadow-[8px_8px_0_hsl(var(--reel-red))] transition-transform duration-200 hover:-translate-y-1"
              >
                <div className="aspect-[4/3] w-full overflow-hidden border-b-2 border-black bg-black">
                  <img
                    src={cert.src}
                    alt={cert.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block border border-black bg-reel-yellow px-2 py-0.5 text-[11px] font-bold uppercase tracking-wider text-black">
                    {cert.tag}
                  </span>
                  <h3 className="mt-3 font-display text-xl uppercase text-black">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-black/70">
                    {cert.detail}
                  </p>
                </div>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Dialog
        open={open !== null}
        onOpenChange={(isOpen) => {
          if (!isOpen) setOpen(null);
        }}
      >
        <DialogContent className="max-h-[90svh] max-w-4xl overflow-auto border-2 border-black bg-white p-0 shadow-[10px_10px_0_hsl(var(--reel-red))]">
          {open && (
            <>
              <div className="border-b-2 border-black px-4 py-3">
                <DialogTitle className="font-display text-sm uppercase text-black">
                  {open.title}
                </DialogTitle>
                <DialogDescription className="sr-only">
                  {open.detail}
                </DialogDescription>
              </div>
              <div className="aspect-[4/3] w-full bg-black">
                <img
                  src={open.src}
                  alt={open.title}
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default SiteCertificates;
