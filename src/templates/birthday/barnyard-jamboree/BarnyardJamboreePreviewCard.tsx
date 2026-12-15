import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface BarnyardJamboreePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const BarnyardJamboreePreviewCard: React.FC<BarnyardJamboreePreviewCardProps> = ({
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
          ? 'border-[#C4382B] bg-[#FFF4DC] shadow-[0_14px_30px_rgba(196,56,43,0.2)] ring-2 ring-[#D99B29]'
          : 'border-[#E3CCA0] bg-[#FFFDF8] hover:border-[#C4382B]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#2B1A0D]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} kids birthday invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[17%] top-[32%] bottom-[34%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[6.5px] font-bold tracking-[0.2em] text-[#4D8B3A] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[14px] leading-tight font-bold tracking-[0.12em] text-[#3D2314] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui text-[7.5px] font-bold tracking-[0.2em] text-[#C4382B] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#3D2314]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#7A5936]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#C4382B] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
