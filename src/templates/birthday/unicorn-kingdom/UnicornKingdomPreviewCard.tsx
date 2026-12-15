import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface UnicornKingdomPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const UnicornKingdomPreviewCard: React.FC<UnicornKingdomPreviewCardProps> = ({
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
          ? 'border-[#9D4BBF] bg-[#FAF2FF] shadow-[0_14px_30px_rgba(157,75,191,0.22)] ring-2 ring-[#D8A84B]'
          : 'border-[#E2CEF5] bg-[#FDF9FF] hover:border-[#9D4BBF]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#2E1A42]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} kids birthday invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[15%] top-[26%] bottom-[34%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[6.5px] font-bold tracking-[0.2em] text-[#C48C2E] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[14px] leading-tight font-bold tracking-[0.12em] text-[#452463] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui text-[7.5px] font-bold tracking-[0.2em] text-[#C85EA8] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#3F2357]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#7D5E96]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#9D4BBF] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
