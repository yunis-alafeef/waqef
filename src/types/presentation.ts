export type AssetSlotKey =
  | 'universityLogo'
  | 'collegeLogo'
  | 'departmentLogo'
  | 'projectLogo'
  | 'awqafLogo'
  | 'waqfDocument'
  | 'propertyPhoto'
  | 'ibbPhoto'
  | 'mapPhoto'
  | 'previousStudiesPhoto'
  | 'fieldInspectionPhoto';

export interface StoredAsset {
  key: AssetSlotKey;
  label: string;
  fileName: string;
  mimeType: string;
  dataUrl: string;
  width: number;
  height: number;
  sizeBytes: number;
  updatedAt: number;
}

export interface StudentSpeaker {
  id: number;
  name: string;
  roleLabel: string;
  slideStart: number;
  slideEnd: number;
  durationSeconds: number;
  sectionTitle: string;
}

export interface PreviousStudyItem {
  id: string;
  title: string;
  authorAndYear: string;
  domain: string;
  findings: string;
  benefitToProject: string;
}

export interface TechLayerItem {
  id: string;
  layerName: string;
  technology: string;
  role: string;
}

export interface TimelinePhaseItem {
  id: string;
  phaseTitle: string;
  timeframe: string;
  deliverables: string;
  status: 'completed' | 'planned';
}

export interface ProjectMetadata {
  projectTitle: string;
  defenseType: string;
  supervisorName: string;
  university: string;
  college: string;
  department: string;
  academicYear: string;
  students: StudentSpeaker[];
  previousStudies: PreviousStudyItem[];
  techLayers: TechLayerItem[];
  timelinePhases: TimelinePhaseItem[];
}

export interface SlideDefinition {
  id: number;
  numberLabel: string;
  sectionIndex: number;
  sectionTitle: string;
  speakerId: number;
  title: string;
  subtitle: string;
  theme: 'dark' | 'ivory' | 'white';
  recommendedSeconds: number;
  speakerNotes: string[];
  suggestedScript: string;
  handoffCue?: string;
}

export type SyncMessage =
  | { type: 'SLIDE_CHANGE'; slideIndex: number }
  | { type: 'TIMER_STATE'; elapsedSeconds: number; isRunning: boolean }
  | { type: 'REQUEST_STATE' }
  | { type: 'FULL_STATE'; slideIndex: number; elapsedSeconds: number; isRunning: boolean };
