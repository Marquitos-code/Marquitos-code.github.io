import { useEffect, useRef, useState, type MouseEvent } from 'react';
import { ui } from '../data/ui';
import { useT } from '../i18n';
import type { Project } from '../types';
import { ArrowLeft, ArrowRight, Close } from './Icons';

interface Props {
  project: Project;
  start: number;
  onClose: () => void;
}

export function Gallery({ project, start, onClose }: Props) {
  const t = useT();
  const dialog = useRef<HTMLDialogElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(start);
  const { shots } = project;

  useEffect(() => {
    const element = dialog.current!;
    if (!element.open) element.showModal();
    track.current!.scrollLeft = start * track.current!.clientWidth;
    document.documentElement.classList.add('no-scroll');
    return () => document.documentElement.classList.remove('no-scroll');
  }, [start]);

  const go = (to: number) => {
    const next = Math.min(Math.max(to, 0), shots.length - 1);
    track.current!.scrollTo({ left: next * track.current!.clientWidth, behavior: 'smooth' });
  };

  const onBackdrop = (event: MouseEvent) => {
    if (!(event.target as HTMLElement).closest('img, button, p')) dialog.current!.close();
  };

  return (
    <dialog
      ref={dialog}
      className="gallery"
      aria-label={t(project.title)}
      onClose={onClose}
      onClick={onBackdrop}
      onKeyDown={(event) => {
        if (event.key === 'ArrowRight') go(index + 1);
        if (event.key === 'ArrowLeft') go(index - 1);
      }}
    >
      <div
        ref={track}
        className="gallery-track"
        onScroll={(event) => setIndex(Math.round(event.currentTarget.scrollLeft / event.currentTarget.clientWidth))}
      >
        {shots.map((shot, i) => (
          <figure key={shot.lg} aria-hidden={i !== index}>
            <img
              src={shot.lg}
              width={shot.width}
              height={shot.height}
              alt={t(shot.alt)}
              loading={Math.abs(i - start) > 1 ? 'lazy' : 'eager'}
            />
          </figure>
        ))}
      </div>
      <div className="gallery-bar">
        <p aria-live="polite">
          {t(shots[index].alt)}
          <span>
            {index + 1} {t(ui.gallery.of)} {shots.length}
          </span>
        </p>
        <button type="button" onClick={() => go(index - 1)} disabled={index === 0} aria-label={t(ui.gallery.previous)}>
          <ArrowLeft />
        </button>
        <button type="button" onClick={() => go(index + 1)} disabled={index === shots.length - 1} aria-label={t(ui.gallery.next)}>
          <ArrowRight />
        </button>
        <button type="button" onClick={() => dialog.current!.close()} aria-label={t(ui.gallery.close)}>
          <Close />
        </button>
      </div>
    </dialog>
  );
}
