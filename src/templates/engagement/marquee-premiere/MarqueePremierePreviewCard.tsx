import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface MarqueePremierePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const MarqueePremierePreviewCard: React.FC<MarqueePremierePreviewCardProps> = ({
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
          ? 'border-[#F5C156] bg-[#241C16] shadow-[0_14px_30px_rgba(245,193,86,0.22)] ring-2 ring-[#F5C156]'
          : 'border-[#3E3024] bg-[#18120E] hover:border-[#F5C156]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#0E0B09]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} engagement invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[20%] top-[32.5%] bottom-[26%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[6px] font-bold tracking-[0.24em] text-[#F5C156] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[12px] leading-tight font-bold tracking-[0.14em] text-[#FFF7E6] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[11px] leading-none text-[#F5C156]">
            &amp;
          </span>
          <span className="font-editorial text-[12px] leading-tight font-bold tracking-[0.14em] text-[#FFF7E6] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#FFF7E6]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#C9B699]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#F5C156] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
