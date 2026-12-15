import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface PrismHoloPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const PrismHoloPreviewCard: React.FC<PrismHoloPreviewCardProps> = ({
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
          ? 'border-[#38E8FF] bg-[#101338] shadow-[0_14px_30px_rgba(56,232,255,0.24)] ring-2 ring-[#38E8FF]'
          : 'border-[#38E8FF]/30 bg-[#0A0C24] hover:border-[#E879F9]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#050616]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} engagement invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[17%] top-[38.5%] bottom-[27%] flex flex-col items-center justify-center rounded-lg bg-[radial-gradient(ellipse_at_center,rgba(5,6,22,0.98)_0%,rgba(5,6,22,0.9)_75%,transparent_100%)] text-center">
          <span className="font-ui text-[5.5px] font-bold tracking-[0.2em] text-[#38E8FF] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[11.5px] leading-tight font-bold tracking-[0.12em] text-[#F4F8FF] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[10px] leading-none text-[#E879F9]">
            &amp;
          </span>
          <span className="font-editorial text-[11.5px] leading-tight font-bold tracking-[0.12em] text-[#F4F8FF] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#F4F8FF]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#9BB0DC]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#38E8FF] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
