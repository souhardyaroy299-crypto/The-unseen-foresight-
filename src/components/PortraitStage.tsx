import React, { useState } from 'react';
import { CharacterId, ExpressionKey, PortraitVariant, StageActor } from '../game/types';
import { getExpressionUrl, getFullBodyUrl, EXPRESSION_LABELS } from '../data/assets';
import { CHARACTERS } from '../data/characters';
import { ArchivalEmblem, BrassCorners } from './BrassOrnament';

export function CharacterAvatar({
  characterId,
  expression = 'neutral',
  variant = 'a',
  className = 'h-12 w-12',
}: {
  characterId: CharacterId;
  expression?: ExpressionKey;
  variant?: PortraitVariant;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);
  const url = getExpressionUrl(characterId, expression, variant);
  const profile = CHARACTERS[characterId];

  if (!url || failed) {
    return (
      <div className={`shrink-0 overflow-hidden rounded-sm ${className}`}>
        <ArchivalEmblem characterId={characterId} size="sm" active />
      </div>
    );
  }

  return (
    <div className={`relative shrink-0 overflow-hidden border border-[#c8a96e]/40 bg-[#18120e] ${className}`}>
      <img
        src={url}
        alt={`${profile.name} (${EXPRESSION_LABELS[expression] ?? expression})`}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover object-top"
      />
    </div>
  );
}

function ActorCard({
  actor,
  defaultVariant = 'a',
  compact = false,
}: {
  actor: StageActor;
  defaultVariant?: PortraitVariant;
  compact?: boolean;
}) {
  const [failed, setFailed] = useState(false);
  const profile = CHARACTERS[actor.characterId];
  const variant = actor.variant ?? defaultVariant;
  const fullUrl = getFullBodyUrl(actor.characterId, variant);
  const exprUrl = getExpressionUrl(actor.characterId, actor.expression, variant);
  const isActive = actor.emphasis !== 'quiet' && actor.emphasis !== 'receding';

  const alignClass =
    actor.position === 'left'
      ? 'justify-self-start'
      : actor.position === 'right'
      ? 'justify-self-end'
      : 'justify-self-center';

  return (
    <div
      className={`animate-portrait-enter flex flex-col items-center transition-all duration-400 ${alignClass} ${
        isActive ? 'opacity-100 scale-100 z-10' : 'opacity-65 scale-[0.95] z-0'
      }`}
    >
      {exprUrl && !failed ? (
        <div
          className={`relative overflow-hidden border bg-[#16110d] transition-all duration-300 ${
            isActive
              ? 'border-[#c8a96e]/65 shadow-[0_18px_46px_rgba(0,0,0,0.65)]'
              : 'border-[#c8a96e]/22'
          } ${
            compact
              ? 'h-36 w-32 sm:h-48 sm:w-44'
              : 'h-44 w-36 sm:h-60 sm:w-52 md:h-68 md:w-56'
          }`}
        >
          <img
            src={exprUrl}
            alt={`${profile.name} — ${EXPRESSION_LABELS[actor.expression] ?? actor.expression}`}
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="h-full w-full object-cover object-top"
          />
          <BrassCorners className={isActive ? 'opacity-90' : 'opacity-30'} />
          {/* Subtle full-body silhouette inset strictly on larger screens for Sweik/Silvy/Avi/Adi depth */}
          {fullUrl && !compact && (
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#110d0a]/90 via-[#110d0a]/30 to-transparent" />
          )}
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between px-2.5 py-1.5 text-[11px] tracking-wide">
            <span className="font-display text-sm font-medium text-[#f2e8d5]">
              {profile.name}
            </span>
            <span className="text-[10px] text-[#cabba2]/90">
              {EXPRESSION_LABELS[actor.expression] ?? ''}
            </span>
          </div>
        </div>
      ) : (
        <div className="relative">
          <ArchivalEmblem
            characterId={actor.characterId}
            size={compact ? 'md' : 'lg'}
            active={isActive}
          />
          <div className="mt-2 text-center">
            <span className="font-display text-sm font-medium text-[#f2e8d5]">
              {profile.name}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

export function PortraitStage({
  actors,
  defaultVariant = 'a',
}: {
  actors: StageActor[];
  defaultVariant?: PortraitVariant;
}) {
  if (!actors.length) return null;

  const compact = actors.length >= 3;

  return (
    <div
      className={`mx-auto flex w-full max-w-4xl items-end justify-center gap-4 px-4 sm:gap-8 md:gap-12 ${
        compact ? 'flex-wrap sm:flex-nowrap' : ''
      }`}
    >
      {actors.map((actor, idx) => (
        <ActorCard
          key={`${actor.characterId}-${actor.position}-${idx}`}
          actor={actor}
          defaultVariant={defaultVariant}
          compact={compact}
        />
      ))}
    </div>
  );
}
