import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface VelvetUnveilPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const VelvetUnveilPreviewCard: React.FC<VelvetUnveilPreviewCardProps> = ({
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
          ? 'border-[#143154] bg-[#F5EDE0] shadow-[0_14px_30px_rgba(20,49,84,0.2)] ring-2 ring-[#C89B48]'
          : 'border-[#D8C7A8] bg-[#FAF4E8] hover:border-[#143154]/65'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#0A1A2E]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} engagement invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[21%] top-[36.5%] bottom-[26.5%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[5.5px] font-bold tracking-[0.2em] text-[#9E7328] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[11px] leading-tight font-bold tracking-[0.12em] text-[#143154] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-script text-[10px] leading-none text-[#B68635]">
            &amp;
          </span>
          <span className="font-editorial text-[11px] leading-tight font-bold tracking-[0.12em] text-[#143154] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#143154]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#546780]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#143154] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
