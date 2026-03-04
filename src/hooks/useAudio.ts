import { useCallback, useRef } from 'react';

// Refined, professional tactile sound palette (iOS-inspired)
const SOUNDS = {
  // UI Interaction
  tap: 'https://cdn.freesound.org/previews/256/256113_3263906-lq.mp3', // Subtle, fast tick
  open: 'https://cdn.freesound.org/previews/652/652824_11236211-lq.mp3', // High-end smooth open
  close: 'https://cdn.freesound.org/previews/652/652825_11236211-lq.mp3', // High-end smooth close
  notify: 'https://cdn.freesound.org/previews/235/235911_2391486-lq.mp3', // Clean system chime
  
  // Game Actions (Defender)
  shoot: 'https://cdn.freesound.org/previews/151/151022_2611214-lq.mp3', // "Pew" laser
  explode: 'https://cdn.freesound.org/previews/514/514154_10911468-lq.mp3', // Controlled impact
  gameover: 'https://cdn.freesound.org/previews/159/159408_2890333-lq.mp3' // Clean failure
};

export const useAudio = () => {
  const audioCache = useRef<Record<string, HTMLAudioElement>>({});

  const playSound = useCallback((type: keyof typeof SOUNDS) => {
    try {
      // Create element if not cached
      if (!audioCache.current[type]) {
        audioCache.current[type] = new Audio(SOUNDS[type]);
      }
      
      const audio = audioCache.current[type];
      
      // Professional volume levels
      audio.volume = type === 'shoot' ? 0.1 : 0.2;
      
      // Zero-latency reset
      audio.currentTime = 0;
      
      const playPromise = audio.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Silent fail for browser policy
        });
      }
    } catch (e) {
      // Audio engine fail-safe
    }
  }, []);

  return { playSound };
};
