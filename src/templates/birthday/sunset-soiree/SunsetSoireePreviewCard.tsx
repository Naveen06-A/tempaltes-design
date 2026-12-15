import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface SunsetSoireePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const SunsetSoireePreviewCard: React.FC<SunsetSoireePreviewCardProps> = ({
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
          ? 'border-[#6B1C43] bg-[#FBF0EB] shadow-[0_14px_30px_rgba(107,28,67,0.2)] ring-2 ring-[#D5A755]'
          : 'border-[#E2C8B6] bg-[#FFFBF5] hover:border-[#6B1C43]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#220B1A]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} adult birthday invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[18%] top-[24.5%] bottom-[21.5%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[6.5px] font-bold tracking-[0.22em] text-[#B86832] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[14px] leading-tight font-bold tracking-[0.12em] text-[#3C1630] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui text-[7.5px] font-bold tracking-[0.22em] text-[#C44536] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#3C1630]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#7D5368]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#6B1C43] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
