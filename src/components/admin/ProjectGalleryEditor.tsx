'use client';

import React from 'react';
import { Image as ImageIcon, Plus, Trash2 } from 'lucide-react';
import { MediaPickerModal } from '@/components/admin/MediaPickerModal';

export interface ProjectGalleryEditorProps {
  galleryImages: string[];
  newGalleryUrl: string;
  onNewGalleryUrlChange: (value: string) => void;
  onAdd: (url: string) => void;
  onRemove: (index: number) => void;
  isPickerOpen: boolean;
  onOpenPicker: () => void;
  onClosePicker: () => void;
}

/** Screenshot gallery editor used by the project case-study form. */
export function ProjectGalleryEditor({
  galleryImages,
  newGalleryUrl,
  onNewGalleryUrlChange,
  onAdd,
  onRemove,
  isPickerOpen,
  onOpenPicker,
  onClosePicker,
}: ProjectGalleryEditorProps) {
  return (
    <div className="admin-card">
      <div className="admin-card-header">
        <div>
          <h2 className="admin-card-title">
            <ImageIcon size={18} style={{ color: 'var(--color-gold)' }} />
            <span>Project Showcase Gallery (Screenshots)</span>
          </h2>
          <p className="admin-card-subtitle">
            Upload or attach high-resolution screenshots, dashboards, and architecture visuals displayed on the case study page
          </p>
        </div>
        <button
          type="button"
          className="admin-btn admin-btn-secondary"
          onClick={onOpenPicker}
          style={{ fontSize: '0.8rem', padding: '0.45rem 0.9rem' }}
        >
          <Plus size={14} />
          <span>Select from Media Library</span>
        </button>
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', marginBottom: '1.5rem', flexWrap: 'wrap' }}>
        <input
          type="text"
          className="admin-form-input"
          value={newGalleryUrl}
          onChange={(e) => onNewGalleryUrlChange(e.target.value)}
          placeholder="Or paste screenshot URL or path (e.g. /images/projects/screen1.png)..."
          style={{ flex: 1, minWidth: '260px' }}
          onKeyDown={(e) => {
            if (e.key === 'Enter') {
              e.preventDefault();
              onAdd(newGalleryUrl);
            }
          }}
        />
        <button
          type="button"
          className="admin-btn admin-btn-secondary"
          onClick={() => onAdd(newGalleryUrl)}
          disabled={!newGalleryUrl.trim()}
        >
          <Plus size={14} />
          <span>Add Screenshot</span>
        </button>
      </div>

      {galleryImages.length > 0 ? (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))',
            gap: '1.25rem',
          }}
        >
          {galleryImages.map((src, idx) => (
            <div
              key={src + idx}
              style={{
                position: 'relative',
                borderRadius: '10px',
                overflow: 'hidden',
                border: '1px solid var(--color-gold-border)',
                backgroundColor: '#0D0E13',
                boxShadow: '0 4px 16px rgba(0,0,0,0.4)',
              }}
            >
              <div style={{ width: '100%', height: '140px', position: 'relative' }}>
                <img
                  src={src}
                  alt={`Screenshot ${idx + 1}`}
                  style={{ width: '100%', height: '100%', objectFit: 'cover' }}
                />
                <span
                  style={{
                    position: 'absolute',
                    top: '6px',
                    left: '6px',
                    fontFamily: 'var(--font-mono)',
                    fontSize: '0.68rem',
                    fontWeight: 700,
                    color: 'var(--color-gold-light)',
                    background: 'rgba(10, 10, 13, 0.85)',
                    padding: '2px 6px',
                    borderRadius: '4px',
                  }}
                >
                  #{idx + 1}
                </span>
                <button
                  type="button"
                  onClick={() => onRemove(idx)}
                  title="Remove Screenshot"
                  style={{
                    position: 'absolute',
                    top: '6px',
                    right: '6px',
                    background: 'rgba(239, 68, 68, 0.9)',
                    border: 'none',
                    borderRadius: '50%',
                    width: '26px',
                    height: '26px',
                    color: '#FFF',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    cursor: 'pointer',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.5)',
                  }}
                >
                  <Trash2 size={13} />
                </button>
              </div>
              <div style={{ padding: '0.6rem 0.75rem', fontSize: '0.72rem', fontFamily: 'var(--font-mono)', color: 'var(--color-text-dim)', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                {src}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div
          style={{
            padding: '2.5rem 1.5rem',
            textAlign: 'center',
            borderRadius: '8px',
            border: '1px dashed var(--color-gold-border)',
            backgroundColor: 'rgba(201, 164, 92, 0.03)',
          }}
        >
          <ImageIcon size={32} style={{ color: 'var(--color-gold-muted)', margin: '0 auto 0.75rem' }} />
          <div style={{ color: 'var(--color-ivory)', fontWeight: 600, fontSize: '0.95rem', marginBottom: '0.35rem' }}>
            No Screenshots Added Yet
          </div>
          <p style={{ color: 'var(--color-text-dim)', fontSize: '0.85rem', maxWidth: '45ch', margin: '0 auto 1.25rem' }}>
            Add production screenshots, admin panels, or architecture graphs to display in the case study gallery.
          </p>
          <button
            type="button"
            className="admin-btn admin-btn-secondary"
            onClick={onOpenPicker}
            style={{ fontSize: '0.85rem' }}
          >
            <Plus size={14} />
            <span>Browse Media Library</span>
          </button>
        </div>
      )}

      <MediaPickerModal
        isOpen={isPickerOpen}
        onClose={onClosePicker}
        onSelect={(asset) => {
          onAdd(asset.url);
          onClosePicker();
        }}
        folderFilter="projects"
        mimePrefix="image/"
      />
    </div>
  );
}
