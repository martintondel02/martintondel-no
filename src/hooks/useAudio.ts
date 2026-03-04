import { useCallback, useRef } from 'react';

// Optimized sound collection
const SOUNDS = {
  tap: 'https://cdn.freesound.org/previews/256/256113_3263906-lq.mp3', // Subtle click
  open: 'https://cdn.freesound.org/previews/415/415762_6090639-lq.mp3', // UI Open
  close: 'https://cdn.freesound.org/previews/415/415763_6090639-lq.mp3', // UI Close
  notify: 'https://cdn.freesound.org/previews/235/235911_2391486-lq.mp3', // Chime
  shoot: 'https://cdn.freesound.org/previews/151/151022_2611214-lq.mp3', // Laser/Shoot
  explode: 'https://cdn.freesound.org/previews/514/514154_10911468-lq.mp3', // Explosion
  gameover: 'https://cdn.freesound.org/previews/159/159408_2890333-lq.mp3' // Failure
};

export const useAudio = () => {
  // Preload sounds to reduce latency
  const audioCache = useRef<Record<string, HTMLAudioElement>>({});

  const playSound = useCallback((type: keyof typeof SOUNDS) => {
    try {
      if (!audioCache.current[type]) {
        audioCache.current[type] = new Audio(SOUNDS[type]);
      }
      
      const audio = audioCache.current[type];
      audio.volume = 0.15;
      
      // Reset if already playing
      audio.currentTime = 0;
      
      const playPromise = audio.play();
      
      if (playPromise !== undefined) {
        playPromise.catch(error => {
          // Interaction required usually
          console.warn(`Audio play for ${type} was interrupted or blocked:`, error);
        });
      }
    } catch (e) {
      console.error("Audio engine error:", e);
    }
  }, []);

  return { playSound };
};
