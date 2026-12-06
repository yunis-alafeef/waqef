import React from 'react';
import { AssetSlotKey, ProjectMetadata, SlideDefinition, StoredAsset } from '../../types/presentation';
import { Slide01Cover, Slide02Story } from './SlidesPart1';
import {
  Slide03Importance,
  Slide04Objectives,
  Slide05Feasibility,
  Slide06Literature,
} from './SlidesPart2';
import { Slide07Waterfall, Slide08Architecture, Slide09Requirements } from './SlidesPart3';
import { Slide10ContextDiagram, Slide11DfdLevel0, Slide12OCR } from './SlidesPart4';
import {
  Slide13OperationsTechGIS,
  Slide14ProgressTesting,
  Slide15TimelineClosing,
} from './SlidesPart5';

export const SLIDE_MAX_STEPS: Record<number, number> = {
  1: 4,
  2: 6,
  3: 4,
  4: 4,
  5: 4,
  6: 4,
  7: 5,
  8: 4,
  9: 3,
  10: 3,
  11: 3,
  12: 6,
  13: 5,
  14: 3,
  15: 4,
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
      return <Slide05Feasibility {...props} />;
    case 6:
      return <Slide06Literature {...props} />;
    case 7:
      return <Slide07Waterfall {...props} />;
    case 8:
      return <Slide08Architecture {...props} />;
    case 9:
      return <Slide09Requirements {...props} />;
    case 10:
      return <Slide10ContextDiagram {...props} />;
    case 11:
      return <Slide11DfdLevel0 {...props} />;
    case 12:
      return <Slide12OCR {...props} />;
    case 13:
      return <Slide13OperationsTechGIS {...props} />;
    case 14:
      return <Slide14ProgressTesting {...props} />;
    case 15:
      return <Slide15TimelineClosing {...props} />;
    default:
      return <Slide01Cover {...props} />;
  }
});
SlideRenderer.displayName = 'SlideRenderer';
