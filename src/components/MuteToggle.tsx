import { useEffect, useState } from "react";
import { Volume2, VolumeX } from "lucide-react";
import { isMuted, setMuted, subscribeMute, unlockAudio, playClick } from "@/lib/sfx";

const MuteToggle = () => {
  const [muted, setMutedState] = useState<boolean>(true);

  useEffect(() => {
    setMutedState(isMuted());
    const unsub = subscribeMute((m) => setMutedState(m));
    return () => {
      unsub();
    };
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
      title={muted ? "Sound off" : "Sound on"}
      className="fixed top-4 left-1/2 -translate-x-1/2 z-[110] w-10 h-10 rounded-full bg-card/80 backdrop-blur-md border border-border text-muted-foreground hover:text-primary hover:border-primary/50 flex items-center justify-center transition-all duration-500 shadow-lg hover:scale-110"
    >
      {muted ? (
        <VolumeX className="w-4 h-4" />
      ) : (
        <Volume2 className="w-4 h-4 text-primary" />
      )}
    </button>
  );
};

export default MuteToggle;
