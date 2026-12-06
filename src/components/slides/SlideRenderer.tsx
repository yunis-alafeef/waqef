import React from 'react';
import { AssetSlotKey, ProjectMetadata, SlideDefinition, StoredAsset } from '../../types/presentation';
import { Slide01Cover, Slide02Story } from './SlidesPart1';
import { Slide03Importance, Slide04Objectives, Slide05Literature } from './SlidesPart2';
import { Slide06Waterfall, Slide07Architecture, Slide08Requirements } from './SlidesPart3';
import { Slide09ContextDiagram, Slide10DfdLevel0, Slide11OCR } from './SlidesPart4';
import { Slide12OperationsTech, Slide13ProgressTesting, Slide14TimelineClosing } from './SlidesPart5';

export const SLIDE_MAX_STEPS: Record<number, number> = {
  1: 4,
  2: 6,
  3: 4,
  4: 4,
  5: 4,
  6: 5,
  7: 4,
  8: 3,
  9: 3,
  10: 3,
  11: 6,
  12: 5,
  13: 3,
  14: 4,
};

interface SlideRendererProps {
  slide: SlideDefinition;
  metadata: ProjectMetadata;
  assets: Partial<Record<AssetSlotKey, StoredAsset>>;
  visibleStep?: number;
  isPrintMode?: boolean;
  hideStaticChrome?: boolean;
  onReplayOpening?: () => void;
}

export const SlideRenderer: React.FC<SlideRendererProps> = React.memo(({
  slide,
  metadata,
  assets,
  visibleStep = 99,
  isPrintMode = false,
  hideStaticChrome = false,
  onReplayOpening,
}) => {
  const props = {
    slide,
    metadata,
    assets,
    visibleStep,
    isPrintMode,
    hideStaticChrome,
    onReplayOpening,
  };

  switch (slide.id) {
    case 1:
      return <Slide01Cover {...props} />;
    case 2:
      return <Slide02Story {...props} />;
    case 3:
      return <Slide03Importance {...props} />;
    case 4:
      return <Slide04Objectives {...props} />;
    case 5:
      return <Slide05Literature {...props} />;
    case 6:
      return <Slide06Waterfall {...props} />;
    case 7:
      return <Slide07Architecture {...props} />;
    case 8:
      return <Slide08Requirements {...props} />;
    case 9:
      return <Slide09ContextDiagram {...props} />;
    case 10:
      return <Slide10DfdLevel0 {...props} />;
    case 11:
      return <Slide11OCR {...props} />;
    case 12:
      return <Slide12OperationsTech {...props} />;
    case 13:
      return <Slide13ProgressTesting {...props} />;
    case 14:
      return <Slide14TimelineClosing {...props} />;
    default:
      return <Slide01Cover {...props} />;
  }
});
SlideRenderer.displayName = 'SlideRenderer';
