import maStudioCover from "@/assets/ma-studio/cover.png.asset.json";

const SiteMAStudio = () => (
  <section
    id="ma-studio"
    aria-labelledby="ma-studio-title"
    className="border-b-2 border-reel-ink bg-reel-paper px-5 py-14 font-reel text-reel-ink md:px-8 md:py-20"
  >
    <div className="mx-auto max-w-5xl">
      <div className="mb-7 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <h2
          id="ma-studio-title"
          className="font-reel-display text-5xl leading-none md:text-7xl"
        >
          MA STUDIO<span className="text-reel-red">.</span>
        </h2>
        <p className="text-lg font-bold md:pb-1 md:text-xl">
          Founder Of MA Studio
        </p>
      </div>
      <img
        src={maStudioCover.url}
        alt="MA Studio — super. digital."
        width={1648}
        height={624}
        className="block aspect-[1648/624] w-full border-2 border-reel-ink object-contain"
        loading="lazy"
        decoding="async"
      />
    </div>
  </section>
);

export default SiteMAStudio;
