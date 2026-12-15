import { useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX, ExternalLink } from 'lucide-react';
import { WEDDING_DETAILS } from '../data/weddingDetails';

interface YTPlayerInstance {
  playVideo: () => void;
  pauseVideo: () => void;
  unMute: () => void;
  setVolume: (vol: number) => void;
  destroy: () => void;
}

interface YTPlayerEvent {
  data: number;
}

interface YTGlobal {
  Player: new (
    element: HTMLElement | string,
    options: {
      videoId: string;
      playerVars?: Record<string, string | number>;
      events?: {
        onReady?: () => void;
        onStateChange?: (event: YTPlayerEvent) => void;
        onError?: () => void;
      };
    },
  ) => YTPlayerInstance;
  PlayerState?: {
    PLAYING: number;
    PAUSED: number;
    ENDED: number;
  };
}

declare global {
  interface Window {
    YT?: YTGlobal;
    onYouTubeIframeAPIReady?: () => void;
  }
}

interface MusicPlayerProps {
  openTrigger: number;
}

export function MusicPlayer({ openTrigger }: MusicPlayerProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const playerRef = useRef<YTPlayerInstance | null>(null);
  const hasAttemptedGestureRef = useRef(false);

  const [isReady, setIsReady] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    let mounted = true;

    const initPlayer = () => {
      if (!mounted || !containerRef.current || !window.YT?.Player) return;
      if (playerRef.current) return;

      playerRef.current = new window.YT.Player(containerRef.current, {
        videoId: WEDDING_DETAILS.music.youtubeId,
        playerVars: {
          autoplay: 1,
          controls: 0,
          disablekb: 1,
          fs: 0,
          loop: 1,
          playlist: WEDDING_DETAILS.music.youtubeId,
          modestbranding: 1,
          rel: 0,
          playsinline: 1,
        },
        events: {
          onReady: () => {
            if (!mounted) return;
            setIsReady(true);
            if (playerRef.current) {
              try {
                playerRef.current.unMute();
                playerRef.current.setVolume(80);
                playerRef.current.playVideo();
              } catch {
                // Browser autoplay policy may require a user gesture first
              }
            }
          },
          onStateChange: (event: YTPlayerEvent) => {
            if (!mounted) return;
            const playingCode = window.YT?.PlayerState?.PLAYING ?? 1;
            const endedCode = window.YT?.PlayerState?.ENDED ?? 0;
            if (event.data === playingCode) {
              setIsPlaying(true);
            } else if (event.data === endedCode && playerRef.current) {
              playerRef.current.playVideo();
            } else {
              setIsPlaying(false);
            }
          },
          onError: () => {
            if (!mounted) return;
            setHasError(true);
            setIsPlaying(false);
          },
        },
      });
    };

    if (window.YT?.Player) {
      initPlayer();
    } else {
      const prevCallback = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (prevCallback) prevCallback();
        initPlayer();
      };

      const existingScript = document.querySelector(
        'script[src="https://www.youtube.com/iframe_api"]',
      );
      if (!existingScript) {
        const script = document.createElement('script');
        script.src = 'https://www.youtube.com/iframe_api';
        script.async = true;
        script.onerror = () => {
          if (mounted) setHasError(true);
        };
        document.body.appendChild(script);
      }
    }

    return () => {
      mounted = false;
      if (playerRef.current) {
        try {
          playerRef.current.destroy();
        } catch {
          // Ignore destroy error
        }
        playerRef.current = null;
      }
    };
  }, []);

  // Ensure playback starts on first user gesture if browser blocked initial autoplay
  useEffect(() => {
    const handleFirstGesture = () => {
      if (hasAttemptedGestureRef.current || isPlaying) return;
      if (!playerRef.current || !isReady) return;
      hasAttemptedGestureRef.current = true;
      try {
        playerRef.current.unMute();
        playerRef.current.setVolume(80);
        playerRef.current.playVideo();
      } catch {
        // Ignore playback error
      }
    };

    window.addEventListener('pointerdown', handleFirstGesture, { passive: true });
    window.addEventListener('keydown', handleFirstGesture, { passive: true });

    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
      window.removeEventListener('keydown', handleFirstGesture);
    };
  }, [isPlaying, isReady]);

  // Trigger play when user clicks "Buka Undangan"
  useEffect(() => {
    if (openTrigger === 0 || !playerRef.current || !isReady) return;
    try {
      playerRef.current.unMute();
      playerRef.current.setVolume(80);
      playerRef.current.playVideo();
    } catch {
      // Ignore playback error
    }
  }, [openTrigger, isReady]);

  const handleToggle = () => {
    if (hasError || !playerRef.current || !isReady) return;
    try {
      if (isPlaying) {
        playerRef.current.pauseVideo();
      } else {
        playerRef.current.unMute();
        playerRef.current.setVolume(80);
        playerRef.current.playVideo();
      }
    } catch {
      setHasError(true);
    }
  };

  return (
    <>
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-[9999px] bottom-0 -z-10 h-[200px] w-[200px] overflow-hidden opacity-0"
      >
        <div ref={containerRef} />
      </div>

      <div className="fixed right-4 bottom-4 z-40 flex items-center gap-2">
        {hasError ? (
          <a
            href={WEDDING_DETAILS.music.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-md border border-[#D4CBBF] bg-[#FAF8F4]/95 px-3.5 text-xs font-medium text-[#1D1B18] shadow-sm backdrop-blur-sm hover:bg-[#ECE5D9] whitespace-nowrap"
          >
            <ExternalLink className="h-3.5 w-3.5 text-[#8B5E34]" aria-hidden="true" />
            <span>Putar Musik di YouTube</span>
          </a>
        ) : (
          <button
            type="button"
            onClick={handleToggle}
            aria-label={isPlaying ? 'Jeda musik latar' : 'Putar musik latar'}
            aria-pressed={isPlaying}
            className="inline-flex h-11 items-center gap-2 rounded-md border border-[#D4CBBF] bg-[#FAF8F4]/95 px-4 text-xs font-medium text-[#1D1B18] shadow-sm backdrop-blur-sm hover:bg-[#ECE5D9] transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8B5E34]"
          >
            {isPlaying ? (
              <>
                <Volume2 className="h-4 w-4 text-[#8B5E34]" aria-hidden="true" />
                <span>Jeda Musik</span>
              </>
            ) : (
              <>
                <VolumeX className="h-4 w-4 text-[#6B655C]" aria-hidden="true" />
                <span>Putar Musik</span>
              </>
            )}
          </button>
        )}
      </div>
    </>
  );
}
