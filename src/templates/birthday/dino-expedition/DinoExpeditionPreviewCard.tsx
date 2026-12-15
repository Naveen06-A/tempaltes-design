import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
} from '../../../types/invitation';

interface DinoExpeditionPreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

export const DinoExpeditionPreviewCard: React.FC<DinoExpeditionPreviewCardProps> = ({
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
          ? 'border-[#3B6E38] bg-[#F7EEDB] shadow-[0_14px_30px_rgba(59,110,56,0.22)] ring-2 ring-[#C45B24]'
          : 'border-[#DFCBA4] bg-[#FBF5E8] hover:border-[#3B6E38]/70'
      }`}
    >
      <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#23180D]">
        <img
          src={template.finalBloomFrameUrl}
          alt={`${template.name} kids birthday invitation preview`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-x-[17%] top-[28%] bottom-[32%] flex flex-col items-center justify-center text-center">
          <span className="font-ui text-[6.5px] font-bold tracking-[0.2em] text-[#3B6E38] uppercase">
            {content.monogram}
          </span>
          <span className="font-editorial text-[14px] leading-tight font-bold tracking-[0.12em] text-[#352212] uppercase">
            {content.partnerOne}
          </span>
          <span className="font-ui text-[7.5px] font-bold tracking-[0.2em] text-[#C45B24] uppercase">
            {content.partnerTwo}
          </span>
        </div>
      </div>

      <div className="flex items-center justify-between gap-2 px-3 py-2.5">
        <div className="min-w-0">
          <p className="font-editorial truncate text-sm font-semibold text-[#352212]">
            {template.name}
          </p>
          <p className="truncate text-[11px] text-[#7A5D3B]">
            {template.subtitle}
          </p>
        </div>
        {selected && (
          <span className="shrink-0 text-[10px] font-bold tracking-[0.12em] text-[#3B6E38] uppercase">
            Active
          </span>
        )}
      </div>
    </button>
  );
};
