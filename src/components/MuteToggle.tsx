import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isMuted, setMuted, subscribeMute, unlockAudio, playClick } from "@/lib/sfx";

const MuteToggle = () => {
  const [muted, setMutedState] = useState<boolean>(true);
  const [chatOpen, setChatOpen] = useState<boolean>(false);

  useEffect(() => {
    setMutedState(isMuted());
    const unsub = subscribeMute((m) => setMutedState(m));
    return () => {
      unsub();
    };
  }, []);

  // Slide the tab away while the chat panel is open so nothing ever sits on top of it
  useEffect(() => {
    const onChat = (e: Event) => setChatOpen(Boolean((e as CustomEvent).detail));
    window.addEventListener("chat-panel-toggle", onChat);
    return () => window.removeEventListener("chat-panel-toggle", onChat);
  }, []);

  const toggle = () => {
    unlockAudio();
    const next = !muted;
    setMuted(next);
    if (!next) playClick();
  };

  return (
    <div
      className={`fixed right-0 top-1/2 -translate-y-1/2 z-[110] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        chatOpen ? "translate-x-full opacity-0 pointer-events-none" : "translate-x-0 opacity-100"
      }`}
    >
      <button
        onClick={toggle}
        aria-label={muted ? "Unmute sound" : "Mute sound"}
        title={muted ? "Sound off — click to unmute" : "Sound on — click to mute"}
        className="group flex flex-col items-center gap-2 rounded-l-full border border-r-0 border-border/70 bg-card/80 backdrop-blur-xl px-1 py-2.5 sm:px-2 sm:py-3.5 transition-all duration-500 hover:border-primary/40 hover:bg-card hover:shadow-[0_0_34px_-8px_hsl(var(--primary)/0.6)]"
      >
        {/* Icon disc */}
        <span
          className={`relative flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full transition-all duration-500 ${
            muted
              ? "bg-muted text-muted-foreground group-hover:text-foreground"
              : "bg-primary text-primary-foreground animate-play-pulse"
          }`}
        >
          {muted ? (
            <VolumeX className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          ) : (
            <Volume2 className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
          )}
        </span>

        {/* Equalizer — moves only while sound is on */}
        <span className="flex h-3.5 items-end gap-[3px]">
          {[0, 1, 2].map((i) => (
            <span
              key={i}
              className={`w-[3px] rounded-full transition-colors duration-500 ${
                muted ? "h-1 bg-border" : "h-full bg-primary/70 animate-eq"
              }`}
              style={muted ? undefined : { animationDelay: `${i * 0.18}s` }}
            />
          ))}
        </span>

        {/* Vertical label */}
        <span className="hidden sm:block rotate-180 font-mono-tech text-[9px] tracking-[0.28em] text-muted-foreground transition-colors duration-500 [writing-mode:vertical-rl] group-hover:text-primary">
          {muted ? "SOUND OFF" : "SOUND ON"}
        </span>
      </button>
    </div>
  );
};

export default MuteToggle;
