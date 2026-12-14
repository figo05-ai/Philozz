import Image from 'next/image';
import { FileText } from 'lucide-react';
import type { MediaAssetEntity, MediaUsageReport } from '@/cms/models/media';

export interface MediaAssetGridCardProps {
  asset: MediaAssetEntity;
  usage?: MediaUsageReport;
  isSelected: boolean;
  onSelect: () => void;
}

/** Cinematic grid card for the media library. */
export function MediaAssetGridCard({ asset, usage, isSelected, onSelect }: MediaAssetGridCardProps) {
  const isImage = asset.mimeType.startsWith('image/');

  return (
    <div
      onClick={onSelect}
      className="admin-card"
      style={{
        padding: 0,
        overflow: 'hidden',
        cursor: 'pointer',
        border: isSelected
          ? '2px solid var(--color-gold, #C9A45C)'
          : '1px solid rgba(255, 255, 255, 0.08)',
        backgroundColor: isSelected ? 'rgba(201, 164, 92, 0.04)' : 'rgba(17, 17, 22, 0.85)',
        transition: 'transform 0.15s ease, border-color 0.15s ease',
      }}
    >
      <div
        style={{
          height: '130px',
          position: 'relative',
          backgroundColor: '#0a0a0d',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
        }}
      >
        {isImage ? (
          <Image
            src={asset.url}
            alt={asset.altText || asset.filename}
            fill
            sizes="220px"
            style={{ objectFit: 'cover' }}
            unoptimized={asset.mimeType === 'image/svg+xml'}
          />
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.35rem' }}>
            <FileText size={38} style={{ color: 'var(--color-gold, #C9A45C)' }} />
            <span
              style={{
                fontSize: '0.62rem',
                fontWeight: 700,
                color: 'var(--color-gold-light, #E4C88A)',
                letterSpacing: '0.05em',
              }}
            >
              PDF DOCUMENT
            </span>
          </div>
        )}

        <div
          style={{
            position: 'absolute',
            top: '6px',
            right: '6px',
            fontSize: '0.65rem',
            padding: '0.15rem 0.45rem',
            borderRadius: '4px',
            backgroundColor: usage?.isInUse ? 'rgba(52, 211, 153, 0.85)' : 'rgba(154, 154, 168, 0.85)',
            color: '#0A0A0D',
            fontWeight: 700,
            boxShadow: '0 2px 4px rgba(0, 0, 0, 0.5)',
          }}
        >
          {usage?.isInUse ? `${usage.references.length} in use` : 'Unused'}
        </div>

        <div
          style={{
            position: 'absolute',
            bottom: '6px',
            left: '6px',
            fontSize: '0.65rem',
            padding: '0.12rem 0.4rem',
            borderRadius: '3px',
            backgroundColor: 'rgba(0, 0, 0, 0.75)',
            color: 'var(--color-gold-light, #E4C88A)',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          {asset.folder}
        </div>
      </div>

      <div style={{ padding: '0.75rem' }}>
        <div
          style={{
            fontSize: '0.8rem',
            fontWeight: 600,
            color: 'var(--color-ivory, #F6F3EC)',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
          }}
          title={asset.originalName}
        >
          {asset.originalName}
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            fontSize: '0.7rem',
            color: 'var(--color-text-dim, #9A9AA8)',
            marginTop: '0.35rem',
          }}
        >
          <span>{(asset.sizeBytes / 1024).toFixed(0)} KB</span>
          {asset.dimensions ? (
            <span style={{ fontFamily: 'monospace' }}>
              {asset.dimensions.width}×{asset.dimensions.height}
            </span>
          ) : (
            <span style={{ color: 'var(--color-gold, #C9A45C)', fontWeight: 600 }}>PDF</span>
          )}
        </div>
      </div>
    </div>
  );
}
