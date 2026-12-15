import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface ForeverExpressPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const ForeverExpressPreviewCard: React.FC<ForeverExpressPreviewCardProps> = ({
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
          ? 'border-[#6B1C28] bg-[#F6ECDA] shadow-[0_14px_30px_rgba(107,28,40,0.2)] ring-2 ring-[#C6953E]'
          : 'border-[#D8C3A0] bg-[#FAF3E3] hover:border-[#6B1C28]/65'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#240A0E]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} engagement invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[19%] top-[28.5%] bottom-[30.5%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[5.5px] font-bold tracking-[0.2em] text-[#6B1C28] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[11.5px] leading-tight font-bold tracking-[0.12em] text-[#2D1614] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[10px] leading-none text-[#6B1C28]">
            &amp;
          </span>
          <span className="font-editorial text-[11.5px] leading-tight font-bold tracking-[0.12em] text-[#2D1614] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#2D1614]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#6E4D45]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#6B1C28] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
