import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Volume2 } from 'lucide-react';

interface QuoteAudioPlayerProps {
  src: string;
  locale: 'ar' | 'en';
}

const BARS = [0.38, 0.72, 0.52, 0.94, 0.64, 0.85, 0.45, 0.78, 0.58, 0.9, 0.48, 0.7, 0.42, 0.66];

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const s = Math.floor(sec);
  return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
}

export function QuoteAudioPlayer({ src, locale }: QuoteAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [current, setCurrent] = useState(0);
  const [duration, setDuration] = useState(15);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    const onLoaded = () => {
      if (Number.isFinite(audio.duration) && audio.duration > 0) setDuration(audio.duration);
    };
    const onTime = () => setCurrent(audio.currentTime);
    const onPlay = () => setPlaying(true);
    const onPause = () => setPlaying(false);
    const onEnded = () => {
      setPlaying(false);
      setCurrent(0);
    };

    audio.addEventListener('loadedmetadata', onLoaded);
    audio.addEventListener('timeupdate', onTime);
    audio.addEventListener('play', onPlay);
    audio.addEventListener('pause', onPause);
    audio.addEventListener('ended', onEnded);
    return () => {
      audio.removeEventListener('loadedmetadata', onLoaded);
      audio.removeEventListener('timeupdate', onTime);
      audio.removeEventListener('play', onPlay);
      audio.removeEventListener('pause', onPause);
      audio.removeEventListener('ended', onEnded);
    };
  }, []);

  const toggle = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (playing) {
      audio.pause();
    } else {
      void audio.play();
    }
  };

  const progress = duration > 0 ? Math.min(1, Math.max(0, current / duration)) : 0;

  return (
    <div className={`quote-audio${playing ? ' is-playing' : ''}`}>
      <audio ref={audioRef} src={src} preload="none" />
      <button
        type="button"
        className="quote-audio__btn"
        onClick={toggle}
        aria-label={
          locale === 'ar'
            ? playing
              ? 'إيقاف المقطع الصوتي من لقاء مصر المستقبل'
              : 'استماع للمقطع الصوتي الأصلي من لقاء مصر المستقبل'
            : playing
              ? 'Pause voice clip from Masr El-Mostaqbal interview'
              : 'Play original voice clip from Masr El-Mostaqbal interview'
        }
      >
        {playing ? (
          <Pause size={13} strokeWidth={2.2} aria-hidden="true" />
        ) : (
          <Play size={13} strokeWidth={2.2} aria-hidden="true" style={{ marginInlineStart: 1 }} />
        )}
        <span>{locale === 'ar' ? (playing ? 'إيقاف' : 'اسمع بصوتي') : playing ? 'Pause' : 'Hear clip'}</span>
      </button>

      <div
        className="quote-audio__wave"
        role="progressbar"
        aria-valuemin={0}
        aria-valuemax={Math.round(duration)}
        aria-valuenow={Math.round(current)}
        aria-label={locale === 'ar' ? 'تقدّم المقطع الصوتي' : 'Audio clip progress'}
        onClick={(e) => {
          const audio = audioRef.current;
          if (!audio || duration <= 0) return;
          const rect = e.currentTarget.getBoundingClientRect();
          const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
          audio.currentTime = ratio * duration;
          setCurrent(audio.currentTime);
        }}
      >
        {BARS.map((h, i) => {
          const pct = (i + 1) / BARS.length;
          const active = pct <= progress || (playing && progress === 0 && i === 0);
          return (
            <span
              key={i}
              className={`quote-audio__bar${active ? ' is-active' : ''}`}
              style={{
                height: `${Math.round(h * 100)}%`,
                animationDelay: `${(i * 75) % 450}ms`,
              }}
            />
          );
        })}
      </div>

      <span className="quote-audio__meta ltr">
        <Volume2 size={12} strokeWidth={1.8} aria-hidden="true" />
        <span>
          {playing || current > 0 ? formatTime(current) : formatTime(duration)}
        </span>
      </span>
    </div>
  );
}
