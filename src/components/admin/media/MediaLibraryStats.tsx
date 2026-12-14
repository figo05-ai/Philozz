export interface MediaLibraryStatsProps {
  count: number;
  totalMb: string;
  inUseCount: number;
  unusedCount: number;
}

/** Presentational summary cards for the media library workspace. */
export function MediaLibraryStats({ count, totalMb, inUseCount, unusedCount }: MediaLibraryStatsProps) {
  return (
    <div
      className="admin-stat-grid"
      style={{
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
        gap: '1rem',
        marginBottom: '1.5rem',
      }}
    >
      <div className="admin-stat-card">
        <div className="admin-stat-label">Total Managed Assets</div>
        <div className="admin-stat-value" style={{ color: 'var(--color-gold-light, #E4C88A)' }}>
          {count}
        </div>
        <div className="admin-stat-sub">{totalMb} MB total volume</div>
      </div>

      <div className="admin-stat-card">
        <div className="admin-stat-label">Actively Referenced</div>
        <div className="admin-stat-value" style={{ color: '#34D399' }}>
          {inUseCount}
        </div>
        <div className="admin-stat-sub">Guarded against deletion</div>
      </div>

      <div className="admin-stat-card">
        <div className="admin-stat-label">Unreferenced Assets</div>
        <div className="admin-stat-value" style={{ color: 'var(--color-ivory, #F6F3EC)' }}>
          {unusedCount}
        </div>
        <div className="admin-stat-sub">Safe for clean-up</div>
      </div>

      <div className="admin-stat-card">
        <div className="admin-stat-label">Security & Integrity</div>
        <div className="admin-stat-value" style={{ fontSize: '1.1rem', color: '#60A5FA' }}>
          Server-Signed
        </div>
        <div className="admin-stat-sub">MIME, SVG & Origin Enforced</div>
      </div>
    </div>
  );
}
