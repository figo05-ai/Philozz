'use client';

import React from 'react';
import { Sparkles } from 'lucide-react';
import { MediaField } from '@/components/admin/MediaField';

export interface ProjectMediaSeoSectionProps {
  coverImageUrl: string;
  thumbnailUrl: string;
  onCoverChange: (value: string) => void;
  ogImageUrl: string;
  onOgImageChange: (value: string) => void;
  seoTitle: string;
  onSeoTitleChange: (value: string) => void;
  seoDescription: string;
  onSeoDescriptionChange: (value: string) => void;
}

/** Cover/OG imagery and search metadata for a project case study. */
export function ProjectMediaSeoSection({
  coverImageUrl,
  thumbnailUrl,
  onCoverChange,
  ogImageUrl,
  onOgImageChange,
  seoTitle,
  onSeoTitleChange,
  seoDescription,
  onSeoDescriptionChange,
}: ProjectMediaSeoSectionProps) {
  return (
    <div className="admin-card">
      <div className="admin-card-header">
        <div>
          <h2 className="admin-card-title">
            <Sparkles size={18} style={{ color: 'var(--color-gold)' }} />
            <span>Media & SEO Metadata</span>
          </h2>
          <p className="admin-card-subtitle">Cover imagery paths and search engine meta configuration</p>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
        <div>
          <MediaField
            id="field-cover-url"
            label="Project Card Cover Image (Image Path / URL)"
            value={coverImageUrl || thumbnailUrl}
            onChange={onCoverChange}
            placeholder="/images/projects/project-cover.webp"
            folder="projects"
            description="Displayed at the top of the project card on homepage and archive"
          />
          {(coverImageUrl || thumbnailUrl) && (
            <div
              style={{
                marginTop: '0.75rem',
                borderRadius: '8px',
                overflow: 'hidden',
                border: '1px solid var(--color-gold-border)',
                maxWidth: '240px',
                maxHeight: '135px',
                position: 'relative',
                backgroundColor: '#0A0A0D',
              }}
            >
              <img
                src={coverImageUrl || thumbnailUrl}
                alt="Cover Preview"
                style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
              />
              <span
                style={{
                  position: 'absolute',
                  bottom: '4px',
                  right: '6px',
                  fontSize: '0.65rem',
                  fontFamily: 'var(--font-mono)',
                  color: 'var(--color-gold-light)',
                  background: 'rgba(10, 10, 13, 0.8)',
                  padding: '2px 6px',
                  borderRadius: '4px',
                }}
              >
                Card Cover Preview
              </span>
            </div>
          )}
        </div>

        <MediaField
          id="field-og-url"
          label="OpenGraph Social Card Image Path / URL"
          value={ogImageUrl}
          onChange={onOgImageChange}
          placeholder="/images/projects/orchestrator-og.webp"
          folder="projects"
        />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.25rem' }}>
        <div className="admin-form-group">
          <label htmlFor="field-seo-title" className="admin-form-label">
            Custom SEO Meta Title (Optional)
          </label>
          <input
            id="field-seo-title"
            type="text"
            className="admin-form-input"
            value={seoTitle}
            onChange={(e) => onSeoTitleChange(e.target.value)}
            placeholder="Defaults to: Title — Case Study // PHILOZZ"
          />
        </div>

        <div className="admin-form-group">
          <label htmlFor="field-seo-desc" className="admin-form-label">
            Custom SEO Meta Description (Optional)
          </label>
          <input
            id="field-seo-desc"
            type="text"
            className="admin-form-input"
            value={seoDescription}
            onChange={(e) => onSeoDescriptionChange(e.target.value)}
            placeholder="Defaults to project summary"
          />
        </div>
      </div>
    </div>
  );
}
