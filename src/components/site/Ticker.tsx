const items = [
  "C++",
  "AI",
  "WEB DEV",
  "ROBOTICS",
  "UNITY GAMES",
  "VIDEO",
  "DESIGN",
  "MOTION",
];

const Ticker = () => (
  <div className="w-full overflow-hidden border-y-2 border-reel-ink bg-reel-ink py-2.5">
    <div className="intro-ticker flex w-max gap-8 whitespace-nowrap text-sm font-black text-reel-paper md:text-base">
      {[...items, ...items, ...items].map((item, index) => (
        <span key={index}>
          {item} <span className="text-reel-red">✦</span>
        </span>
      ))}
    </div>
  </div>
);

export default Ticker;
