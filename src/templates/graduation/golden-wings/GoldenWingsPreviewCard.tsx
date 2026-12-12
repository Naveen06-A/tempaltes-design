import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface GoldenWingsPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const GoldenWingsPreviewCard: React.FC<GoldenWingsPreviewCardProps> = ({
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
          ? 'border-[#C89632] bg-[#F7FAFD] shadow-[0_14px_30px_rgba(24,58,99,0.22)] ring-2 ring-[#C89632]/50'
          : 'border-[#BFD6E6] bg-white hover:border-[#C89632]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#DAE8F2]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} graduation invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[15%] top-[31%] bottom-[31%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[7px] font-bold tracking-[0.2em] text-[#B58222] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial mt-1 text-[11px] leading-tight font-bold tracking-[0.06em] text-[#12263F] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui mt-0.5 line-clamp-1 text-[7px] font-semibold tracking-[0.08em] text-[#304C6D] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#12263F]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#5C7794]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.1em] text-[#B58222] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
