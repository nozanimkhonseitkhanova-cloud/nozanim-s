'use client';

import { useEffect, useRef, type CSSProperties } from 'react';

// Audio player for microphone recordings.
// Browsers save MediaRecorder audio without a length, so a normal <audio> player
// shows "0:00" and can't seek. Jumping to the far end once makes the browser
// work out the real length, then we jump back to the start.
export default function RecordedAudio({ src, style }: { src: string; style?: CSSProperties }) {
    const ref = useRef<HTMLAudioElement>(null);

    useEffect(() => {
        const audio = ref.current;
        if (!audio) return;
        const fixDuration = () => {
            if (audio.duration !== Infinity && !Number.isNaN(audio.duration)) return;
            const reset = () => {
                audio.removeEventListener('timeupdate', reset);
                audio.currentTime = 0;
            };
            audio.addEventListener('timeupdate', reset);
            audio.currentTime = 1e101;
        };
        audio.addEventListener('loadedmetadata', fixDuration);
        return () => audio.removeEventListener('loadedmetadata', fixDuration);
    }, [src]);

    return <audio ref={ref} controls preload="metadata" src={src} style={{ width: '100%', ...style }} />;
}
