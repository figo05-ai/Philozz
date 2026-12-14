'use client';

import React from 'react';
import { Info, X } from 'lucide-react';
import { STORAGE_PROVIDER_COMPARISON } from '@/cms/media/mediaStorageProvider';

export interface MediaProviderModalProps {
  isOpen: boolean;
  ownerUid: string;
  onClose: () => void;
}

/** Read-only storage provider matrix and activation readiness panel. */
export function MediaProviderModal({ isOpen, ownerUid, onClose }: MediaProviderModalProps) {
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.75)',
        backdropFilter: 'blur(8px)',
        zIndex: 1100,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        padding: '1.5rem',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        className="admin-card"
        style={{
          width: '100%',
          maxWidth: '850px',
          maxHeight: '90vh',
          overflowY: 'auto',
          backgroundColor: 'var(--color-obsidian-soft, #111116)',
          border: '1px solid var(--color-gold-border, rgba(201, 164, 92, 0.28))',
          borderRadius: '12px',
          padding: '1.5rem',
        }}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
          <div>
            <h3 style={{ margin: 0, fontSize: '1.2rem', color: 'var(--color-ivory, #F6F3EC)' }}>
              Storage Provider Specifications & Activation Readiness
            </h3>
            <p style={{ margin: '0.25rem 0 0', fontSize: '0.8rem', color: 'var(--color-text-dim, #9A9AA8)' }}>
              Phase 16E.0 Architecture Analysis for Direct Vercel-to-Cloud Uploads
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            style={{ background: 'transparent', border: 'none', color: 'var(--color-text-dim, #9A9AA8)', cursor: 'pointer' }}
          >
            <X size={20} />
          </button>
        </div>

        <div
          style={{
            padding: '0.85rem 1rem',
            backgroundColor: 'rgba(201, 164, 92, 0.08)',
            border: '1px solid rgba(201, 164, 92, 0.25)',
            borderRadius: '8px',
            marginBottom: '1.25rem',
            fontSize: '0.82rem',
            color: 'var(--color-ivory, #F6F3EC)',
            display: 'flex',
            gap: '0.75rem',
          }}
        >
          <Info size={18} style={{ color: 'var(--color-gold, #C9A45C)', flexShrink: 0, marginTop: '2px' }} />
          <div>
            <strong>Provider Selection Pending Owner Authorization:</strong> The provider-independent upload architecture
            is fully implemented with short-lived signing endpoints and security validators. Direct uploads will activate
            immediately once provider credentials are added to environment variables (Verified Owner UID: <code>{ownerUid}</code>).
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '1.5rem' }}>
          {STORAGE_PROVIDER_COMPARISON.providers.map((p) => {
            const isRec = p.recommendationStatus === 'recommended';
            const isAlt = p.recommendationStatus === 'alternative';

            return (
              <div
                key={p.id}
                style={{
                  padding: '1rem',
                  borderRadius: '8px',
                  backgroundColor: 'rgba(0, 0, 0, 0.3)',
                  border: isRec
                    ? '1px solid var(--color-gold, #C9A45C)'
                    : isAlt
                    ? '1px solid rgba(96, 165, 250, 0.4)'
                    : '1px solid rgba(255, 255, 255, 0.08)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <span style={{ fontSize: '1rem', fontWeight: 600, color: 'var(--color-ivory, #F6F3EC)' }}>
                      {p.name}
                    </span>
                    <span
                      style={{
                        fontSize: '0.68rem',
                        padding: '0.15rem 0.5rem',
                        borderRadius: '4px',
                        fontWeight: 700,
                        textTransform: 'uppercase',
                        backgroundColor: isRec
                          ? 'rgba(201, 164, 92, 0.2)'
                          : isAlt
                          ? 'rgba(96, 165, 250, 0.2)'
                          : 'rgba(239, 68, 68, 0.2)',
                        color: isRec ? 'var(--color-gold, #C9A45C)' : isAlt ? '#60A5FA' : '#F87171',
                      }}
                    >
                      {p.recommendationStatus === 'recommended'
                        ? 'Recommended'
                        : p.recommendationStatus === 'alternative'
                        ? 'Viable Alternative'
                        : 'Not Recommended for CMS'}
                    </span>
                  </div>
                </div>

                <p style={{ margin: '0 0 0.75rem', fontSize: '0.78rem', color: 'var(--color-text-dim, #9A9AA8)' }}>
                  {p.recommendationReason}
                </p>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.5rem', fontSize: '0.72rem' }}>
                  <div>
                    <strong style={{ color: 'var(--color-ivory, #F6F3EC)' }}>Direct Browser Uploads:</strong>
                    <div style={{ color: 'var(--color-text-dim, #9A9AA8)' }}>{p.directUploads}</div>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--color-ivory, #F6F3EC)' }}>CDN & Optimization:</strong>
                    <div style={{ color: 'var(--color-text-dim, #9A9AA8)' }}>{p.cdnAndOptimization}</div>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--color-ivory, #F6F3EC)' }}>Vercel Compatibility:</strong>
                    <div style={{ color: 'var(--color-text-dim, #9A9AA8)' }}>{p.vercelCompatibility}</div>
                  </div>
                  <div>
                    <strong style={{ color: 'var(--color-ivory, #F6F3EC)' }}>Limits & Costs:</strong>
                    <div style={{ color: 'var(--color-text-dim, #9A9AA8)' }}>{p.limitsAndCosts}</div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
          <button type="button" onClick={onClose} className="admin-btn-primary" style={{ fontSize: '0.82rem' }}>
            Close Provider Matrix
          </button>
        </div>
      </div>
    </div>
  );
}
