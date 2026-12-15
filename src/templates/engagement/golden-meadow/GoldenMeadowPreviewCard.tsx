import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface GoldenMeadowPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const GoldenMeadowPreviewCard: React.FC<GoldenMeadowPreviewCardProps> = ({
  template,
  content,
  selected,
  onSelect,
}) => {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={`group relative flex w-full cursor-pointer flex-col overflow-hidden rounded-2xl border text-left transition-all duration-300 ${
        selected
          ? 'border-[#B96448] bg-[#FAF0E4] shadow-[0_14px_30px_rgba(185,100,72,0.2)] ring-2 ring-[#C9994A]'
          : 'border-[#DEC8AE] bg-[#FCF7EE] hover:border-[#B96448]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#2D1D14]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} engagement invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[17%] top-[33.5%] bottom-[23.5%] flex flex-col items-center justify-center rounded-xl bg-[radial-gradient(ellipse_at_center,rgba(251,243,228,0.88)_0%,rgba(251,243,228,0.68)_65%,transparent_95%)] text-center">
          <span className="font-ui text-[6px] font-bold tracking-[0.22em] text-[#B96448] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[12px] leading-tight font-bold tracking-[0.12em] text-[#3E271E] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[11px] leading-none text-[#B96448]">
            &amp;
          </span>
          <span className="font-editorial text-[12px] leading-tight font-bold tracking-[0.12em] text-[#3E271E] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#3E271E]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#7B5949]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#B96448] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
