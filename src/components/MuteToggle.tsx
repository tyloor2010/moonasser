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
        className={`group flex h-[34px] w-[34px] items-center justify-center rounded-l-full border border-r-0 bg-card/85 backdrop-blur-xl transition-all duration-500 hover:border-primary/50 sm:h-auto sm:w-auto sm:flex-col sm:gap-2 sm:border-border/70 sm:px-1 sm:py-3.5 sm:hover:shadow-[0_0_34px_-8px_hsl(var(--primary)/0.6)] ${
          muted ? "border-border/70" : "border-primary/50 shadow-[0_0_22px_-6px_hsl(var(--primary)/0.8)]"
        }`}
      >
        {/* Icon disc */}
        <span
          className={`relative flex h-[34px] w-[34px] items-center justify-center rounded-l-full transition-all duration-500 sm:h-9 sm:w-9 sm:rounded-full ${
            muted
              ? "text-muted-foreground group-hover:text-foreground sm:bg-muted"
              : "text-primary sm:bg-primary sm:text-primary-foreground sm:animate-play-pulse"
          }`}
        >
          {muted ? (
            <VolumeX className="h-4 w-4" />
          ) : (
            <Volume2 className="h-4 w-4" />
          )}
        </span>

        {/* Equalizer — moves only while sound is on */}
        <span className="hidden h-3.5 items-end gap-[3px] sm:flex">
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
        <span className="hidden rotate-180 font-mono-tech text-[9px] tracking-[0.28em] text-muted-foreground transition-colors duration-500 [writing-mode:vertical-rl] group-hover:text-primary sm:block">
          {muted ? "SOUND OFF" : "SOUND ON"}
        </span>
      </button>
    </div>
  );
};

export default MuteToggle;
