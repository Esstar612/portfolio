'use client';

import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { BoardFigure } from '@/components/ui/shot';
import { Icon } from '@/components/ui/icons';
import type { DesignBoard } from '@/data/design-boards';

const PHONE_SIZES = '(max-width: 820px) 230px, 270px';
const WIDE_SIZES = '(max-width: 820px) 560px, (max-width: 980px) 90vw, 640px';
const BIG_SIZES = '(max-width: 980px) 90vw, 1200px';

function Chevron({ back }: { back?: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={back ? 'M15 5l-7 7 7 7' : 'M9 5l7 7-7 7'} />
    </svg>
  );
}

function thumbOf(board: DesignBoard) {
  return board.pics.filter((pic) => pic.label.startsWith('Board')).at(-1)?.src ?? board.pics[0].src;
}

export function BoardPicker({ boards }: { boards: readonly DesignBoard[] }) {
  const [selected, setSelected] = useState(0);
  const [big, setBig] = useState(false);
  const strip = useRef<HTMLDivElement>(null);
  const count = boards.length;
  const board = boards[Math.min(selected, count - 1)];
  const hasWide = board.pics.some((pic) => !pic.phone);
  const large = big && hasWide;

  function go(index: number) {
    const next = (index + count) % count;
    setSelected(next);
    const el = strip.current;
    const button = el?.querySelectorAll('button')[next];
    if (el && button) el.scrollLeft = button.offsetLeft - el.offsetLeft - (el.clientWidth - button.offsetWidth) / 2;
  }

  return (
    <section aria-label={`${count} boards`} style={{ marginTop: 14 }}>
      <div className="row" style={{ flexWrap: 'nowrap', gap: 10 }}>
        <button className="icon" type="button" onClick={() => go(selected - 1)} aria-label="Previous board">
          <Chevron back />
        </button>
        <div className="thumbs" ref={strip} style={{ flex: 1, minWidth: 0 }}>
          {boards.map((item, index) => (
            <button key={item.id} type="button" aria-pressed={index === selected} onClick={() => go(index)}>
              <Image src={thumbOf(item)} alt="" width={312} height={156} sizes="156px" />
              <span>{item.name}</span>
            </button>
          ))}
        </div>
        <button className="icon" type="button" onClick={() => go(selected + 1)} aria-label="Next board">
          <Chevron />
        </button>
      </div>

      <div className={large ? 'view big' : 'view'} style={{ marginTop: 14 }}>
        <div className="board pics strip" role="region" tabIndex={0} aria-label={`${board.name}: boards and shipped screens`}>
          {board.pics.map((pic, index) => (
            <BoardFigure
              key={pic.src}
              label={pic.label}
              src={pic.src}
              alt={pic.alt}
              width={pic.width}
              height={pic.height}
              phone={pic.phone}
              big={!pic.phone}
              figureWidth={pic.phone ? 'min(270px, 100%)' : '100%'}
              sizes={pic.phone ? PHONE_SIZES : large ? BIG_SIZES : WIDE_SIZES}
              priority={selected === 0 && index === 0}
            />
          ))}
        </div>
        <div className="stack" style={{ gap: 20 }} aria-live="polite">
          <h2 className="d2">{board.name}</h2>
          <p className="lead">{board.problem}</p>
          <h3 className="d3">{board.head}</h3>
          <p>{board.change}</p>
          <div className="row" style={{ gap: '10px 22px' }}>
            {hasWide && (
              <button className="btn s line only-wide" type="button" aria-pressed={large} onClick={() => setBig(!big)}>
                <Icon name={large ? 'smaller' : 'larger'} size={16} />
                {large ? 'Smaller' : 'Larger'}
              </button>
            )}
            {board.links.map((link) =>
              link.external ? (
                <a key={link.href} href={link.href} className="row" style={{ gap: 7, minHeight: 44 }}>
                  {link.label}
                  <Icon name="external" size={14} />
                </a>
              ) : (
                <Link key={link.href} href={link.href} className="row" style={{ gap: 7, minHeight: 44 }}>
                  {link.label}
                  <Icon name="arrow" size={14} />
                </Link>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
