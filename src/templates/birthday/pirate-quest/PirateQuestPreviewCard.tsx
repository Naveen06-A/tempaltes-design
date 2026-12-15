import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface PirateQuestPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const PirateQuestPreviewCard: React.FC<PirateQuestPreviewCardProps> = ({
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
          ? 'border-[#1B5E73] bg-[#F4EAD2] shadow-[0_14px_30px_rgba(27,94,115,0.22)] ring-2 ring-[#C8922A]'
          : 'border-[#D9C49B] bg-[#FBF4E4] hover:border-[#1B5E73]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#1D150D]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} kids birthday invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[19%] top-[31.5%] bottom-[32.5%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[6.5px] font-bold tracking-[0.2em] text-[#8F2920] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[14px] leading-tight font-bold tracking-[0.12em] text-[#2D1D11] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui text-[7.5px] font-bold tracking-[0.2em] text-[#1B5E73] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#2D1D11]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#7A5E45]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#1B5E73] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
