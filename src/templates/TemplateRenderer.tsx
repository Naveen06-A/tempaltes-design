import React from 'react';
import type {
  InvitationContent,
  InvitationTemplateDefinition,
  OpeningPhase,
  RsvpSubmission,
  SupportedLanguage,
} from '../types/invitation';
import {
  AQUA_BLOOM_TEMPLATE_ID,
  ARCANA_OF_TWO_TEMPLATE_ID,
  AZURE_HORIZON_TEMPLATE_ID,
  BARNYARD_JAMBOREE_TEMPLATE_ID,
  BLUEPRINT_HORIZON_TEMPLATE_ID,
  CANDY_KINGDOM_TEMPLATE_ID,
  CHATEAU_GATES_TEMPLATE_ID,
  COPPER_TOQUE_TEMPLATE_ID,
  COSMIC_ORBIT_TEMPLATE_ID,
  CRIMSON_SEAL_TEMPLATE_ID,
  DINO_EXPEDITION_TEMPLATE_ID,
  DOVE_DISPATCH_TEMPLATE_ID,
  ELIXIR_CREST_TEMPLATE_ID,
  EMERALD_IRIS_TEMPLATE_ID,
  FOREVER_EXPRESS_TEMPLATE_ID,
  GILDED_KEEPSAKE_TEMPLATE_ID,
  GOLDEN_MEADOW_TEMPLATE_ID,
  GOLDEN_TASSEL_TEMPLATE_ID,
  GOLDEN_WINGS_TEMPLATE_ID,
  GRAND_OVERTURE_TEMPLATE_ID,
  HARMONIA_SONATA_TEMPLATE_ID,
  JUNGLE_SAFARI_TEMPLATE_ID,
  LANTERN_LOTUS_TEMPLATE_ID,
  LILAC_LUMIERE_TEMPLATE_ID,
  LUMIERE_CINEMA_TEMPLATE_ID,
  MARQUEE_PREMIERE_TEMPLATE_ID,
  PETAL_ATELIER_TEMPLATE_ID,
  PIRATE_QUEST_TEMPLATE_ID,
  PRISM_HOLO_TEMPLATE_ID,
  RETRO_MIXTAPE_TEMPLATE_ID,
  RIAD_ZELLIGE_TEMPLATE_ID,
  SAHARA_SOLSTICE_TEMPLATE_ID,
  STAINED_HEART_TEMPLATE_ID,
  SUGAR_ATELIER_TEMPLATE_ID,
  SUNSET_SOIREE_TEMPLATE_ID,
  UNICORN_KINGDOM_TEMPLATE_ID,
  VELVET_SOLITAIRE_TEMPLATE_ID,
  VELVET_UNVEIL_TEMPLATE_ID,
  VOYAGE_OF_US_TEMPLATE_ID,
  WHITE_COAT_TEMPLATE_ID,
} from './registry';
import { PetalAtelierOrigamiBloom } from './wedding/petal-atelier/PetalAtelierOrigamiBloom';
import { GildedKeepsakeFolio } from './wedding/gilded-keepsake/GildedKeepsakeFolio';
import { EmeraldIrisAperture } from './wedding/emerald-iris/EmeraldIrisAperture';
import { LilacLumiereCamera } from './wedding/lilac-lumiere/LilacLumiereCamera';
import { DoveDispatchFlight } from './wedding/dove-dispatch/DoveDispatchFlight';
import { VelvetSolitaireReveal } from './wedding/velvet-solitaire/VelvetSolitaireReveal';
import { AquaBloomReveal } from './wedding/aqua-bloom/AquaBloomReveal';
import { ChateauGatesReveal } from './wedding/chateau-gates/ChateauGatesReveal';
import { HarmoniaSonataReveal } from './wedding/harmonia-sonata/HarmoniaSonataReveal';
import { AzureHorizonReveal } from './wedding/azure-horizon/AzureHorizonReveal';
import { ArcanaOfTwoReveal } from './wedding/arcana-of-two/ArcanaOfTwoReveal';
import { LumiereCinemaReveal } from './wedding/lumiere-cinema/LumiereCinemaReveal';
import { LanternLotusReveal } from './wedding/lantern-lotus/LanternLotusReveal';
import { SaharaSolsticeReveal } from './wedding/sahara-solstice/SaharaSolsticeReveal';
import { RiadZelligeReveal } from './wedding/riad-zellige/RiadZelligeReveal';
import { GrandOvertureReveal } from './wedding/grand-overture/GrandOvertureReveal';
import { SugarAtelierReveal } from './birthday/sugar-atelier/SugarAtelierReveal';
import { RetroMixtapeReveal } from './birthday/retro-mixtape/RetroMixtapeReveal';
import { CosmicOrbitReveal } from './birthday/cosmic-orbit/CosmicOrbitReveal';
import { JungleSafariReveal } from './birthday/jungle-safari/JungleSafariReveal';
import { DinoExpeditionReveal } from './birthday/dino-expedition/DinoExpeditionReveal';
import { UnicornKingdomReveal } from './birthday/unicorn-kingdom/UnicornKingdomReveal';
import { CandyKingdomReveal } from './birthday/candy-kingdom/CandyKingdomReveal';
import { PirateQuestReveal } from './birthday/pirate-quest/PirateQuestReveal';
import { BarnyardJamboreeReveal } from './birthday/barnyard-jamboree/BarnyardJamboreeReveal';
import { SunsetSoireeReveal } from './birthday/sunset-soiree/SunsetSoireeReveal';
import { GoldenMeadowReveal } from './engagement/golden-meadow/GoldenMeadowReveal';
import { MarqueePremiereReveal } from './engagement/marquee-premiere/MarqueePremiereReveal';
import { PrismHoloReveal } from './engagement/prism-holo/PrismHoloReveal';
import { VelvetUnveilReveal } from './engagement/velvet-unveil/VelvetUnveilReveal';
import { ForeverExpressReveal } from './engagement/forever-express/ForeverExpressReveal';
import { VoyageOfUsReveal } from './anniversary/voyage-of-us/VoyageOfUsReveal';
import { StainedHeartReveal } from './anniversary/stained-heart/StainedHeartReveal';
import { GoldenTasselReveal } from './graduation/golden-tassel/GoldenTasselReveal';
import { CrimsonSealReveal } from './graduation/crimson-seal/CrimsonSealReveal';
import { WhiteCoatReveal } from './graduation/white-coat/WhiteCoatReveal';
import { BlueprintHorizonReveal } from './graduation/blueprint-horizon/BlueprintHorizonReveal';
import { ElixirCrestReveal } from './graduation/elixir-crest/ElixirCrestReveal';
import { CopperToqueReveal } from './graduation/copper-toque/CopperToqueReveal';
import { GoldenWingsReveal } from './graduation/golden-wings/GoldenWingsReveal';

import { PetalAtelierPreviewCard } from './wedding/petal-atelier/PetalAtelierPreviewCard';
import { GildedKeepsakePreviewCard } from './wedding/gilded-keepsake/GildedKeepsakePreviewCard';
import { EmeraldIrisPreviewCard } from './wedding/emerald-iris/EmeraldIrisPreviewCard';
import { LilacLumierePreviewCard } from './wedding/lilac-lumiere/LilacLumierePreviewCard';
import { DoveDispatchPreviewCard } from './wedding/dove-dispatch/DoveDispatchPreviewCard';
import { VelvetSolitairePreviewCard } from './wedding/velvet-solitaire/VelvetSolitairePreviewCard';
import { AquaBloomPreviewCard } from './wedding/aqua-bloom/AquaBloomPreviewCard';
import { ChateauGatesPreviewCard } from './wedding/chateau-gates/ChateauGatesPreviewCard';
import { HarmoniaSonataPreviewCard } from './wedding/harmonia-sonata/HarmoniaSonataPreviewCard';
import { AzureHorizonPreviewCard } from './wedding/azure-horizon/AzureHorizonPreviewCard';
import { ArcanaOfTwoPreviewCard } from './wedding/arcana-of-two/ArcanaOfTwoPreviewCard';
import { LumiereCinemaPreviewCard } from './wedding/lumiere-cinema/LumiereCinemaPreviewCard';
import { LanternLotusPreviewCard } from './wedding/lantern-lotus/LanternLotusPreviewCard';
import { SaharaSolsticePreviewCard } from './wedding/sahara-solstice/SaharaSolsticePreviewCard';
import { RiadZelligePreviewCard } from './wedding/riad-zellige/RiadZelligePreviewCard';
import { GrandOverturePreviewCard } from './wedding/grand-overture/GrandOverturePreviewCard';
import { SugarAtelierPreviewCard } from './birthday/sugar-atelier/SugarAtelierPreviewCard';
import { RetroMixtapePreviewCard } from './birthday/retro-mixtape/RetroMixtapePreviewCard';
import { CosmicOrbitPreviewCard } from './birthday/cosmic-orbit/CosmicOrbitPreviewCard';
import { JungleSafariPreviewCard } from './birthday/jungle-safari/JungleSafariPreviewCard';
import { DinoExpeditionPreviewCard } from './birthday/dino-expedition/DinoExpeditionPreviewCard';
import { UnicornKingdomPreviewCard } from './birthday/unicorn-kingdom/UnicornKingdomPreviewCard';
import { CandyKingdomPreviewCard } from './birthday/candy-kingdom/CandyKingdomPreviewCard';
import { PirateQuestPreviewCard } from './birthday/pirate-quest/PirateQuestPreviewCard';
import { BarnyardJamboreePreviewCard } from './birthday/barnyard-jamboree/BarnyardJamboreePreviewCard';
import { SunsetSoireePreviewCard } from './birthday/sunset-soiree/SunsetSoireePreviewCard';
import { GoldenMeadowPreviewCard } from './engagement/golden-meadow/GoldenMeadowPreviewCard';
import { MarqueePremierePreviewCard } from './engagement/marquee-premiere/MarqueePremierePreviewCard';
import { PrismHoloPreviewCard } from './engagement/prism-holo/PrismHoloPreviewCard';
import { VelvetUnveilPreviewCard } from './engagement/velvet-unveil/VelvetUnveilPreviewCard';
import { ForeverExpressPreviewCard } from './engagement/forever-express/ForeverExpressPreviewCard';
import { VoyageOfUsPreviewCard } from './anniversary/voyage-of-us/VoyageOfUsPreviewCard';
import { StainedHeartPreviewCard } from './anniversary/stained-heart/StainedHeartPreviewCard';
import { GoldenTasselPreviewCard } from './graduation/golden-tassel/GoldenTasselPreviewCard';
import { CrimsonSealPreviewCard } from './graduation/crimson-seal/CrimsonSealPreviewCard';
import { WhiteCoatPreviewCard } from './graduation/white-coat/WhiteCoatPreviewCard';
import { BlueprintHorizonPreviewCard } from './graduation/blueprint-horizon/BlueprintHorizonPreviewCard';
import { ElixirCrestPreviewCard } from './graduation/elixir-crest/ElixirCrestPreviewCard';
import { CopperToquePreviewCard } from './graduation/copper-toque/CopperToquePreviewCard';
import { GoldenWingsPreviewCard } from './graduation/golden-wings/GoldenWingsPreviewCard';

interface TemplateRendererProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  replayKey: number;
  skipOpening?: boolean;
  onOpenRsvp: () => void;
  onSubmitRsvp: (submission: RsvpSubmission) => void;
  onChangeLanguage?: (lang: SupportedLanguage) => void;
  onReplayOpening?: () => void;
  onPhaseChange?: (phase: OpeningPhase) => void;
  topLeftSlot?: React.ReactNode;
}

/**
 * Isolated template renderer that dispatches by unique template ID so each
 * template maintains independent animations, styling, and video handoffs.
 */
export const TemplateRenderer: React.FC<TemplateRendererProps> = React.memo(({
  template,
  content,
  replayKey,
  skipOpening,
  onOpenRsvp,
  onSubmitRsvp,
  onChangeLanguage,
  onReplayOpening,
  onPhaseChange,
  topLeftSlot,
}) => {
  const sharedProps = {
    template,
    content,
    replayKey,
    skipOpening,
    onOpenRsvp,
    onSubmitRsvp,
    onChangeLanguage,
    onReplayOpening,
    onPhaseChange,
    topLeftSlot,
  };

  switch (template.id) {
    case ELIXIR_CREST_TEMPLATE_ID:
      return <ElixirCrestReveal key={template.id} {...sharedProps} />;
    case COPPER_TOQUE_TEMPLATE_ID:
      return <CopperToqueReveal key={template.id} {...sharedProps} />;
    case GOLDEN_WINGS_TEMPLATE_ID:
      return <GoldenWingsReveal key={template.id} {...sharedProps} />;
    case GOLDEN_TASSEL_TEMPLATE_ID:
      return <GoldenTasselReveal key={template.id} {...sharedProps} />;
    case CRIMSON_SEAL_TEMPLATE_ID:
      return <CrimsonSealReveal key={template.id} {...sharedProps} />;
    case WHITE_COAT_TEMPLATE_ID:
      return <WhiteCoatReveal key={template.id} {...sharedProps} />;
    case BLUEPRINT_HORIZON_TEMPLATE_ID:
      return <BlueprintHorizonReveal key={template.id} {...sharedProps} />;
    case VOYAGE_OF_US_TEMPLATE_ID:
      return <VoyageOfUsReveal key={template.id} {...sharedProps} />;
    case STAINED_HEART_TEMPLATE_ID:
      return <StainedHeartReveal key={template.id} {...sharedProps} />;
    case SUGAR_ATELIER_TEMPLATE_ID:
      return <SugarAtelierReveal key={template.id} {...sharedProps} />;
    case RETRO_MIXTAPE_TEMPLATE_ID:
      return <RetroMixtapeReveal key={template.id} {...sharedProps} />;
    case COSMIC_ORBIT_TEMPLATE_ID:
      return <CosmicOrbitReveal key={template.id} {...sharedProps} />;
    case JUNGLE_SAFARI_TEMPLATE_ID:
      return <JungleSafariReveal key={template.id} {...sharedProps} />;
    case DINO_EXPEDITION_TEMPLATE_ID:
      return <DinoExpeditionReveal key={template.id} {...sharedProps} />;
    case UNICORN_KINGDOM_TEMPLATE_ID:
      return <UnicornKingdomReveal key={template.id} {...sharedProps} />;
    case CANDY_KINGDOM_TEMPLATE_ID:
      return <CandyKingdomReveal key={template.id} {...sharedProps} />;
    case PIRATE_QUEST_TEMPLATE_ID:
      return <PirateQuestReveal key={template.id} {...sharedProps} />;
    case BARNYARD_JAMBOREE_TEMPLATE_ID:
      return <BarnyardJamboreeReveal key={template.id} {...sharedProps} />;
    case SUNSET_SOIREE_TEMPLATE_ID:
      return <SunsetSoireeReveal key={template.id} {...sharedProps} />;
    case GOLDEN_MEADOW_TEMPLATE_ID:
      return <GoldenMeadowReveal key={template.id} {...sharedProps} />;
    case MARQUEE_PREMIERE_TEMPLATE_ID:
      return <MarqueePremiereReveal key={template.id} {...sharedProps} />;
    case PRISM_HOLO_TEMPLATE_ID:
      return <PrismHoloReveal key={template.id} {...sharedProps} />;
    case VELVET_UNVEIL_TEMPLATE_ID:
      return <VelvetUnveilReveal key={template.id} {...sharedProps} />;
    case FOREVER_EXPRESS_TEMPLATE_ID:
      return <ForeverExpressReveal key={template.id} {...sharedProps} />;
    case LANTERN_LOTUS_TEMPLATE_ID:
      return <LanternLotusReveal key={template.id} {...sharedProps} />;
    case SAHARA_SOLSTICE_TEMPLATE_ID:
      return <SaharaSolsticeReveal key={template.id} {...sharedProps} />;
    case RIAD_ZELLIGE_TEMPLATE_ID:
      return <RiadZelligeReveal key={template.id} {...sharedProps} />;
    case GRAND_OVERTURE_TEMPLATE_ID:
      return <GrandOvertureReveal key={template.id} {...sharedProps} />;
    case ARCANA_OF_TWO_TEMPLATE_ID:
      return <ArcanaOfTwoReveal key={template.id} {...sharedProps} />;
    case LUMIERE_CINEMA_TEMPLATE_ID:
      return <LumiereCinemaReveal key={template.id} {...sharedProps} />;
    case CHATEAU_GATES_TEMPLATE_ID:
      return <ChateauGatesReveal key={template.id} {...sharedProps} />;
    case HARMONIA_SONATA_TEMPLATE_ID:
      return <HarmoniaSonataReveal key={template.id} {...sharedProps} />;
    case AZURE_HORIZON_TEMPLATE_ID:
      return <AzureHorizonReveal key={template.id} {...sharedProps} />;
    case AQUA_BLOOM_TEMPLATE_ID:
      return <AquaBloomReveal key={template.id} {...sharedProps} />;
    case VELVET_SOLITAIRE_TEMPLATE_ID:
      return <VelvetSolitaireReveal key={template.id} {...sharedProps} />;
    case DOVE_DISPATCH_TEMPLATE_ID:
      return <DoveDispatchFlight key={template.id} {...sharedProps} />;
    case LILAC_LUMIERE_TEMPLATE_ID:
      return <LilacLumiereCamera key={template.id} {...sharedProps} />;
    case EMERALD_IRIS_TEMPLATE_ID:
      return <EmeraldIrisAperture key={template.id} {...sharedProps} />;
    case GILDED_KEEPSAKE_TEMPLATE_ID:
      return <GildedKeepsakeFolio key={template.id} {...sharedProps} />;
    case PETAL_ATELIER_TEMPLATE_ID:
    default:
      return <PetalAtelierOrigamiBloom key={template.id} {...sharedProps} />;
  }
});

interface TemplatePreviewCardProps {
  template: InvitationTemplateDefinition;
  content: InvitationContent;
  selected: boolean;
  onSelect: () => void;
}

/**
 * Unified gallery card dispatcher so the mobile & desktop editor automatically
 * renders any registered template preview without duplicating switch logic.
 */
export const TemplatePreviewCard: React.FC<TemplatePreviewCardProps> = React.memo(({
  template,
  content,
  selected,
  onSelect,
}) => {
  const props = { template, content, selected, onSelect };
  switch (template.id) {
    case ELIXIR_CREST_TEMPLATE_ID:
      return <ElixirCrestPreviewCard {...props} />;
    case COPPER_TOQUE_TEMPLATE_ID:
      return <CopperToquePreviewCard {...props} />;
    case GOLDEN_WINGS_TEMPLATE_ID:
      return <GoldenWingsPreviewCard {...props} />;
    case GOLDEN_TASSEL_TEMPLATE_ID:
      return <GoldenTasselPreviewCard {...props} />;
    case CRIMSON_SEAL_TEMPLATE_ID:
      return <CrimsonSealPreviewCard {...props} />;
    case WHITE_COAT_TEMPLATE_ID:
      return <WhiteCoatPreviewCard {...props} />;
    case BLUEPRINT_HORIZON_TEMPLATE_ID:
      return <BlueprintHorizonPreviewCard {...props} />;
    case VOYAGE_OF_US_TEMPLATE_ID:
      return <VoyageOfUsPreviewCard {...props} />;
    case STAINED_HEART_TEMPLATE_ID:
      return <StainedHeartPreviewCard {...props} />;
    case SUGAR_ATELIER_TEMPLATE_ID:
      return <SugarAtelierPreviewCard {...props} />;
    case RETRO_MIXTAPE_TEMPLATE_ID:
      return <RetroMixtapePreviewCard {...props} />;
    case COSMIC_ORBIT_TEMPLATE_ID:
      return <CosmicOrbitPreviewCard {...props} />;
    case JUNGLE_SAFARI_TEMPLATE_ID:
      return <JungleSafariPreviewCard {...props} />;
    case DINO_EXPEDITION_TEMPLATE_ID:
      return <DinoExpeditionPreviewCard {...props} />;
    case UNICORN_KINGDOM_TEMPLATE_ID:
      return <UnicornKingdomPreviewCard {...props} />;
    case CANDY_KINGDOM_TEMPLATE_ID:
      return <CandyKingdomPreviewCard {...props} />;
    case PIRATE_QUEST_TEMPLATE_ID:
      return <PirateQuestPreviewCard {...props} />;
    case BARNYARD_JAMBOREE_TEMPLATE_ID:
      return <BarnyardJamboreePreviewCard {...props} />;
    case SUNSET_SOIREE_TEMPLATE_ID:
      return <SunsetSoireePreviewCard {...props} />;
    case GOLDEN_MEADOW_TEMPLATE_ID:
      return <GoldenMeadowPreviewCard {...props} />;
    case MARQUEE_PREMIERE_TEMPLATE_ID:
      return <MarqueePremierePreviewCard {...props} />;
    case PRISM_HOLO_TEMPLATE_ID:
      return <PrismHoloPreviewCard {...props} />;
    case VELVET_UNVEIL_TEMPLATE_ID:
      return <VelvetUnveilPreviewCard {...props} />;
    case FOREVER_EXPRESS_TEMPLATE_ID:
      return <ForeverExpressPreviewCard {...props} />;
    case LANTERN_LOTUS_TEMPLATE_ID:
      return <LanternLotusPreviewCard {...props} />;
    case SAHARA_SOLSTICE_TEMPLATE_ID:
      return <SaharaSolsticePreviewCard {...props} />;
    case RIAD_ZELLIGE_TEMPLATE_ID:
      return <RiadZelligePreviewCard {...props} />;
    case GRAND_OVERTURE_TEMPLATE_ID:
      return <GrandOverturePreviewCard {...props} />;
    case ARCANA_OF_TWO_TEMPLATE_ID:
      return <ArcanaOfTwoPreviewCard {...props} />;
    case LUMIERE_CINEMA_TEMPLATE_ID:
      return <LumiereCinemaPreviewCard {...props} />;
    case CHATEAU_GATES_TEMPLATE_ID:
      return <ChateauGatesPreviewCard {...props} />;
    case HARMONIA_SONATA_TEMPLATE_ID:
      return <HarmoniaSonataPreviewCard {...props} />;
    case AZURE_HORIZON_TEMPLATE_ID:
      return <AzureHorizonPreviewCard {...props} />;
    case AQUA_BLOOM_TEMPLATE_ID:
      return <AquaBloomPreviewCard {...props} />;
    case VELVET_SOLITAIRE_TEMPLATE_ID:
      return <VelvetSolitairePreviewCard {...props} />;
    case DOVE_DISPATCH_TEMPLATE_ID:
      return <DoveDispatchPreviewCard {...props} />;
    case LILAC_LUMIERE_TEMPLATE_ID:
      return <LilacLumierePreviewCard {...props} />;
    case EMERALD_IRIS_TEMPLATE_ID:
      return <EmeraldIrisPreviewCard {...props} />;
    case GILDED_KEEPSAKE_TEMPLATE_ID:
      return <GildedKeepsakePreviewCard {...props} />;
    case PETAL_ATELIER_TEMPLATE_ID:
    default:
      return <PetalAtelierPreviewCard {...props} />;
  }
});
