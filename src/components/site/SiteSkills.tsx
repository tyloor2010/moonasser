import Reveal from "./Reveal";
import Ticker from "./Ticker";

const SKILLS = [
  ["Web Development", "Shipping", "React · TypeScript · Tailwind"],
  ["Programming", "Shipping", "JavaScript · Python"],
  ["Design & UX", "Shipping", "Figma · Framer"],
  ["Problem Solving", "Shipping", "Logic · Debugging"],
  ["Video & Motion", "Shipping", "Editing · Motion graphics"],
  ["AI", "Building", "Prompting · AI APIs · Computer vision"],
  ["Cybersecurity", "Learning", "Linux · Networking"],
  ["Robotics", "Learning", "Arduino · Electronics"],
  ["Game Dev", "Learning", "Unity · C++"],
];

const SiteSkills = () => (
  <section id="skills" className="scroll-mt-14 bg-reel-red font-reel">
    <div className="mx-auto max-w-6xl px-4 py-24">
      <Reveal className="mb-12">
        <p className="text-xl font-bold text-reel-paper md:text-2xl">
          what I'm good at
        </p>
        <h2 className="text-5xl font-black tracking-tight text-reel-paper md:text-8xl">
          skills, honestly.
        </h2>
      </Reveal>
      <div className="flex flex-wrap gap-3">
        {SKILLS.map(([t, lvl, stack], i) => (
          <Reveal
            key={t}
            anim="intro-drop"
            delay={i * 90}
            style={{ "--r": `${(i % 4) * 2 - 3}deg` } as React.CSSProperties}
            className="rounded-lg border-2 border-reel-ink bg-reel-paper px-4 py-3 shadow-[4px_4px_0_hsl(var(--reel-ink))]"
          >
            <div className="flex items-center gap-2">
              <span className="text-lg font-black text-reel-ink md:text-2xl">
                {t}
              </span>
              <span className="rounded bg-reel-yellow px-1.5 text-[10px] font-black uppercase text-reel-ink">
                {lvl}
              </span>
            </div>
            <p className="text-xs text-reel-ink/60">{stack}</p>
          </Reveal>
        ))}
      </div>
    </div>
    <Ticker />
  </section>
);

export default SiteSkills;
