import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface CandyKingdomPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const CandyKingdomPreviewCard: React.FC<CandyKingdomPreviewCardProps> = ({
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
          ? 'border-[#D64C7D] bg-[#FCEBF0] shadow-[0_14px_30px_rgba(214,76,125,0.22)] ring-2 ring-[#E579A0]'
          : 'border-[#EFC5D3] bg-[#FFF8F6] hover:border-[#D64C7D]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#3B1B15]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} kids birthday invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[20%] top-[29.5%] bottom-[29.5%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[6.5px] font-bold tracking-[0.2em] text-[#D64C7D] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[13.5px] leading-tight font-bold tracking-[0.12em] text-[#4B241A] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui text-[7.5px] font-bold tracking-[0.2em] text-[#D64C7D] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#4B241A]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#8A594D]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#D64C7D] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
