import React from 'react';

/**
 * Visible streaming fallback for all admin routes.
 * With Cache Components enabled, dynamic session checks run after this shell,
 * so visitors never receive an empty HTML document while the admin console loads.
 */
export default function AdminLoading() {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Loading PHILOZZ Admin"
      style={{
        flex: 1,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '1rem',
        padding: '3rem 1.5rem',
        minHeight: '100vh',
        backgroundColor: 'var(--color-obsidian, #0A0A0D)',
        color: 'var(--color-ivory, #F6F3EC)',
        fontFamily: 'var(--font-mono, monospace)',
        fontSize: '0.82rem',
        letterSpacing: '0.12em',
        textTransform: 'uppercase',
      }}
    >
      <span
        aria-hidden="true"
        style={{
          width: '34px',
          height: '34px',
          borderRadius: '50%',
          border: '2px solid rgba(201, 164, 92, 0.22)',
          borderTopColor: '#C9A45C',
          animation: 'admin-loading-spin 0.8s linear infinite',
        }}
      />
      <span style={{ color: '#E4C88A' }}>Loading PHILOZZ Admin Console...</span>
      <style>{`
        @keyframes admin-loading-spin {
          to { transform: rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
