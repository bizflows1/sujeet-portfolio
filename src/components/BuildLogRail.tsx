import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export interface BuildLogChapter {
  id: string;
  label: string;
}

interface BuildLogRailProps {
  chapters: BuildLogChapter[];
}

/**
 * Signature scroll-progress rail: a vertical "build log" of chapters that
 * fills and lights up as the page is scrolled, in place of a static anchor nav.
 */
export function BuildLogRail({ chapters }: BuildLogRailProps) {
  const fillRef = useRef<HTMLDivElement | null>(null);
  const [activeId, setActiveId] = useState<string>(chapters[0]?.id ?? '');

  useEffect(() => {
    const triggers: ScrollTrigger[] = [];

    chapters.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (!el) return;
      triggers.push(
        ScrollTrigger.create({
          trigger: el,
          start: 'top center',
          end: 'bottom center',
          onToggle: (self) => {
            if (self.isActive) setActiveId(chapter.id);
          },
        })
      );
    });

    const lastChapterId = chapters[chapters.length - 1]?.id;

    triggers.push(
      ScrollTrigger.create({
        trigger: document.body,
        start: 'top top',
        end: 'bottom bottom',
        onUpdate: (self) => {
          fillRef.current?.style.setProperty('transform', `scaleY(${self.progress})`);
          // The last chapter (e.g. a short footer) may never satisfy its own
          // "top center" trigger band, so force it active once the page bottoms out.
          if (self.progress > 0.985 && lastChapterId) {
            setActiveId(lastChapterId);
          }
        },
      })
    );

    return () => {
      triggers.forEach((t) => t.kill());
    };
  }, [chapters]);

  return (
    <nav className="build-log-rail" aria-label="Page progress">
      <div className="build-log-rail__track" style={{ height: `${(chapters.length - 1) * 64}px` }}>
        <div ref={fillRef} className="build-log-rail__fill" style={{ height: '100%' }} />
        {chapters.map((chapter, idx) => (
          <a
            key={chapter.id}
            href={`#${chapter.id}`}
            className="build-log-rail__node-wrap"
            style={{ top: `${(idx / (chapters.length - 1)) * 100}%` }}
            aria-current={activeId === chapter.id ? 'true' : undefined}
          >
            <span className={`build-log-rail__node ${activeId === chapter.id ? 'is-active' : ''}`}>
              <span className="build-log-rail__label">{chapter.label}</span>
            </span>
          </a>
        ))}
      </div>
    </nav>
  );
}
