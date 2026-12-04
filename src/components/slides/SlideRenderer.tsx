import React from 'react';
import { AssetSlotKey, ProjectMetadata, SlideDefinition, StoredAsset } from '../../types/presentation';
import { Slide01Cover, Slide02Story, Slide03Problem } from './SlidesPart1';
import { Slide04Importance, Slide05Objectives, Slide06Literature } from './SlidesPart2';
import { Slide07MethodologyStudy, Slide08Waterfall, Slide09Architecture } from './SlidesPart3';
import { Slide10Requirements, Slide11OCR, Slide12GIS } from './SlidesPart4';
import { Slide13OperationsTech, Slide14ProgressTesting, Slide15TimelineClosing } from './SlidesPart5';

interface SlideRendererProps {
  slide: SlideDefinition;
  metadata: ProjectMetadata;
  assets: Partial<Record<AssetSlotKey, StoredAsset>>;
  isPrintMode?: boolean;
  onReplayOpening?: () => void;
}

export const SlideRenderer: React.FC<SlideRendererProps> = ({
  slide,
  metadata,
  assets,
  isPrintMode = false,
  onReplayOpening,
}) => {
  const props = { slide, metadata, assets, isPrintMode, onReplayOpening };

  switch (slide.id) {
    case 1:
      return <Slide01Cover {...props} />;
    case 2:
      return <Slide02Story {...props} />;
    case 3:
      return <Slide03Problem {...props} />;
    case 4:
      return <Slide04Importance {...props} />;
    case 5:
      return <Slide05Objectives {...props} />;
    case 6:
      return <Slide06Literature {...props} />;
    case 7:
      return <Slide07MethodologyStudy {...props} />;
    case 8:
      return <Slide08Waterfall {...props} />;
    case 9:
      return <Slide09Architecture {...props} />;
    case 10:
      return <Slide10Requirements {...props} />;
    case 11:
      return <Slide11OCR {...props} />;
    case 12:
      return <Slide12GIS {...props} />;
    case 13:
      return <Slide13OperationsTech {...props} />;
    case 14:
      return <Slide14ProgressTesting {...props} />;
    case 15:
      return <Slide15TimelineClosing {...props} />;
    default:
      return <Slide01Cover {...props} />;
  }
};
