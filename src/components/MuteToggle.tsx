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

  // Step aside while the chat panel is open so nothing ever sits on top of it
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
    <button
      onClick={toggle}
      aria-label={muted ? "Unmute sound" : "Mute sound"}
      title={muted ? "Sound off — click to unmute" : "Sound on — click to mute"}
      className={`group inline-flex shrink-0 items-center gap-2 rounded-full border bg-card/70 py-1.5 pl-1.5 pr-2.5 backdrop-blur-md transition-all duration-500 hover:shadow-[0_0_26px_-8px_hsl(var(--primary)/0.7)] md:pr-3.5 ${
        chatOpen ? "pointer-events-none opacity-0" : ""
      } ${muted ? "border-border/70" : "border-primary/45"}`}
    >
      {/* Icon disc */}
      <span
        className={`flex h-6 w-6 items-center justify-center rounded-full transition-all duration-500 ${
          muted
            ? "bg-muted text-muted-foreground group-hover:text-foreground"
            : "bg-primary text-primary-foreground animate-play-pulse"
        }`}
      >
        {muted ? <VolumeX className="h-3.5 w-3.5" /> : <Volume2 className="h-3.5 w-3.5" />}
      </span>

      {/* Equalizer — moves only while sound is on */}
      <span className="hidden h-3 items-end gap-[2.5px] sm:flex">
        {[0, 1, 2].map((i) => (
          <span
            key={i}
            className={`w-[2.5px] rounded-full transition-colors duration-500 ${
              muted ? "h-1 bg-border" : "h-full bg-primary/70 animate-eq"
            }`}
            style={muted ? undefined : { animationDelay: `${i * 0.18}s` }}
          />
        ))}
      </span>

      {/* State label */}
      <span className="hidden font-mono-tech text-[9px] tracking-[0.22em] text-muted-foreground transition-colors duration-500 group-hover:text-primary md:block">
        {muted ? "SOUND OFF" : "SOUND ON"}
      </span>
    </button>
  );
};

export default MuteToggle;
