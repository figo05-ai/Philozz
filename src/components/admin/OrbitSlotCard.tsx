import React from 'react';
import { AlertCircle } from 'lucide-react';
import type { TechnologyEntity } from '@/cms/models/technology';
import { getTechLogo } from '@/components/TechLogos';

export interface OrbitSlotGeometry {
  x: number;
  y: number;
  label: string;
}

export interface OrbitSlotCardProps {
  slotIdx: number;
  geo: OrbitSlotGeometry;
  assignedId: string;
  assignedTech?: TechnologyEntity;
  technologies: TechnologyEntity[];
  isDuplicate: boolean;
  onAssign: (slotIdx: number, technologyId: string) => void;
}

/** One editable slot in the homepage technology orbit. */
export function OrbitSlotCard({
  slotIdx,
  geo,
  assignedId,
  assignedTech,
  technologies,
  isDuplicate,
  onAssign,
}: OrbitSlotCardProps) {
  const Logo = assignedTech?.logoKey ? getTechLogo(assignedTech.logoKey) : null;

  return (
    <div
      style={{
        padding: '0.85rem',
        borderRadius: '8px',
        backgroundColor: 'rgba(255, 255, 255, 0.03)',
        border: isDuplicate
          ? '1px solid rgba(239, 68, 68, 0.5)'
          : '1px solid rgba(201, 164, 92, 0.2)',
        display: 'flex',
        flexDirection: 'column',
        gap: '0.65rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span
          style={{
            fontSize: '0.75rem',
            fontWeight: 700,
            color: 'var(--color-gold, #C9A45C)',
            letterSpacing: '0.05em',
          }}
        >
          SLOT {slotIdx}
        </span>
        <span
          style={{
            fontSize: '0.68rem',
            padding: '0.15rem 0.4rem',
            borderRadius: '3px',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            color: 'var(--color-text-dim, #9A9AA8)',
            fontFamily: 'monospace',
          }}
        >
          x: {geo.x} / y: {geo.y}
        </span>
      </div>

      <div style={{ fontSize: '0.72rem', color: 'var(--color-text-dim, #9A9AA8)' }}>
        Geometry Role: <strong style={{ color: 'var(--color-ivory, #F6F3EC)' }}>{geo.label}</strong>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
        <div
          style={{
            width: '32px',
            height: '32px',
            flexShrink: 0,
            borderRadius: '6px',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          {Logo ? React.createElement(Logo, { size: 18 }) : <AlertCircle size={14} color="#EF4444" />}
        </div>

        <select
          value={assignedId}
          onChange={(e) => onAssign(slotIdx, e.target.value)}
          className="admin-input"
          style={{
            padding: '0.4rem 0.6rem',
            fontSize: '0.82rem',
            width: '100%',
          }}
        >
          {technologies
            .filter((t) => t.status === 'published')
            .map((t) => (
              <option key={t.id} value={t.id}>
                {t.name} ({t.category})
              </option>
            ))}
        </select>
      </div>

      {assignedTech && (
        <div style={{ fontSize: '0.7rem', color: 'var(--color-text-dim, #9A9AA8)', lineHeight: 1.3 }}>
          Role: {assignedTech.role}
        </div>
      )}
    </div>
  );
}
