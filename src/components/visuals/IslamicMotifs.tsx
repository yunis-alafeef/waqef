import React from 'react';
import { StoredAsset } from '../../types/presentation';

export const IslamicGeometricLattice: React.FC<{
  variant?: 'light' | 'dark';
  opacity?: number;
}> = ({ variant = 'light', opacity = 0.045 }) => {
  const strokeColor = variant === 'dark' ? '#DFC070' : '#0E4D36';
  const patternId = variant === 'dark' ? 'waqf-geo-dark' : 'waqf-geo-light';

  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      style={{ opacity }}
    >
      <defs>
        <pattern
          id={patternId}
          width="96"
          height="96"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M48 0 L62 34 L96 48 L62 62 L48 96 L34 62 L0 48 L34 34 Z"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.9"
          />
          <rect
            x="24"
            y="24"
            width="48"
            height="48"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.7"
            transform="rotate(45 48 48)"
          />
          <circle
            cx="48"
            cy="48"
            r="14"
            fill="none"
            stroke={strokeColor}
            strokeWidth="0.7"
          />
          <circle cx="48" cy="48" r="2.2" fill={strokeColor} />
        </pattern>
      </defs>
      <rect width="100%" height="100%" fill={`url(#${patternId})`} />
    </svg>
  );
};

export const YemeniArchBorder: React.FC<{
  variant?: 'light' | 'dark';
}> = ({ variant = 'light' }) => {
  const gold = variant === 'dark' ? 'rgba(223, 192, 112, 0.35)' : 'rgba(197, 155, 59, 0.35)';
  return (
    <div className="pointer-events-none absolute inset-4 rounded-xl border" style={{ borderColor: gold }}>
      <div
        className="absolute -top-px right-12 h-[2px] w-24"
        style={{ background: 'linear-gradient(90deg, transparent, #C59B3B, transparent)' }}
      />
      <div
        className="absolute -bottom-px left-12 h-[2px] w-24"
        style={{ background: 'linear-gradient(90deg, transparent, #C59B3B, transparent)' }}
      />
    </div>
  );
};

export const HistoricalWaqfDocumentSVG: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 420 320"
    className={className}
    role="img"
    aria-label="رسم توضيحي لوثيقة وقفية تاريخية"
  >
    <defs>
      <linearGradient id="parchmentGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#FBF6EA" />
        <stop offset="55%" stopColor="#F2E7CF" />
        <stop offset="100%" stopColor="#E6D5B0" />
      </linearGradient>
      <linearGradient id="goldBorderGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#DFC070" />
        <stop offset="50%" stopColor="#B88B2B" />
        <stop offset="100%" stopColor="#DFC070" />
      </linearGradient>
    </defs>

    {/* Paper shadow & base */}
    <rect x="34" y="22" width="352" height="276" rx="8" fill="#083323" fillOpacity="0.12" />
    <rect
      x="28"
      y="16"
      width="352"
      height="276"
      rx="8"
      fill="url(#parchmentGrad)"
      stroke="url(#goldBorderGrad)"
      strokeWidth="1.5"
    />

    {/* Inner manuscript border */}
    <rect
      x="44"
      y="32"
      width="320"
      height="244"
      rx="4"
      fill="none"
      stroke="#0E4D36"
      strokeOpacity="0.35"
      strokeWidth="1"
    />
    <rect
      x="50"
      y="38"
      width="308"
      height="232"
      rx="2"
      fill="none"
      stroke="#C59B3B"
      strokeOpacity="0.55"
      strokeWidth="0.75"
    />

    {/* Ornamental header arch */}
    <path
      d="M135 66 Q204 38 273 66"
      fill="none"
      stroke="#0E4D36"
      strokeWidth="1.4"
      strokeOpacity="0.65"
    />
    <circle cx="204" cy="54" r="4" fill="#C59B3B" />
    <text
      x="204"
      y="84"
      textAnchor="middle"
      fill="#0E4D36"
      fontSize="13"
      fontWeight="700"
      fontFamily="Alexandria, sans-serif"
    >
      نموذج بصيرة / وثيقة وقفية تاريخية
    </text>

    {/* Handwritten-style manuscript lines */}
    <g stroke="#2C302E" strokeOpacity="0.55" strokeLinecap="round">
      <line x1="80" y1="108" x2="328" y2="108" strokeWidth="2.2" />
      <line x1="94" y1="126" x2="328" y2="126" strokeWidth="1.8" />
      <line x1="76" y1="144" x2="328" y2="144" strokeWidth="1.8" />
      <line x1="110" y1="162" x2="328" y2="162" strokeWidth="1.8" />
      <line x1="86" y1="180" x2="328" y2="180" strokeWidth="1.8" />
      <line x1="124" y1="198" x2="328" y2="198" strokeWidth="1.8" />
      <line x1="150" y1="216" x2="328" y2="216" strokeWidth="1.6" />
    </g>

    {/* Archival ink seal */}
    <g transform="translate(106, 224)">
      <circle cx="0" cy="0" r="24" fill="#0E4D36" fillOpacity="0.1" stroke="#0E4D36" strokeWidth="1.4" />
      <circle cx="0" cy="0" r="18" fill="none" stroke="#C59B3B" strokeWidth="1" strokeDasharray="3 2" />
      <text
        x="0"
        y="4"
        textAnchor="middle"
        fill="#0E4D36"
        fontSize="9"
        fontWeight="700"
        fontFamily="Alexandria, sans-serif"
      >
        توثيق وقفي
      </text>
    </g>
  </svg>
);

export const YemeniPropertyArchSVG: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 420 300"
    className={className}
    role="img"
    aria-label="رسم معماري توضيحي لعقار وقفي يمني"
  >
    <defs>
      <linearGradient id="skyIvory" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#FAF7F0" />
        <stop offset="100%" stopColor="#EDE4D3" />
      </linearGradient>
    </defs>
    <rect width="420" height="300" rx="10" fill="url(#skyIvory)" />

    {/* Mountain backdrop inspired by Ibb highlands */}
    <path
      d="M0 225 L75 168 L145 202 L228 148 L315 194 L420 154 L420 300 L0 300 Z"
      fill="#0E4D36"
      fillOpacity="0.09"
    />
    <path
      d="M0 245 L105 205 L195 230 L290 190 L420 222 L420 300 L0 300 Z"
      fill="#1A7553"
      fillOpacity="0.12"
    />

    {/* Traditional Yemeni building */}
    <g transform="translate(116, 70)">
      <rect x="18" y="34" width="152" height="148" rx="3" fill="#FFFFFF" stroke="#0E4D36" strokeWidth="1.5" />
      <rect x="12" y="26" width="164" height="12" rx="2" fill="#0E4D36" />
      <line x1="18" y1="78" x2="170" y2="78" stroke="#C59B3B" strokeWidth="1.2" />
      <line x1="18" y1="126" x2="170" y2="126" stroke="#C59B3B" strokeWidth="1.2" />

      {/* Qamariya arches */}
      {[42, 94, 146].map((cx) => (
        <g key={cx}>
          <path
            d={`M${cx - 14} 68 L${cx - 14} 54 A14 14 0 0 1 ${cx + 14} 54 L${cx + 14} 68 Z`}
            fill="#0E4D36"
            fillOpacity="0.12"
            stroke="#0E4D36"
            strokeWidth="1.1"
          />
          <path
            d={`M${cx - 10} 54 A10 10 0 0 1 ${cx + 10} 54`}
            fill="none"
            stroke="#C59B3B"
            strokeWidth="1.1"
          />
        </g>
      ))}

      {[42, 94, 146].map((cx) => (
        <rect
          key={`w2-${cx}`}
          x={cx - 12}
          y="92"
          width="24"
          height="24"
          rx="2"
          fill="#FAF7F0"
          stroke="#0E4D36"
          strokeWidth="1.1"
        />
      ))}

      {/* Main arched wooden door */}
      <path
        d="M78 182 L78 148 A16 16 0 0 1 110 148 L110 182 Z"
        fill="#0E4D36"
        stroke="#C59B3B"
        strokeWidth="1.4"
      />
    </g>
  </svg>
);

export const YemenIbbMap3D: React.FC<{
  variant?: 'dark' | 'light';
  className?: string;
}> = ({ variant = 'dark', className = 'w-full h-full' }) => {
  const isDark = variant === 'dark';
  const baseFill = isDark ? '#0D432F' : '#EAE3D2';
  const baseStroke = isDark ? 'rgba(223, 192, 112, 0.35)' : 'rgba(14, 77, 54, 0.28)';
  const gridStroke = isDark ? 'rgba(223, 192, 112, 0.12)' : 'rgba(14, 77, 54, 0.08)';
  const labelColor = isDark ? '#FAF7F0' : '#0E4D36';

  return (
    <svg
      viewBox="0 0 540 380"
      className={className}
      role="img"
      aria-label="خريطة الجمهورية اليمنية مع إبراز محافظة إب"
    >
      <defs>
        <linearGradient id="ibbHighlightGrad" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#238E66" />
          <stop offset="100%" stopColor="#0E4D36" />
        </linearGradient>
        <filter id="ibbGlow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="8" stdDeviation="10" floodColor="#C59B3B" floodOpacity="0.35" />
        </filter>
      </defs>

      {/* Topographic perspective grid */}
      <g stroke={gridStroke} strokeWidth="0.8">
        {[60, 120, 180, 240, 300].map((y) => (
          <line key={`h-${y}`} x1="30" y1={y} x2="510" y2={y} />
        ))}
        {[80, 160, 240, 320, 400, 480].map((x) => (
          <line key={`v-${x}`} x1={x} y1="30" x2={x} y2="350" />
        ))}
      </g>

      {/* 3D Extruded Yemen Silhouette (Shadow Layer) */}
      <path
        d="M72 288 L58 242 L64 185 L84 135 L118 106 L168 95 L235 84 L318 68 L412 46 L464 62 L478 106 L444 152 L392 182 L338 206 L278 232 L212 260 L146 286 L102 298 Z"
        transform="translate(0, 14)"
        fill={isDark ? '#041C13' : '#C8BEA7'}
        fillOpacity="0.65"
      />

      {/* Main Yemen Geographic Body */}
      <path
        d="M72 288 L58 242 L64 185 L84 135 L118 106 L168 95 L235 84 L318 68 L412 46 L464 62 L478 106 L444 152 L392 182 L338 206 L278 232 L212 260 L146 286 L102 298 Z"
        fill={baseFill}
        stroke={baseStroke}
        strokeWidth="1.6"
      />

      {/* Subtle internal governorate contour lines */}
      <path
        d="M140 105 Q155 160 142 225 M215 92 Q225 165 212 248 M305 76 Q315 145 292 215 M390 56 Q395 120 375 182"
        fill="none"
        stroke={baseStroke}
        strokeWidth="0.9"
        strokeDasharray="4 4"
      />

      {/* Elevated 3D Highlight of Ibb Governorate */}
      <g filter="url(#ibbGlow)">
        <path
          d="M104 206 L124 192 L148 198 L156 220 L144 238 L118 242 L100 226 Z"
          transform="translate(0, 5)"
          fill="#8E6B20"
        />
        <path
          d="M104 206 L124 192 L148 198 L156 220 L144 238 L118 242 L100 226 Z"
          fill="url(#ibbHighlightGrad)"
          stroke="#DFC070"
          strokeWidth="2"
        />
      </g>

      {/* Pulse / Focus Rings around Ibb */}
      <circle
        cx="128"
        cy="216"
        r="34"
        fill="none"
        stroke="#DFC070"
        strokeWidth="1"
        strokeOpacity="0.65"
        strokeDasharray="4 3"
      />
      <circle
        cx="128"
        cy="216"
        r="52"
        fill="none"
        stroke="#DFC070"
        strokeWidth="0.8"
        strokeOpacity="0.3"
      />
      <circle cx="128" cy="216" r="5" fill="#DFC070" />

      {/* Callout Line & Label for Ibb Governorate */}
      <polyline
        points="128,216 172,158 248,158"
        fill="none"
        stroke="#DFC070"
        strokeWidth="1.5"
      />
      <circle cx="248" cy="158" r="3" fill="#DFC070" />

      <text
        x="258"
        y="153"
        fill={labelColor}
        fontSize="16"
        fontWeight="700"
        fontFamily="Alexandria, sans-serif"
      >
        محافظة إب
      </text>
      <text
        x="258"
        y="174"
        fill="#DFC070"
        fontSize="12"
        fontWeight="500"
        fontFamily="IBM Plex Sans Arabic, sans-serif"
      >
        النطاق الجغرافي ونموذج الدراسة
      </text>

      {/* Compass Rose */}
      <g transform="translate(465, 295)" stroke={baseStroke} fill="none">
        <circle cx="0" cy="0" r="22" strokeWidth="1" />
        <path d="M0 -18 L4 -4 L18 0 L4 4 L0 18 L-4 4 L-18 0 L-4 -4 Z" fill="#C59B3B" fillOpacity="0.45" />
        <text
          x="0"
          y="-26"
          textAnchor="middle"
          fill="#C59B3B"
          fontSize="10"
          fontWeight="600"
          stroke="none"
        >
          ش
        </text>
      </g>
    </svg>
  );
};

export const IbbParcelMapSVG: React.FC<{ className?: string }> = ({
  className = 'w-full h-full',
}) => (
  <svg
    viewBox="0 0 460 320"
    className={className}
    role="img"
    aria-label="رسم مفاهيمي توضيحي لإسقاط عقار وقفي ضمن GIS"
  >
    <rect width="460" height="320" rx="10" fill="#F4F1E8" stroke="#D8CFB9" strokeWidth="1" />

    {/* Topographic contours */}
    <g fill="none" stroke="#0E4D36" strokeOpacity="0.12" strokeWidth="1">
      <path d="M20 70 Q130 40 240 85 T440 60" />
      <path d="M10 130 Q140 100 250 145 T450 120" />
      <path d="M20 200 Q150 165 265 210 T440 185" />
      <path d="M15 265 Q160 235 280 275 T445 250" />
    </g>

    {/* Conceptual streets */}
    <path
      d="M40 280 L165 185 L295 160 L430 85"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="12"
      strokeLinecap="round"
    />
    <path
      d="M40 280 L165 185 L295 160 L430 85"
      fill="none"
      stroke="#C59B3B"
      strokeOpacity="0.4"
      strokeWidth="1"
      strokeDasharray="6 4"
    />
    <path
      d="M120 35 L190 175 L245 295"
      fill="none"
      stroke="#FFFFFF"
      strokeWidth="8"
      strokeLinecap="round"
    />

    {/* Illustrative Conceptual Parcel Polygon */}
    <polygon
      points="195,92 315,78 340,152 224,174"
      fill="#0E4D36"
      fillOpacity="0.2"
      stroke="#0E4D36"
      strokeWidth="2.4"
      strokeDasharray="6 3"
    />

    {/* Vertex Coordinate Pins */}
    {[
      { x: 195, y: 92, label: 'نقطة أ' },
      { x: 315, y: 78, label: 'نقطة ب' },
      { x: 340, y: 152, label: 'نقطة ج' },
      { x: 224, y: 174, label: 'نقطة د' },
    ].map((pt) => (
      <g key={pt.label}>
        <circle cx={pt.x} cy={pt.y} r="5.5" fill="#C59B3B" stroke="#FFFFFF" strokeWidth="1.5" />
      </g>
    ))}

    {/* Center Marker */}
    <circle cx="268" cy="124" r="10" fill="#0E4D36" stroke="#DFC070" strokeWidth="2" />
    <circle cx="268" cy="124" r="3" fill="#FAF7F0" />

    <text
      x="268"
      y="206"
      textAnchor="middle"
      fill="#0E4D36"
      fontSize="13"
      fontWeight="700"
      fontFamily="Alexandria, sans-serif"
    >
      حدود ومساحة توضيحية افتراضية (GIS / PostGIS)
    </text>
    <text
      x="268"
      y="226"
      textAnchor="middle"
      fill="#525B55"
      fontSize="11"
      fontFamily="IBM Plex Sans Arabic, sans-serif"
    >
      مثال مفاهيمي لربط الأصل الوقفي بالإحداثيات والوثيقة
    </text>
  </svg>
);

export const SlideAssetImage: React.FC<{
  asset?: StoredAsset;
  alt: string;
  fallback: React.ReactNode;
  className?: string;
  imgClassName?: string;
}> = ({ asset, alt, fallback, className = '', imgClassName = 'h-full w-full object-cover' }) => {
  if (asset?.dataUrl) {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <img
          src={asset.dataUrl}
          alt={alt}
          referrerPolicy="no-referrer"
          className={imgClassName}
        />
      </div>
    );
  }
  return <div className={className}>{fallback}</div>;
};
