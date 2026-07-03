import { useEffect, useRef } from 'react';
import { useAppStore } from '../../store/useAppStore';

/**
 * Invisible component that handles background music and sound effects.
 * Reacts to Zustand store state (isMuted).
 */
export function AudioController() {
  const isMuted = useAppStore((s) => s.isMuted);
  const isLoaded = useAppStore((s) => s.isLoaded);

  const bgMusicRef = useRef<HTMLAudioElement | null>(null);
  const hoverSoundRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // In a real scenario, you'd place ambient.mp3 and hover.mp3 in public/audio/
    // For now, we instantiate the Audio objects and handle their state.
    bgMusicRef.current = new Audio('/audio/ambient.mp3');
    bgMusicRef.current.loop = true;
    bgMusicRef.current.volume = 0.3;

    hoverSoundRef.current = new Audio('/audio/hover.mp3');
    hoverSoundRef.current.volume = 0.5;

    // We can expose sound methods globally if needed, or handle it via store events
    window.playHoverSound = () => {
      if (!isMuted && hoverSoundRef.current) {
        hoverSoundRef.current.currentTime = 0;
        hoverSoundRef.current.play().catch(() => {}); // ignore autoplay restrictions
      }
    };

    return () => {
      if (bgMusicRef.current) {
        bgMusicRef.current.pause();
        bgMusicRef.current = null;
      }
      delete window.playHoverSound;
    };
  }, []);

  // Handle mute/unmute and initial play when loaded
  useEffect(() => {
    if (!bgMusicRef.current) return;

    if (isMuted) {
      bgMusicRef.current.pause();
    } else if (isLoaded) {
      // Browsers require user interaction before playing audio
      // This might fail if the user hasn't clicked anywhere yet
      bgMusicRef.current.play().catch(() => {
        // Autoplay blocked, wait for user interaction
        const playOnInteract = () => {
          if (!isMuted && bgMusicRef.current) {
            bgMusicRef.current.play().catch(() => {});
          }
          window.removeEventListener('click', playOnInteract);
        };
        window.addEventListener('click', playOnInteract);
      });
    }
  }, [isMuted, isLoaded]);

  return null; // This component doesn't render anything
}
