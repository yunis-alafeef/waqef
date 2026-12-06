import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeftRight, Database, Layers, MousePointerClick, ShieldCheck, Users } from 'lucide-react';
import { EASE_OUT_LUX, KeynoteReveal } from './MotionPrimitives';

interface DiagramSlideProps {
  visibleStep: number;
  isPrintMode?: boolean;
}

type ContextEntityId = 'employee' | 'tenant' | 'nazir' | 'beneficiary' | 'system';

interface ContextEntityInfo {
  id: ContextEntityId;
  title: string;
  subtitle: string;
  x: number;
  y: number;
  inbound: string;
  outbound: string;
}

/* ============================================================================
 * 1. المخطط البيئي للنظام (Context Diagram — 4 Main Entities, No System Admin)
 * ============================================================================ */
export const ContextDiagramVisual: React.FC<DiagramSlideProps> = ({
  visibleStep,
  isPrintMode,
}) => {
  const [activeId, setActiveId] = useState<ContextEntityId | null>(null);
  const step = isPrintMode ? 99 : visibleStep;

  const entities: ContextEntityInfo[] = [
    {
      id: 'employee',
      title: 'موظف إدارة الأوقاف',
      subtitle: 'إدارة الحصر والأرشفة والخرائط والرقابة',
      x: 1030,
      y: 44,
      inbound: 'بيانات الحصر والوثائق والشروط والعقود والصلاحيات',
      outbound: 'سجلات الحصر والخرائط وتقارير التدقيق',
    },
    {
      id: 'tenant',
      title: 'المستأجر',
      subtitle: 'طلب الاستئجار ومتابعة العقود والسداد',
      x: 60,
      y: 44,
      inbound: 'بيانات التسجيل وطلبات الاستئجار وسداد الإيجارات',
      outbound: 'العقود وجدول الدفعات والفواتير',
    },
    {
      id: 'nazir',
      title: 'الناظر أو الوكيل',
      subtitle: 'تحديث الأوقاف واعتماد العقود والصرف',
      x: 1030,
      y: 382,
      inbound: 'تحديثات الأوقاف واعتمادات العقود والصرف المالي',
      outbound: 'تقارير الغلة والوضع المالي وإشعارات المصادقة',
    },
    {
      id: 'beneficiary',
      title: 'المستفيد',
      subtitle: 'الاستحقاقات والطلبات الإلكترونية',
      x: 60,
      y: 382,
      inbound: 'بيانات الهوية وطلبات الاستحقاق والخدمات الإلكترونية',
      outbound: 'بيانات الاستحقاق والحوالات وحالة الطلبات',
    },
  ];

  const flows = [
    // Employee <-> System
    {
      id: 'emp-in',
      owner: 'employee' as ContextEntityId,
      direction: 'in' as const,
      d: 'M1030 76 L726 76 L726 176',
      labelX: 878,
      labelY: 58,
      label: 'بيانات الحصر والوثائق والشروط والعقود والصلاحيات',
    },
    {
      id: 'emp-out',
      owner: 'employee' as ContextEntityId,
      direction: 'out' as const,
      d: 'M806 218 L1145 218 L1145 118',
      labelX: 976,
      labelY: 202,
      label: 'سجلات الحصر والخرائط وتقارير التدقيق',
    },
    // Tenant <-> System
    {
      id: 'ten-out',
      owner: 'tenant' as ContextEntityId,
      direction: 'out' as const,
      d: 'M594 176 L594 76 L296 76',
      labelX: 445,
      labelY: 58,
      label: 'العقود وجدول الدفعات والفواتير',
    },
    {
      id: 'ten-in',
      owner: 'tenant' as ContextEntityId,
      direction: 'in' as const,
      d: 'M175 118 L175 218 L508 218',
      labelX: 344,
      labelY: 202,
      label: 'بيانات التسجيل وطلبات الاستئجار وسداد الإيجارات',
    },
    // Nazir <-> System
    {
      id: 'naz-out',
      owner: 'nazir' as ContextEntityId,
      direction: 'out' as const,
      d: 'M806 286 L1145 286 L1145 376',
      labelX: 976,
      labelY: 270,
      label: 'تقارير الغلة والوضع المالي وإشعارات المصادقة',
    },
    {
      id: 'naz-in',
      owner: 'nazir' as ContextEntityId,
      direction: 'in' as const,
      d: 'M1030 416 L726 416 L726 336',
      labelX: 878,
      labelY: 436,
      label: 'تحديثات الأوقاف واعتمادات العقود والصرف المالي',
    },
    // Beneficiary <-> System
    {
      id: 'ben-out',
      owner: 'beneficiary' as ContextEntityId,
      direction: 'out' as const,
      d: 'M508 286 L175 286 L175 376',
      labelX: 344,
      labelY: 270,
      label: 'بيانات الاستحقاق والحوالات وحالة الطلبات',
    },
    {
      id: 'ben-in',
      owner: 'beneficiary' as ContextEntityId,
      direction: 'in' as const,
      d: 'M296 416 L594 416 L594 336',
      labelX: 445,
      labelY: 436,
      label: 'بيانات الهوية وطلبات الاستحقاق والخدمات الإلكترونية',
    },
  ];

  const activeEntity = entities.find((e) => e.id === activeId);

  return (
    <div className="flex h-full flex-col justify-between gap-3">
      {/* Top interactive filter bar */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#0E4D36]/12 bg-white px-4 py-2.5">
        <div className="flex items-center gap-2 text-xs text-[#525B55]">
          <Users className="h-4 w-4 text-[#0E4D36]" />
          <span className="font-bold text-[#0E4D36]">4 كيانات رئيسية متصلة بالمنصة</span>
          <span aria-hidden="true">·</span>
          <span>بصلاحيات متكاملة لموظف إدارة الأوقاف دون كيان مدير نظام منفصل</span>
        </div>

        {!isPrintMode && (
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setActiveId(null)}
              className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                activeId === null
                  ? 'bg-[#0E4D36] text-[#FAF7F0]'
                  : 'bg-[#FAF7F0] text-[#525B55] hover:text-[#0E4D36]'
              }`}
            >
              عرض الكل
            </button>
            {entities.map((ent) => (
              <button
                key={ent.id}
                type="button"
                onClick={() => setActiveId(activeId === ent.id ? null : ent.id)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-semibold transition-colors ${
                  activeId === ent.id
                    ? 'bg-[#C59B3B] text-[#083323]'
                    : 'bg-[#FAF7F0] text-[#525B55] hover:text-[#0E4D36]'
                }`}
              >
                {ent.title}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main Context Diagram SVG */}
      <div className="relative flex-1 overflow-hidden rounded-xl border border-[#0E4D36]/15 bg-white p-2 shadow-sm">
        <svg
          viewBox="0 0 1320 470"
          className="h-full w-full"
          role="img"
          aria-label="المخطط البيئي للنظام مع أربعة كيانات خارجية"
        >
          <defs>
            <marker
              id="ctx-arrow-in"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0E4D36" />
            </marker>
            <marker
              id="ctx-arrow-out"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#C59B3B" />
            </marker>
          </defs>

          {/* Subtle quadrant framing */}
          <rect
            x="16"
            y="14"
            width="1288"
            height="442"
            rx="14"
            fill="#FAF7F0"
            fillOpacity="0.45"
            stroke="rgba(14,77,54,0.08)"
          />

          {/* Data Flow Paths (Step 3) */}
          {flows.map((flow, idx) => {
            const isFocused = !activeId || activeId === 'system' || activeId === flow.owner;
            const isOut = flow.direction === 'out';
            const strokeColor = isOut ? '#C59B3B' : '#0E4D36';
            return (
              <g
                key={flow.id}
                style={{
                  opacity: isFocused ? 1 : 0.16,
                  transition: 'opacity 220ms ease',
                }}
              >
                <motion.path
                  d={flow.d}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={activeId === flow.owner ? 2.6 : 1.9}
                  markerEnd={isOut ? 'url(#ctx-arrow-out)' : 'url(#ctx-arrow-in)'}
                  initial={isPrintMode ? false : { pathLength: 0, opacity: 0 }}
                  animate={
                    step >= 3
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{
                    duration: 0.55,
                    delay: isPrintMode ? 0 : 0.04 + idx * 0.04,
                    ease: EASE_OUT_LUX,
                  }}
                />
                <motion.g
                  initial={isPrintMode ? false : { opacity: 0 }}
                  animate={{ opacity: step >= 3 ? 1 : 0 }}
                  transition={{
                    duration: 0.3,
                    delay: isPrintMode ? 0 : 0.25 + idx * 0.04,
                  }}
                >
                  <rect
                    x={flow.labelX - 148}
                    y={flow.labelY - 12}
                    width="296"
                    height="22"
                    rx="5"
                    fill="#FFFFFF"
                    stroke={isOut ? 'rgba(197,155,59,0.4)' : 'rgba(14,77,54,0.2)'}
                    strokeWidth="0.9"
                  />
                  <text
                    x={flow.labelX}
                    y={flow.labelY + 3}
                    textAnchor="middle"
                    fill={isOut ? '#8C6818' : '#0E4D36'}
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="IBM Plex Sans Arabic, sans-serif"
                  >
                    {flow.label}
                  </text>
                </motion.g>
              </g>
            );
          })}

          {/* Central System Node (0) (Step 1) */}
          <motion.g
            className="cursor-pointer"
            onClick={() => setActiveId(activeId === 'system' ? null : 'system')}
            initial={isPrintMode ? false : { opacity: 0, scale: 0.94 }}
            animate={step >= 1 ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.94 }}
            transition={{ duration: 0.45, ease: EASE_OUT_LUX }}
          >
            <rect
              x="512"
              y="178"
              width="296"
              height="154"
              rx="18"
              fill="#0E4D36"
              stroke="#C59B3B"
              strokeWidth="2.4"
            />
            {/* Process 0 Header Bar */}
            <path
              d="M512 196 Q512 178 530 178 L790 178 Q808 178 808 196 L808 214 L512 214 Z"
              fill="#083323"
            />
            <rect
              x="641"
              y="182"
              width="38"
              height="26"
              rx="6"
              fill="#C59B3B"
            />
            <text
              x="660"
              y="200"
              textAnchor="middle"
              fill="#083323"
              fontSize="14"
              fontWeight="800"
              fontFamily="IBM Plex Mono, monospace"
            >
              0
            </text>
            <text
              x="660"
              y="248"
              textAnchor="middle"
              fill="#FAF7F0"
              fontSize="18"
              fontWeight="700"
              fontFamily="Alexandria, sans-serif"
            >
              المنصة الرقمية لإدارة
            </text>
            <text
              x="660"
              y="276"
              textAnchor="middle"
              fill="#FAF7F0"
              fontSize="18"
              fontWeight="700"
              fontFamily="Alexandria, sans-serif"
            >
              وحصر الممتلكات الوقفية
            </text>
            <text
              x="660"
              y="308"
              textAnchor="middle"
              fill="#DFC070"
              fontSize="12"
              fontWeight="600"
              fontFamily="IBM Plex Sans Arabic, sans-serif"
            >
              النظام المركزي الموحد — نموذج إب
            </text>
          </motion.g>

          {/* 4 External Entities (Step 2) */}
          {entities.map((ent, idx) => {
            const isSelected = activeId === ent.id;
            const isDimmed = activeId !== null && activeId !== 'system' && !isSelected;
            return (
              <motion.g
                key={ent.id}
                className="cursor-pointer"
                onClick={() => setActiveId(isSelected ? null : ent.id)}
                initial={isPrintMode ? false : { opacity: 0, y: 10 }}
                animate={
                  step >= 2
                    ? { opacity: isDimmed ? 0.35 : 1, y: 0 }
                    : { opacity: 0, y: 10 }
                }
                transition={{
                  duration: 0.4,
                  delay: isPrintMode ? 0 : 0.05 + idx * 0.06,
                  ease: EASE_OUT_LUX,
                }}
              >
                <rect
                  x={ent.x}
                  y={ent.y}
                  width="230"
                  height="70"
                  rx="11"
                  fill={isSelected ? '#083323' : '#FAF7F0'}
                  stroke={isSelected ? '#C59B3B' : '#0E4D36'}
                  strokeWidth={isSelected ? 2.4 : 1.7}
                />
                <rect
                  x={ent.x + 8}
                  y={ent.y + 12}
                  width="4"
                  height="46"
                  rx="2"
                  fill="#C59B3B"
                />
                <text
                  x={ent.x + 115}
                  y={ent.y + 30}
                  textAnchor="middle"
                  fill={isSelected ? '#FAF7F0' : '#0E4D36'}
                  fontSize="15.5"
                  fontWeight="700"
                  fontFamily="Alexandria, sans-serif"
                >
                  {ent.title}
                </text>
                <text
                  x={ent.x + 115}
                  y={ent.y + 52}
                  textAnchor="middle"
                  fill={isSelected ? '#DFC070' : '#525B55'}
                  fontSize="10.5"
                  fontFamily="IBM Plex Sans Arabic, sans-serif"
                >
                  {ent.subtitle}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Legend & Active Flow Summary */}
      <KeynoteReveal
        show={step >= 3}
        isPrintMode={isPrintMode}
        className="flex items-center justify-between gap-4 rounded-xl border border-[#0E4D36]/15 bg-[#0E4D36] px-5 py-2.5 text-xs text-[#FAF7F0]"
      >
        {activeEntity ? (
          <div className="flex flex-1 items-center justify-between gap-4">
            <span className="font-bold text-[#DFC070]">{activeEntity.title}:</span>
            <span>
              <strong className="text-[#DFC070]">مدخلات للنظام:</strong> {activeEntity.inbound}
            </span>
            <span aria-hidden="true" className="text-[#DFC070]/40">|</span>
            <span>
              <strong className="text-[#DFC070]">مخرجات من النظام:</strong> {activeEntity.outbound}
            </span>
          </div>
        ) : (
          <>
            <div className="flex items-center gap-5">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-4 rounded-sm border border-[#C59B3B] bg-[#083323]" />
                <span>العملية المركزية (0)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-4 rounded-sm border border-[#DFC070] bg-[#FAF7F0]" />
                <span>كيان خارجي (4 كيانات معتمدة)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <ArrowLeftRight className="h-3.5 w-3.5 text-[#DFC070]" />
                <span>الأخضر: مدخلات إلى المنصة · الذهبي: مخرجات من المنصة</span>
              </span>
            </div>
            {!isPrintMode && (
              <span className="inline-flex items-center gap-1.5 text-[#DFC070]">
                <MousePointerClick className="h-3.5 w-3.5" />
                <span>انقر على أي كيان لعزل تدفقاته</span>
              </span>
            )}
          </>
        )}
      </KeynoteReveal>
    </div>
  );
};

/* ============================================================================
 * 2. المخطط الصفري لتدفق البيانات (DFD Level 0 — 7 Processes, 8 Stores, 4 Entities)
 * ============================================================================ */
type DfdFocusId =
  | 'all'
  | 'employee'
  | 'tenant'
  | 'nazir'
  | 'beneficiary'
  | 'p1'
  | 'p2'
  | 'p3'
  | 'p4'
  | 'p5'
  | 'p6'
  | 'p7'
  | 'd1'
  | 'd2'
  | 'd3'
  | 'd4'
  | 'd5'
  | 'd6'
  | 'd7'
  | 'd8';

interface DfdFlowItem {
  id: string;
  nodes: DfdFocusId[];
  d: string;
  kind: 'entity' | 'store' | 'inter';
  shortLabel?: string;
  labelX?: number;
  labelY?: number;
  fullDesc: string;
}

export const DfdLevel0Visual: React.FC<DiagramSlideProps> = ({
  visibleStep,
  isPrintMode,
}) => {
  const [focus, setFocus] = useState<DfdFocusId>('all');
  const step = isPrintMode ? 99 : visibleStep;

  const processes: { id: DfdFocusId; num: string; title: string; y: number }[] = [
    { id: 'p1', num: '1.0', title: 'إدارة الحسابات والصلاحيات', y: 18 },
    { id: 'p2', num: '2.0', title: 'إدارة الأوقاف والحصر الجغرافي', y: 88 },
    { id: 'p3', num: '3.0', title: 'إدارة الوثائق والأرشفة الإلكترونية', y: 158 },
    { id: 'p4', num: '4.0', title: 'إدارة شروط الواقفين والمستفيدين', y: 228 },
    { id: 'p5', num: '5.0', title: 'إدارة العقود والإيجارات', y: 298 },
    { id: 'p6', num: '6.0', title: 'إدارة المعاملات المالية والتحصيل', y: 368 },
    { id: 'p7', num: '7.0', title: 'إدارة الخدمات الإلكترونية والطلبات', y: 438 },
  ];

  // Inner-Left column (D1, D2, D4, D6) & Inner-Right column (D8, D3, D5, D7)
  const stores: { id: DfdFocusId; code: string; title: string; x: number; y: number }[] = [
    { id: 'd1', code: 'D1', title: 'سجل المستخدمين والصلاحيات', x: 242, y: 21 },
    { id: 'd2', code: 'D2', title: 'سجل الأوقاف والممتلكات الجغرافية', x: 242, y: 91 },
    { id: 'd4', code: 'D4', title: 'سجل الواقفين والشروط والمستفيدين', x: 242, y: 231 },
    { id: 'd6', code: 'D6', title: 'السجل المالي والتحصيل والتوزيع', x: 242, y: 371 },
    { id: 'd8', code: 'D8', title: 'سجل التدقيق والرقابة', x: 898, y: 21 },
    { id: 'd3', code: 'D3', title: 'أرشيف الوثائق والحجج الوقفية', x: 898, y: 161 },
    { id: 'd5', code: 'D5', title: 'سجل العقود والإيجارات', x: 898, y: 301 },
    { id: 'd7', code: 'D7', title: 'سجل الخدمات الإلكترونية والطلبات', x: 898, y: 441 },
  ];

  const externalEntities: {
    id: DfdFocusId;
    title: string;
    subtitle: string;
    x: number;
    y: number;
    w: number;
    h: number;
  }[] = [
    {
      id: 'employee',
      title: 'موظف إدارة الأوقاف',
      subtitle: 'Waqf Employee',
      x: 1148,
      y: 120,
      w: 168,
      h: 72,
    },
    {
      id: 'beneficiary',
      title: 'المستفيد',
      subtitle: 'Beneficiary',
      x: 1148,
      y: 356,
      w: 168,
      h: 66,
    },
    {
      id: 'tenant',
      title: 'المستأجر',
      subtitle: 'Tenant',
      x: 24,
      y: 238,
      w: 152,
      h: 64,
    },
    {
      id: 'nazir',
      title: 'الناظر أو الوكيل',
      subtitle: 'Nazir / Trustee',
      x: 24,
      y: 398,
      w: 152,
      h: 64,
    },
  ];

  const flows: DfdFlowItem[] = [
    // Store connections (Left rail D1, D2, D4, D6 <-> Processes)
    {
      id: 'p1-d1',
      nodes: ['p1', 'd1'],
      kind: 'store',
      d: 'M536 35 L407 35 M407 51 L536 51',
      shortLabel: 'بيانات المستخدمين / RBAC',
      labelX: 472,
      labelY: 43,
      fullDesc: '1.0 ↔ D1: بيانات المستخدمين والأدوار وصلاحيات التحقق (RBAC)',
    },
    {
      id: 'p2-d2',
      nodes: ['p2', 'd2'],
      kind: 'store',
      d: 'M536 105 L407 105 M407 121 L536 121',
      shortLabel: 'PostGIS والحصر',
      labelX: 472,
      labelY: 113,
      fullDesc: '2.0 ↔ D2: بيانات الأصول والمضلعات (PostGIS) وبيانات الحصر والخرائط',
    },
    {
      id: 'd2-p3',
      nodes: ['d2', 'p3'],
      kind: 'inter',
      d: 'M324 135 L324 183 L536 183',
      shortLabel: 'مرجع العقار والوقف',
      labelX: 438,
      labelY: 173,
      fullDesc: 'D2 → 3.0: مرجع العقار والوقف للربط بالأرشيف',
    },
    {
      id: 'p4-d4',
      nodes: ['p4', 'd4'],
      kind: 'store',
      d: 'M536 245 L407 245 M407 261 L536 261',
      shortLabel: 'الشروط ونسب التوزيع',
      labelX: 472,
      labelY: 253,
      fullDesc: '4.0 ↔ D4: الشروط والمستفيدون ونسب التوزيع وسجل الحصص المعتمدة',
    },
    {
      id: 'd2-p5',
      nodes: ['d2', 'p5'],
      kind: 'inter',
      d: 'M242 113 L204 113 L204 316 L536 316',
      shortLabel: 'العقارات المتاحة للتأجير',
      labelX: 350,
      labelY: 306,
      fullDesc: 'D2 → 5.0: العقارات المتاحة للتأجير من سجل الأوقاف',
    },
    {
      id: 'p6-d6',
      nodes: ['p6', 'd6'],
      kind: 'store',
      d: 'M536 385 L407 385 M407 401 L536 401',
      shortLabel: 'التحصيل والأرصدة',
      labelX: 472,
      labelY: 393,
      fullDesc: '6.0 ↔ D6: الفواتير والتحصيل وصرف الغلة والأرصدة والمطالبات المالية',
    },
    {
      id: 'd4-p6',
      nodes: ['d4', 'p6'],
      kind: 'inter',
      d: 'M242 260 L224 260 L224 358 L446 358 L446 372 L536 372',
      shortLabel: 'جدول استحقاق المستفيدين',
      labelX: 334,
      labelY: 358,
      fullDesc: 'D4 → 6.0: جدول استحقاق المستفيدين لصرف العوائد',
    },

    // Store connections (Right rail D8, D3, D5, D7 <-> Processes)
    {
      id: 'p1-d8',
      nodes: ['p1', 'd8'],
      kind: 'store',
      d: 'M784 35 L898 35 M898 51 L784 51',
      shortLabel: 'أحداث الأمان والتدقيق',
      labelX: 841,
      labelY: 43,
      fullDesc: '1.0 ↔ D8: سجل أحداث الأمان وبيانات التدقيق',
    },
    {
      id: 'p2-d8',
      nodes: ['p2', 'd8'],
      kind: 'inter',
      d: 'M784 103 L848 103 L848 65 L930 65',
      fullDesc: '2.0 → D8: تحديث سجل التدقيق لعمليات الحصر الجغرافي',
    },
    {
      id: 'p3-d3',
      nodes: ['p3', 'd3'],
      kind: 'store',
      d: 'M784 175 L898 175 M898 191 L784 191',
      shortLabel: 'OCR و SHA-256',
      labelX: 841,
      labelY: 183,
      fullDesc: '3.0 ↔ D3: الصكوك والنص (OCR) وبصمة SHA-256 والوثائق المفهرسة',
    },
    {
      id: 'd3-p4',
      nodes: ['d3', 'p4'],
      kind: 'inter',
      d: 'M980 205 L980 245 L784 245',
      shortLabel: 'نصوص الحجج الوقفية',
      labelX: 868,
      labelY: 235,
      fullDesc: 'D3 → 4.0: نصوص الحجج الوقفية لاستخلاص الشروط والمصارف',
    },
    {
      id: 'p5-d5',
      nodes: ['p5', 'd5'],
      kind: 'store',
      d: 'M784 315 L898 315 M898 331 L784 331',
      shortLabel: 'العقود وجداول السداد',
      labelX: 841,
      labelY: 323,
      fullDesc: '5.0 ↔ D5: بيانات العقود وجداول السداد وحالة العقود السارية',
    },
    {
      id: 'd5-p6',
      nodes: ['d5', 'p6'],
      kind: 'inter',
      d: 'M980 345 L980 385 L784 385',
      shortLabel: 'جدول الدفعات المستحقة',
      labelX: 868,
      labelY: 375,
      fullDesc: 'D5 → 6.0: جدول الدفعات المستحقة للتحصيل المالي',
    },
    {
      id: 'p6-p7',
      nodes: ['p6', 'p7', 'd6'],
      kind: 'inter',
      d: 'M784 405 L848 405 L848 450 L784 450',
      shortLabel: 'أذونات الصرف والقيود',
      labelX: 848,
      labelY: 428,
      fullDesc: '6.0 ↔ 7.0: أذونات الصرف وقرارات المعالجة والقيود المالية وشروط الواقفين',
    },
    {
      id: 'p7-d7',
      nodes: ['p7', 'd7'],
      kind: 'store',
      d: 'M784 462 L898 462 M898 476 L784 476',
      shortLabel: 'بيانات الطلبات والردود',
      labelX: 841,
      labelY: 469,
      fullDesc: '7.0 ↔ D7: بيانات الطلبات وحالات التنفيذ وتفاصيل الردود',
    },

    // External Entity: Waqf Employee (handles 1.0, 2.0, 3.0, 4.0, 5.0 — NO System Admin!)
    {
      id: 'emp-p1',
      nodes: ['employee', 'p1'],
      kind: 'entity',
      d: 'M1232 120 L1232 10 L660 10 L660 18',
      shortLabel: 'الحسابات والأدوار وتقارير التدقيق',
      labelX: 950,
      labelY: 10,
      fullDesc: 'موظف إدارة الأوقاف ↔ 1.0: بيانات الحسابات والأدوار ومعايير الأمان + تقارير التدقيق وإحصائيات النظام',
    },
    {
      id: 'emp-p2',
      nodes: ['employee', 'p2'],
      kind: 'entity',
      d: 'M1148 134 L1095 134 L1095 112 L784 112',
      shortLabel: 'بيانات الحصر والخرائط',
      labelX: 960,
      labelY: 112,
      fullDesc: 'موظف إدارة الأوقاف ↔ 2.0: بيانات الحصر والإحداثيات الجغرافية ↔ سجلات الحصر والخرائط والتقارير',
    },
    {
      id: 'emp-p3',
      nodes: ['employee', 'p3'],
      kind: 'entity',
      d: 'M1148 150 L876 150 L876 165 L784 165',
      fullDesc: 'موظف إدارة الأوقاف ↔ 3.0: ملفات الصكوك والحجج الوقفية ↔ نتائج (OCR / SHA-256)',
    },
    {
      id: 'emp-p4',
      nodes: ['employee', 'p4'],
      kind: 'entity',
      d: 'M1148 176 L1122 176 L1122 260 L784 260',
      fullDesc: 'موظف إدارة الأوقاف ↔ 4.0: إدخال واعتماد شروط الواقفين والمستفيدين',
    },
    {
      id: 'emp-p5',
      nodes: ['employee', 'p5'],
      kind: 'entity',
      d: 'M1182 192 L1182 288 L768 288 L768 298',
      fullDesc: 'موظف إدارة الأوقاف → 5.0: إعداد مسودات العقود',
    },

    // External Entity: Beneficiary (1.0, 4.0, 7.0)
    {
      id: 'ben-p1',
      nodes: ['beneficiary', 'p1'],
      kind: 'entity',
      d: 'M1316 384 L1328 384 L1328 12 L756 12 L756 18',
      fullDesc: 'المستفيد → 1.0: بيانات الدخول والتحقق',
    },
    {
      id: 'ben-p4',
      nodes: ['beneficiary', 'p4'],
      kind: 'entity',
      d: 'M1148 372 L1110 372 L1110 272 L784 272',
      fullDesc: '4.0 → المستفيد: بيانات الاستحقاق وحوالات العوائد',
    },
    {
      id: 'ben-p7',
      nodes: ['beneficiary', 'p7'],
      kind: 'entity',
      d: 'M1232 422 L1232 500 L784 500 L784 484',
      shortLabel: 'الطلبات وحالتها والإشعارات',
      labelX: 1020,
      labelY: 500,
      fullDesc: 'المستفيد ↔ 7.0: طلبات الاستحقاق والخدمات الإلكترونية ↔ حالة الطلبات والإشعارات',
    },

    // External Entity: Tenant (1.0, 5.0, 6.0)
    {
      id: 'ten-p1',
      nodes: ['tenant', 'p1'],
      kind: 'entity',
      d: 'M24 260 L10 260 L10 12 L564 12 L564 18',
      fullDesc: 'المستأجر → 1.0: بيانات التسجيل والتحقق',
    },
    {
      id: 'ten-p5',
      nodes: ['tenant', 'p5'],
      kind: 'entity',
      d: 'M176 268 L194 268 L194 330 L536 330',
      shortLabel: 'طلبات الاستئجار ونسخ العقود',
      labelX: 365,
      labelY: 326,
      fullDesc: 'المستأجر ↔ 5.0: طلبات الاستئجار والتجديد ↔ نسخ العقود وجدول الدفعات',
    },
    {
      id: 'ten-p6',
      nodes: ['tenant', 'p6'],
      kind: 'entity',
      d: 'M100 302 L100 344 L430 344 L430 378 L536 378',
      fullDesc: 'المستأجر ↔ 6.0: بيانات سداد الإيجارات ↔ فواتير الإيجار وإيصالات السداد',
    },

    // External Entity: Nazir / Trustee (5.0, 6.0, 7.0)
    {
      id: 'naz-p5',
      nodes: ['nazir', 'p5'],
      kind: 'entity',
      d: 'M176 414 L194 414 L194 342 L536 342',
      fullDesc: 'الناظر أو الوكيل → 5.0: اعتمادات العقود وشروط التوزيع',
    },
    {
      id: 'naz-p6',
      nodes: ['nazir', 'p6'],
      kind: 'entity',
      d: 'M176 432 L456 432 L456 414 L536 414',
      shortLabel: 'تقارير الغلة والوضع المالي',
      labelX: 318,
      labelY: 428,
      fullDesc: '6.0 → الناظر أو الوكيل: تقارير الغلة والوضع المالي',
    },
    {
      id: 'naz-p7',
      nodes: ['nazir', 'p7'],
      kind: 'entity',
      d: 'M100 462 L100 494 L536 494 L536 468',
      shortLabel: 'إشعارات الطلبات والمصادقات',
      labelX: 318,
      labelY: 492,
      fullDesc: '7.0 → الناظر أو الوكيل: إشعارات الطلبات والمصادقات المعلقة',
    },
  ];

  const activeFlows =
    focus === 'all' ? [] : flows.filter((f) => f.nodes.includes(focus));

  const filterButtons: { id: DfdFocusId; label: string }[] = [
    { id: 'all', label: 'المخطط كاملاً' },
    { id: 'employee', label: 'موظف إدارة الأوقاف' },
    { id: 'tenant', label: 'المستأجر' },
    { id: 'nazir', label: 'الناظر أو الوكيل' },
    { id: 'beneficiary', label: 'المستفيد' },
  ];

  const isNodeHighlighted = (nodeId: DfdFocusId) => {
    if (focus === 'all') return true;
    if (focus === nodeId) return true;
    return activeFlows.some((f) => f.nodes.includes(nodeId));
  };

  return (
    <div className="flex h-full flex-col justify-between gap-2.5">
      {/* Top Bar: Context & Entity Filter */}
      <div className="flex items-center justify-between gap-3 rounded-xl border border-[#0E4D36]/12 bg-[#FAF7F0] px-4 py-2">
        <div className="flex items-center gap-2 text-xs text-[#525B55]">
          <Layers className="h-4 w-4 text-[#0E4D36]" />
          <span className="font-bold text-[#0E4D36]">7 عمليات رئيسية (1.0–7.0)</span>
          <span aria-hidden="true">·</span>
          <span>8 مخازن بيانات (D1–D8)</span>
          <span aria-hidden="true">·</span>
          <span>4 كيانات خارجية (دون مدير نظام)</span>
        </div>

        {!isPrintMode && (
          <div className="flex items-center gap-1">
            {filterButtons.map((btn) => (
              <button
                key={btn.id}
                type="button"
                onClick={() => setFocus(focus === btn.id ? 'all' : btn.id)}
                className={`rounded-md px-2.5 py-1 text-[11px] font-bold transition-colors ${
                  focus === btn.id
                    ? 'bg-[#0E4D36] text-[#FAF7F0]'
                    : 'bg-white text-[#525B55] hover:text-[#0E4D36]'
                }`}
              >
                {btn.label}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Main DFD Level 0 Diagram */}
      <div className="relative flex-1 overflow-hidden rounded-xl border border-[#0E4D36]/15 bg-white p-1.5 shadow-sm">
        <svg
          viewBox="0 0 1340 512"
          className="h-full w-full"
          role="img"
          aria-label="المخطط الصفري لتدفق البيانات للنظام (DFD Level 0)"
        >
          <defs>
            <marker
              id="dfd0-arrow"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#0E4D36" />
            </marker>
            <marker
              id="dfd0-arrow-gold"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6.5"
              markerHeight="6.5"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#C59B3B" />
            </marker>
          </defs>

          {/* Subtle System Boundary Container (DFD Scope without System Admin) */}
          <rect
            x="192"
            y="6"
            width="936"
            height="498"
            rx="16"
            fill="#FAF7F0"
            fillOpacity="0.4"
            stroke="rgba(14,77,54,0.14)"
            strokeDasharray="6 4"
          />

          {/* Step 3: Data Flow Connectors */}
          {flows.map((flow, idx) => {
            const isHighlighted = focus === 'all' || flow.nodes.includes(focus);
            const isFocusedActive = focus !== 'all' && flow.nodes.includes(focus);
            const strokeColor = isFocusedActive
              ? '#C59B3B'
              : flow.kind === 'entity'
                ? '#0E4D36'
                : '#1A7553';

            return (
              <g
                key={flow.id}
                style={{
                  opacity: isHighlighted ? (isFocusedActive ? 1 : 0.78) : 0.12,
                  transition: 'opacity 200ms ease',
                }}
              >
                <motion.path
                  d={flow.d}
                  fill="none"
                  stroke={strokeColor}
                  strokeWidth={isFocusedActive ? 2.2 : 1.35}
                  strokeDasharray={flow.kind === 'inter' ? '4 2' : undefined}
                  markerEnd={isFocusedActive ? 'url(#dfd0-arrow-gold)' : 'url(#dfd0-arrow)'}
                  initial={isPrintMode ? false : { pathLength: 0, opacity: 0 }}
                  animate={
                    step >= 3
                      ? { pathLength: 1, opacity: 1 }
                      : { pathLength: 0, opacity: 0 }
                  }
                  transition={{
                    duration: 0.45,
                    delay: isPrintMode ? 0 : Math.min(0.4, idx * 0.015),
                    ease: EASE_OUT_LUX,
                  }}
                />
                {flow.shortLabel && flow.labelX && flow.labelY && (
                  <motion.g
                    initial={isPrintMode ? false : { opacity: 0 }}
                    animate={{ opacity: step >= 3 ? 1 : 0 }}
                    transition={{ duration: 0.25, delay: isPrintMode ? 0 : 0.2 }}
                  >
                    <rect
                      x={flow.labelX - 58}
                      y={flow.labelY - 8.5}
                      width="116"
                      height="16"
                      rx="3"
                      fill="#FFFFFF"
                      fillOpacity="0.94"
                      stroke={isFocusedActive ? '#C59B3B' : 'rgba(14,77,54,0.15)'}
                      strokeWidth="0.6"
                    />
                    <text
                      x={flow.labelX}
                      y={flow.labelY + 2.5}
                      textAnchor="middle"
                      fill={isFocusedActive ? '#8C6818' : '#323C36'}
                      fontSize="8.8"
                      fontWeight={isFocusedActive ? '700' : '500'}
                      fontFamily="IBM Plex Sans Arabic, sans-serif"
                    >
                      {flow.shortLabel}
                    </text>
                  </motion.g>
                )}
              </g>
            );
          })}

          {/* Step 2: 8 Data Stores (D1..D8) — Open-ended DFD Store Symbols */}
          {stores.map((st, idx) => {
            const highlighted = isNodeHighlighted(st.id);
            const selected = focus === st.id;
            return (
              <motion.g
                key={st.id}
                className="cursor-pointer"
                onClick={() => setFocus(selected ? 'all' : st.id)}
                initial={isPrintMode ? false : { opacity: 0, scale: 0.95 }}
                animate={
                  step >= 2
                    ? { opacity: highlighted ? 1 : 0.22, scale: 1 }
                    : { opacity: 0, scale: 0.95 }
                }
                transition={{
                  duration: 0.35,
                  delay: isPrintMode ? 0 : 0.03 + idx * 0.03,
                  ease: EASE_OUT_LUX,
                }}
              >
                <rect
                  x={st.x}
                  y={st.y}
                  width="165"
                  height="44"
                  rx="4"
                  fill={selected ? '#FFF6DF' : '#EBF5F0'}
                  stroke={selected ? '#C59B3B' : '#0E4D36'}
                  strokeWidth={selected ? 2 : 1.3}
                />
                {/* D-Code Right Compartment (RTL) */}
                <rect
                  x={st.x + 131}
                  y={st.y}
                  width="34"
                  height="44"
                  rx="3"
                  fill="#0E4D36"
                />
                <text
                  x={st.x + 148}
                  y={st.y + 26}
                  textAnchor="middle"
                  fill="#DFC070"
                  fontSize="11"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {st.code}
                </text>
                <text
                  x={st.x + 65}
                  y={st.y + 25}
                  textAnchor="middle"
                  fill="#0E4D36"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="IBM Plex Sans Arabic, sans-serif"
                >
                  {st.title.length > 23 ? `${st.title.slice(0, 22)}..` : st.title}
                </text>
              </motion.g>
            );
          })}

          {/* Step 1: Center Spine — 7 Core Processes (1.0 .. 7.0) */}
          {processes.map((proc, idx) => {
            const highlighted = isNodeHighlighted(proc.id);
            const selected = focus === proc.id;
            return (
              <motion.g
                key={proc.id}
                className="cursor-pointer"
                onClick={() => setFocus(selected ? 'all' : proc.id)}
                initial={isPrintMode ? false : { opacity: 0, y: 8 }}
                animate={
                  step >= 1
                    ? { opacity: highlighted ? 1 : 0.25, y: 0 }
                    : { opacity: 0, y: 8 }
                }
                transition={{
                  duration: 0.36,
                  delay: isPrintMode ? 0 : idx * 0.035,
                  ease: EASE_OUT_LUX,
                }}
              >
                <rect
                  x="536"
                  y={proc.y}
                  width="248"
                  height="50"
                  rx="9"
                  fill={selected ? '#083323' : '#FFFFFF'}
                  stroke={selected ? '#C59B3B' : '#0E4D36'}
                  strokeWidth={selected ? 2.4 : 1.7}
                />
                {/* Process Header / Number Band */}
                <rect
                  x="536"
                  y={proc.y}
                  width="248"
                  height="16"
                  rx="7"
                  fill="#0E4D36"
                />
                <text
                  x="660"
                  y={proc.y + 11.5}
                  textAnchor="middle"
                  fill="#DFC070"
                  fontSize="10"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {proc.num}
                </text>
                <text
                  x="660"
                  y={proc.y + 37}
                  textAnchor="middle"
                  fill={selected ? '#FAF7F0' : '#1A1D1B'}
                  fontSize="11.5"
                  fontWeight="700"
                  fontFamily="Alexandria, sans-serif"
                >
                  {proc.title}
                </text>
              </motion.g>
            );
          })}

          {/* Step 1: 4 External Entities */}
          {externalEntities.map((ent, idx) => {
            const highlighted = isNodeHighlighted(ent.id);
            const selected = focus === ent.id;
            return (
              <motion.g
                key={ent.id}
                className="cursor-pointer"
                onClick={() => setFocus(selected ? 'all' : ent.id)}
                initial={isPrintMode ? false : { opacity: 0, scale: 0.94 }}
                animate={
                  step >= 1
                    ? { opacity: highlighted ? 1 : 0.25, scale: 1 }
                    : { opacity: 0, scale: 0.94 }
                }
                transition={{
                  duration: 0.4,
                  delay: isPrintMode ? 0 : 0.08 + idx * 0.05,
                  ease: EASE_OUT_LUX,
                }}
              >
                <rect
                  x={ent.x}
                  y={ent.y}
                  width={ent.w}
                  height={ent.h}
                  rx="10"
                  fill={selected ? '#0E4D36' : '#FAF7F0'}
                  stroke={selected ? '#C59B3B' : '#0E4D36'}
                  strokeWidth={selected ? 2.4 : 1.8}
                />
                <rect
                  x={ent.x + 6}
                  y={ent.y + 10}
                  width="3.5"
                  height={ent.h - 20}
                  rx="2"
                  fill="#C59B3B"
                />
                <text
                  x={ent.x + ent.w / 2}
                  y={ent.y + ent.h / 2 - 2}
                  textAnchor="middle"
                  fill={selected ? '#FAF7F0' : '#0E4D36'}
                  fontSize="13.5"
                  fontWeight="700"
                  fontFamily="Alexandria, sans-serif"
                >
                  {ent.title}
                </text>
                <text
                  x={ent.x + ent.w / 2}
                  y={ent.y + ent.h / 2 + 16}
                  textAnchor="middle"
                  fill={selected ? '#DFC070' : '#525B55'}
                  fontSize="9.5"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {ent.subtitle}
                </text>
              </motion.g>
            );
          })}
        </svg>
      </div>

      {/* Bottom Legend / Live Flow Inspector */}
      <KeynoteReveal
        show={step >= 2}
        isPrintMode={isPrintMode}
        className="flex items-center justify-between gap-4 rounded-xl border border-[#C59B3B]/35 bg-[#0E4D36] px-5 py-2.5 text-xs text-[#FAF7F0]"
      >
        {focus !== 'all' && activeFlows.length > 0 ? (
          <div className="flex flex-1 flex-wrap items-center gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1.5 font-bold text-[#DFC070]">
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>التدفقات المرتبطة ({activeFlows.length}):</span>
            </span>
            <span className="line-clamp-1 flex-1 text-[#FAF7F0]/90">
              {activeFlows.map((f) => f.fullDesc).join('  ·  ')}
            </span>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap items-center gap-5">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-4 rounded-sm border border-[#DFC070] bg-[#FAF7F0]" />
                <span>كيان خارجي (4 كيانات)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-4 rounded-sm border border-[#DFC070] bg-[#0E4D36]" />
                <span>عملية رئيسية (1.0 – 7.0)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <Database className="h-3.5 w-3.5 text-[#DFC070]" />
                <span>مخزن بيانات (D1 – D8)</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-0.5 w-5 bg-[#DFC070]" />
                <span>تدفق مباشر</span>
              </span>
            </div>
            {!isPrintMode && (
              <span className="inline-flex items-center gap-1.5 text-[#DFC070]">
                <MousePointerClick className="h-3.5 w-3.5" />
                <span>انقر على أي عملية أو مخزن أو كيان لاستعراض تدفقاته</span>
              </span>
            )}
          </>
        )}
      </KeynoteReveal>
    </div>
  );
};
