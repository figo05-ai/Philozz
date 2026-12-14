import Image from 'next/image';
import { FileText } from 'lucide-react';
import type { MediaAssetEntity, MediaUsageReport } from '@/cms/models/media';

export interface MediaAssetTableRowProps {
  asset: MediaAssetEntity;
  usage?: MediaUsageReport;
  isSelected: boolean;
  onSelect: () => void;
}

/** Structured table row for the media library. */
export function MediaAssetTableRow({ asset, usage, isSelected, onSelect }: MediaAssetTableRowProps) {
  const isImage = asset.mimeType.startsWith('image/');

  return (
    <tr
      onClick={onSelect}
      style={{
        cursor: 'pointer',
        backgroundColor: isSelected ? 'rgba(201, 164, 92, 0.08)' : undefined,
      }}
    >
      <td>
        <div
          style={{
            width: '40px',
            height: '40px',
            position: 'relative',
            borderRadius: '4px',
            overflow: 'hidden',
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
              sizes="50px"
              style={{ objectFit: 'cover' }}
              unoptimized={asset.mimeType === 'image/svg+xml'}
            />
          ) : (
            <FileText size={24} style={{ color: 'var(--color-gold, #C9A45C)' }} />
          )}
        </div>
      </td>
      <td>
        <div style={{ fontWeight: 600, color: 'var(--color-ivory, #F6F3EC)', fontSize: '0.84rem' }}>
          {asset.originalName}
        </div>
        <div style={{ fontSize: '0.72rem', color: 'var(--color-text-dim, #9A9AA8)' }}>
          {asset.altText || 'No alt text'}
        </div>
      </td>
      <td>
        <span className="admin-slug-pill">{asset.folder}</span>
      </td>
      <td>
        <div style={{ fontSize: '0.74rem', color: 'var(--color-text-dim, #9A9AA8)' }}>
          <div>{asset.mimeType}</div>
          {asset.dimensions ? (
            <div style={{ fontFamily: 'monospace', color: 'var(--color-gold-light, #E4C88A)' }}>
              {asset.dimensions.width} × {asset.dimensions.height}
            </div>
          ) : asset.mimeType === 'application/pdf' ? (
            <div style={{ color: 'var(--color-gold, #C9A45C)', fontWeight: 600 }}>PDF Document</div>
          ) : null}
        </div>
      </td>
      <td>
        <span style={{ fontSize: '0.76rem', fontFamily: 'monospace' }}>
          {(asset.sizeBytes / 1024).toFixed(1)} KB
        </span>
      </td>
      <td>
        {usage?.isInUse ? (
          <span
            style={{
              fontSize: '0.72rem',
              padding: '0.2rem 0.5rem',
              borderRadius: '4px',
              backgroundColor: 'rgba(52, 211, 153, 0.15)',
              color: '#34D399',
              fontWeight: 600,
            }}
          >
            {usage.references.length} reference{usage.references.length === 1 ? '' : 's'}
          </span>
        ) : (
          <span
            style={{
              fontSize: '0.72rem',
              padding: '0.2rem 0.5rem',
              borderRadius: '4px',
              backgroundColor: 'rgba(255, 255, 255, 0.05)',
              color: 'var(--color-text-dim, #9A9AA8)',
            }}
          >
            Unused
          </span>
        )}
      </td>
      <td>
        <span
          style={{
            fontSize: '0.7rem',
            padding: '0.15rem 0.45rem',
            borderRadius: '3px',
            backgroundColor: 'rgba(201, 164, 92, 0.1)',
            color: 'var(--color-gold, #C9A45C)',
            textTransform: 'uppercase',
            fontWeight: 600,
          }}
        >
          {asset.provider}
        </span>
      </td>
    </tr>
  );
}
