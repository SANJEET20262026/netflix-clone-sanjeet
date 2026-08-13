import { useEffect, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../api';
import { useSession } from '../state/session';
import type { Title } from '../types';

export function Watch() {
  const { id = '' } = useParams();
  const navigate = useNavigate();
  const { profile } = useSession();
  const videoRef = useRef<HTMLVideoElement>(null);
  const [title, setTitle] = useState<Title | null>(null);

  useEffect(() => {
    api.title(id).then((data) => setTitle(data.title));
  }, [id]);

  useEffect(() => {
    if (!title || !profile) return;
    let last = 0;
    const interval = setInterval(() => {
      const video = videoRef.current;
      if (!video || !video.duration || video.currentTime === last) return;
      last = video.currentTime;
      void api.saveProgress(profile.id, title.id, video.currentTime, video.duration).catch(() => undefined);
    }, 5000);
    return () => clearInterval(interval);
  }, [title, profile]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') navigate(-1);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [navigate]);

  return (
    <div className="player">
      <button type="button" className="player-back" onClick={() => navigate(-1)}>
        ← Back
      </button>
      {title && <div className="player-title">{title.name}</div>}
      {title && (
        // eslint-disable-next-line jsx-a11y/media-has-caption
        <video ref={videoRef} src={title.videoUrl} controls autoPlay poster={title.backdropUrl} />
      )}
    </div>
  );
}
