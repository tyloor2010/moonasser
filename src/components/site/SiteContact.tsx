import { EMAIL, SOCIALS } from "@/lib/socials";
import resumeAsset from "@/assets/resume.pdf.asset.json";
import Reveal from "./Reveal";

const SiteContact = () => (
  <>
    <section className="flex min-h-[70svh] flex-col items-center justify-center bg-reel-paper px-4 py-24 text-center font-reel">
      <Reveal className="text-2xl font-bold text-reel-ink/60 md:text-3xl">
        so…
      </Reveal>
      <Reveal
        delay={200}
        className="mt-4 max-w-[16ch] text-4xl font-black leading-tight tracking-tight text-reel-ink md:text-7xl"
      >
        Let's create something{" "}
        <span className="text-reel-red">people won't forget.</span>
      </Reveal>
    </section>

    <section
      id="contact"
      className="scroll-mt-14 bg-reel-dark px-4 py-24 text-center font-reel"
    >
      <Reveal anim="intro-slam">
        <a
          href={`mailto:${EMAIL}`}
          className="inline-block rounded-full border-2 border-reel-paper bg-reel-paper px-10 py-4 text-2xl font-black text-reel-ink transition-transform hover:scale-105 md:text-4xl"
        >
          DM me now
        </a>
      </Reveal>
      <Reveal
        delay={200}
        className="mt-6 text-sm text-reel-paper/70 md:text-base"
      >
        <a
          href={`mailto:${EMAIL}`}
          className="underline-offset-4 hover:underline"
        >
          {EMAIL}
        </a>
      </Reveal>
      <Reveal delay={300} className="mt-8 flex flex-wrap justify-center gap-3">
        {SOCIALS.map(({ label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-md border-2 border-reel-paper/30 px-3 py-1.5 text-sm font-bold text-reel-paper transition-colors hover:border-reel-yellow hover:bg-reel-yellow hover:text-reel-ink"
          >
            {label}
          </a>
        ))}
        <a
          href="https://moonasser.gumroad.com/"
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border-2 border-reel-pink bg-reel-pink px-3 py-1.5 text-sm font-black text-reel-ink"
        >
          Gumroad Store
        </a>
        <a
          href={resumeAsset.url}
          download="Mohamed_Nasser_Resume.pdf"
          className="rounded-md border-2 border-reel-yellow bg-reel-yellow px-3 py-1.5 text-sm font-black text-reel-ink"
        >
          Résumé ↓
        </a>
      </Reveal>
      <p className="mt-16 text-xs text-reel-paper/40">
        © {new Date().getFullYear()} Mohamed Nasser — Alex, Egypt
      </p>
    </section>
  </>
);

export default SiteContact;
