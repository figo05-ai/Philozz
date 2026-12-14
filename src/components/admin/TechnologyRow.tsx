import React from 'react';
import { AlertCircle, Archive, ChevronDown, ChevronUp, Edit3, RefreshCw, Trash2 } from 'lucide-react';
import type { TechnologyEntity } from '@/cms/models/technology';
import { getTechLogo } from '@/components/TechLogos';

export interface TechnologyRowProps {
  tech: TechnologyEntity;
  index: number;
  total: number;
  slotIdx: number | null;
  onMoveUp: () => void;
  onMoveDown: () => void;
  onEdit: () => void;
  onArchive: () => void;
  onRestore: () => void;
  onDelete: () => void;
}

/** One technology row in the admin catalog. */
export function TechnologyRow({
  tech,
  index,
  total,
  slotIdx,
  onMoveUp,
  onMoveDown,
  onEdit,
  onArchive,
  onRestore,
  onDelete,
}: TechnologyRowProps) {
  const Logo = tech.logoKey ? getTechLogo(tech.logoKey) : null;
  const isOccupyingOrbit = slotIdx !== null;
  const isFirst = index === 0;
  const isLast = index === total - 1;

  return (
    <div
      style={{
        padding: '0.85rem 1rem',
        borderRadius: '6px',
        backgroundColor: 'rgba(255, 255, 255, 0.02)',
        border: '1px solid rgba(255, 255, 255, 0.06)',
        display: 'flex',
        flexWrap: 'wrap',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: '0.85rem',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.85rem' }}>
        <div
          style={{
            width: '36px',
            height: '36px',
            borderRadius: '6px',
            backgroundColor: 'rgba(0, 0, 0, 0.4)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            flexShrink: 0,
          }}
        >
          {Logo ? React.createElement(Logo, { size: 20 }) : <AlertCircle size={16} color="#EF4444" />}
        </div>

        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
            <span style={{ fontSize: '0.92rem', fontWeight: 600, color: 'var(--color-ivory, #F6F3EC)' }}>
              {tech.name}
            </span>
            <span
              style={{
                fontSize: '0.68rem',
                padding: '0.1rem 0.45rem',
                borderRadius: '4px',
                fontWeight: 600,
                backgroundColor:
                  tech.status === 'published'
                    ? 'rgba(16, 185, 129, 0.12)'
                    : tech.status === 'draft'
                    ? 'rgba(234, 179, 8, 0.12)'
                    : 'rgba(239, 68, 68, 0.12)',
                color:
                  tech.status === 'published'
                    ? '#10B981'
                    : tech.status === 'draft'
                    ? '#EAB308'
                    : '#EF4444',
              }}
            >
              {tech.status}
            </span>

            {isOccupyingOrbit && (
              <span
                style={{
                  fontSize: '0.68rem',
                  padding: '0.1rem 0.45rem',
                  borderRadius: '4px',
                  fontWeight: 600,
                  backgroundColor: 'rgba(201, 164, 92, 0.15)',
                  color: 'var(--color-gold, #C9A45C)',
                  border: '1px solid rgba(201, 164, 92, 0.3)',
                }}
              >
                Orbit Slot {slotIdx}
              </span>
            )}
          </div>

          <div style={{ fontSize: '0.75rem', color: 'var(--color-text-dim, #9A9AA8)', marginTop: '0.15rem' }}>
            <span style={{ color: 'var(--color-gold-light, #E4C88A)' }}>{tech.category}</span> • {tech.role}
          </div>
        </div>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <button
          type="button"
          onClick={onMoveUp}
          disabled={isFirst}
          title="Move up"
          style={{
            padding: '0.3rem',
            borderRadius: '4px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backgroundColor: 'transparent',
            color: isFirst ? 'rgba(255,255,255,0.2)' : 'var(--color-ivory, #F6F3EC)',
            cursor: isFirst ? 'not-allowed' : 'pointer',
          }}
        >
          <ChevronUp size={13} />
        </button>
        <button
          type="button"
          onClick={onMoveDown}
          disabled={isLast}
          title="Move down"
          style={{
            padding: '0.3rem',
            borderRadius: '4px',
            border: '1px solid rgba(255, 255, 255, 0.1)',
            backgroundColor: 'transparent',
            color: isLast ? 'rgba(255,255,255,0.2)' : 'var(--color-ivory, #F6F3EC)',
            cursor: isLast ? 'not-allowed' : 'pointer',
          }}
        >
          <ChevronDown size={13} />
        </button>

        <button
          type="button"
          onClick={onEdit}
          title="Edit technology"
          style={{
            padding: '0.35rem 0.65rem',
            borderRadius: '4px',
            border: '1px solid rgba(201, 164, 92, 0.3)',
            backgroundColor: 'rgba(201, 164, 92, 0.08)',
            color: 'var(--color-gold, #C9A45C)',
            fontSize: '0.78rem',
            display: 'flex',
            alignItems: 'center',
            gap: '0.3rem',
            cursor: 'pointer',
          }}
        >
          <Edit3 size={13} />
          <span>Edit</span>
        </button>

        {tech.status === 'archived' ? (
          <button
            type="button"
            onClick={onRestore}
            title="Restore technology"
            style={{
              padding: '0.35rem 0.65rem',
              borderRadius: '4px',
              border: '1px solid rgba(16, 185, 129, 0.3)',
              backgroundColor: 'rgba(16, 185, 129, 0.08)',
              color: '#10B981',
              fontSize: '0.78rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              cursor: 'pointer',
            }}
          >
            <RefreshCw size={13} />
            <span>Restore</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onArchive}
            disabled={isOccupyingOrbit}
            title={
              isOccupyingOrbit
                ? 'Cannot archive technology while it occupies an active Orbit slot'
                : 'Archive technology'
            }
            style={{
              padding: '0.35rem 0.65rem',
              borderRadius: '4px',
              border: '1px solid rgba(234, 179, 8, 0.3)',
              backgroundColor: 'rgba(234, 179, 8, 0.08)',
              color: isOccupyingOrbit ? 'rgba(234, 179, 8, 0.4)' : '#EAB308',
              fontSize: '0.78rem',
              display: 'flex',
              alignItems: 'center',
              gap: '0.3rem',
              cursor: isOccupyingOrbit ? 'not-allowed' : 'pointer',
            }}
          >
            <Archive size={13} />
            <span>Archive</span>
          </button>
        )}

        <button
          type="button"
          onClick={onDelete}
          disabled={isOccupyingOrbit}
          title={
            isOccupyingOrbit
              ? 'Cannot delete technology while it occupies an active Orbit slot'
              : 'Delete technology'
          }
          style={{
            padding: '0.35rem 0.55rem',
            borderRadius: '4px',
            border: '1px solid rgba(239, 68, 68, 0.3)',
            backgroundColor: 'rgba(239, 68, 68, 0.08)',
            color: isOccupyingOrbit ? 'rgba(239, 68, 68, 0.4)' : '#EF4444',
            cursor: isOccupyingOrbit ? 'not-allowed' : 'pointer',
          }}
        >
          <Trash2 size={13} />
        </button>
      </div>
    </div>
  );
}
