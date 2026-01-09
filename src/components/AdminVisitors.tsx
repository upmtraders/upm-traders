import React, { useEffect, useState, useCallback } from 'react';
import {
  collection,
  getDocs,
  limit,
  orderBy,
  query,
  where,
  Timestamp,
  onSnapshot,
} from 'firebase/firestore';
import { db } from '../config/firebase';

type ViewDoc = {
  id: string;
  visitorId: string;
  path: string;
  referrer?: string;
  userAgent?: string;
  language?: string;
  screen?: { width: number; height: number; pixelRatio: number };
  timezone?: string;
  ts?: { seconds: number; nanoseconds: number };
};

type TimeFilter = 'today' | 'week' | 'month' | 'all';

const formatTime = (ts?: { seconds: number }) => {
  if (!ts) return '-';
  const d = new Date(ts.seconds * 1000);
  return d.toLocaleString();
};

const shortUA = (ua?: string) => {
  if (!ua) return '-';
  if (ua.includes('Chrome')) return 'Chrome';
  if (ua.includes('Safari') && !ua.includes('Chrome')) return 'Safari';
  if (ua.includes('Firefox')) return 'Firefox';
  if (ua.includes('Edg')) return 'Edge';
  return ua.split('(')[0].trim();
};

const AdminVisitors: React.FC = () => {
  const [views, setViews] = useState<ViewDoc[]>([]);
  const [loading, setLoading] = useState(true);
  const [pathFilter, setPathFilter] = useState('');
  const [timeFilter, setTimeFilter] = useState<TimeFilter>('all');
  const [stats, setStats] = useState({
    totalViews: 0,
    uniqueVisitors: 0,
    topPages: [] as { path: string; count: number }[],
    topReferrers: [] as { referrer: string; count: number }[],
    browsers: [] as { browser: string; count: number }[],
  });
  const [live, setLive] = useState<boolean>(false);
  const [unsub, setUnsub] = useState<null | (() => void)>(null);

  const getTimeFilterDate = (filter: TimeFilter): Date | null => {
    const now = new Date();
    switch (filter) {
      case 'today':
        return new Date(now.getFullYear(), now.getMonth(), now.getDate());
      case 'week':
        const weekAgo = new Date(now);
        weekAgo.setDate(now.getDate() - 7);
        return weekAgo;
      case 'month':
        const monthAgo = new Date(now);
        monthAgo.setMonth(now.getMonth() - 1);
        return monthAgo;
      case 'all':
      default:
        return null;
    }
  };

  const calculateStats = (allViews: ViewDoc[]) => {
    const uniqueVisitorIds = new Set(allViews.map(v => v.visitorId));

    // Count page views
    const pageCounts = new Map<string, number>();
    allViews.forEach(v => {
      pageCounts.set(v.path, (pageCounts.get(v.path) || 0) + 1);
    });
    const topPages = Array.from(pageCounts.entries())
      .map(([path, count]) => ({ path, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Count referrers
    const referrerCounts = new Map<string, number>();
    allViews.forEach(v => {
      if (v.referrer) {
        try {
          const host = new URL(v.referrer).hostname;
          if (host && !host.includes('localhost') && !host.includes('127.0.0.1')) {
            referrerCounts.set(host, (referrerCounts.get(host) || 0) + 1);
          }
        } catch (e) {
          // Ignore invalid URLs
        }
      }
    });
    const topReferrers = Array.from(referrerCounts.entries())
      .map(([referrer, count]) => ({ referrer, count }))
      .sort((a, b) => b.count - a.count)
      .slice(0, 10);

    // Count browsers
    const browserCounts = new Map<string, number>();
    allViews.forEach(v => {
      const browser = shortUA(v.userAgent);
      browserCounts.set(browser, (browserCounts.get(browser) || 0) + 1);
    });
    const browsers = Array.from(browserCounts.entries())
      .map(([browser, count]) => ({ browser, count }))
      .sort((a, b) => b.count - a.count);

    setStats({
      totalViews: allViews.length,
      uniqueVisitors: uniqueVisitorIds.size,
      topPages,
      topReferrers,
      browsers,
    });
  };

  const loadViews = useCallback(async () => {
    setLoading(true);
    try {
      const baseRef = collection(db, 'page_views');
      const filterDate = getTimeFilterDate(timeFilter);

      let q = query(baseRef, orderBy('ts', 'desc'), limit(500));
      if (filterDate) {
        const timestamp = Timestamp.fromDate(filterDate);
        q = query(baseRef, where('ts', '>=', timestamp), orderBy('ts', 'desc'), limit(500));
      }

      const snap = await getDocs(q);
      let data: ViewDoc[] = snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }));

      // Apply path filter if set
      if (pathFilter) {
        data = data.filter(v => v.path.toLowerCase().includes(pathFilter.toLowerCase()));
      }

      // Calculate stats before limiting display
      calculateStats(data);

      // Limit display to last 100
      setViews(data.slice(0, 100));
    } catch (e) {
      console.error('Failed to load page views', e);
    } finally {
      setLoading(false);
    }
  }, [timeFilter, pathFilter]);

  useEffect(() => {
    loadViews();
  }, [loadViews]);

  // Live subscription
  useEffect(() => {
    if (!live) {
      if (unsub) {
        unsub();
        setUnsub(null);
      }
      return;
    }
    const baseRef = collection(db, 'page_views');
    const filterDate = getTimeFilterDate(timeFilter);
    let q = query(baseRef, orderBy('ts', 'desc'), limit(100));
    if (filterDate) {
      const timestamp = Timestamp.fromDate(filterDate);
      q = query(baseRef, where('ts', '>=', timestamp), orderBy('ts', 'desc'), limit(100));
    }
    const unsubscribe = onSnapshot(
      q,
      snap => {
        let data: ViewDoc[] = snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }));
        if (pathFilter) {
          data = data.filter(v => v.path.toLowerCase().includes(pathFilter.toLowerCase()));
        }
        calculateStats(data);
        setViews(data);
        setLoading(false);
      },
      err => {
        console.error('Live subscription error', err);
      }
    );
    setUnsub(() => unsubscribe);
    return () => {
      unsubscribe();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [live, timeFilter, pathFilter]);

  return (
    <div className="admin-section">
      <div className="section-header">
        <h2>👀 Visitor Analytics</h2>
        <div className="header-actions">
          <label style={{ color: '#fff', fontSize: '13px', marginRight: '12px' }}>
            <input
              type="checkbox"
              checked={live}
              onChange={e => setLive(e.target.checked)}
              style={{ marginRight: '6px' }}
            />
            Live
          </label>
          <select
            value={timeFilter}
            onChange={e => setTimeFilter(e.target.value as TimeFilter)}
            className="filter-dropdown"
            style={{ marginRight: '10px' }}
          >
            <option value="today">Today</option>
            <option value="week">Last 7 Days</option>
            <option value="month">Last 30 Days</option>
            <option value="all">All Time</option>
          </select>
          <input
            type="text"
            placeholder="Filter by path (e.g., /markets)"
            value={pathFilter}
            onChange={e => setPathFilter(e.target.value)}
            className="search-input"
            style={{ marginRight: '10px' }}
          />
          <button className="btn-primary" onClick={loadViews}>
            Refresh
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="leads-stats" style={{ marginBottom: '30px' }}>
        <div className="stat-card">
          <div className="stat-number">{stats.totalViews}</div>
          <div className="stat-label">Total Page Views</div>
        </div>

        <div className="stat-card new-leads">
          <div className="stat-number">{stats.uniqueVisitors}</div>
          <div className="stat-label">Unique Visitors</div>
        </div>

        <div className="stat-card contacted">
          <div className="stat-number">
            {stats.uniqueVisitors > 0 ? (stats.totalViews / stats.uniqueVisitors).toFixed(1) : '0'}
          </div>
          <div className="stat-label">Avg Pages/Visitor</div>
        </div>

        <div className="stat-card qualified">
          <div className="stat-number">{stats.browsers.length}</div>
          <div className="stat-label">Browser Types</div>
        </div>
      </div>

      {/* Analytics Grid */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '20px',
          marginBottom: '30px',
        }}
      >
        {/* Top Pages */}
        <div
          className="analytics-widget"
          style={{
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '12px',
            padding: '20px',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <h3 style={{ marginTop: 0, color: '#fff', fontSize: '18px', marginBottom: '15px' }}>
            📄 Top Pages
          </h3>
          {stats.topPages.length === 0 ? (
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>No data yet</p>
          ) : (
            <div style={{ fontSize: '14px' }}>
              {stats.topPages.map((page, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom:
                      idx < stats.topPages.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  }}
                >
                  <span style={{ color: 'rgba(255,255,255,0.8)' }}>{page.path}</span>
                  <span
                    style={{
                      color: '#4CAF50',
                      fontWeight: 'bold',
                      background: 'rgba(76,175,80,0.1)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                    }}
                  >
                    {page.count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Top Referrers */}
        <div
          className="analytics-widget"
          style={{
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '12px',
            padding: '20px',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <h3 style={{ marginTop: 0, color: '#fff', fontSize: '18px', marginBottom: '15px' }}>
            🔗 Traffic Sources
          </h3>
          {stats.topReferrers.length === 0 ? (
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>No external referrers yet</p>
          ) : (
            <div style={{ fontSize: '14px' }}>
              {stats.topReferrers.map((ref, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom:
                      idx < stats.topReferrers.length - 1
                        ? '1px solid rgba(255,255,255,0.05)'
                        : 'none',
                  }}
                >
                  <span style={{ color: 'rgba(255,255,255,0.8)' }}>{ref.referrer}</span>
                  <span
                    style={{
                      color: '#2196F3',
                      fontWeight: 'bold',
                      background: 'rgba(33,150,243,0.1)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                    }}
                  >
                    {ref.count}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Browser Stats */}
        <div
          className="analytics-widget"
          style={{
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '12px',
            padding: '20px',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <h3 style={{ marginTop: 0, color: '#fff', fontSize: '18px', marginBottom: '15px' }}>
            🌐 Browsers
          </h3>
          {stats.browsers.length === 0 ? (
            <p style={{ color: 'rgba(255,255,255,0.6)' }}>No data yet</p>
          ) : (
            <div style={{ fontSize: '14px' }}>
              {stats.browsers.map((browser, idx) => (
                <div
                  key={idx}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    padding: '8px 0',
                    borderBottom:
                      idx < stats.browsers.length - 1 ? '1px solid rgba(255,255,255,0.05)' : 'none',
                  }}
                >
                  <span style={{ color: 'rgba(255,255,255,0.8)' }}>{browser.browser}</span>
                  <span
                    style={{
                      color: '#FF9800',
                      fontWeight: 'bold',
                      background: 'rgba(255,152,0,0.1)',
                      padding: '2px 8px',
                      borderRadius: '4px',
                    }}
                  >
                    {browser.count} ({((browser.count / stats.totalViews) * 100).toFixed(0)}%)
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Quick Stats */}
        <div
          className="analytics-widget"
          style={{
            background: 'rgba(255,255,255,0.05)',
            borderRadius: '12px',
            padding: '20px',
            border: '1px solid rgba(255,255,255,0.1)',
          }}
        >
          <h3 style={{ marginTop: 0, color: '#fff', fontSize: '18px', marginBottom: '15px' }}>
            📊 Quick Stats
          </h3>
          <div style={{ fontSize: '14px' }}>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>Most Popular Page</span>
              <span style={{ color: '#4CAF50', fontWeight: 'bold' }}>
                {stats.topPages[0]?.path || 'N/A'}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
                borderBottom: '1px solid rgba(255,255,255,0.05)',
              }}
            >
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>Top Referrer</span>
              <span style={{ color: '#2196F3', fontWeight: 'bold' }}>
                {stats.topReferrers[0]?.referrer || 'Direct'}
              </span>
            </div>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                padding: '8px 0',
              }}
            >
              <span style={{ color: 'rgba(255,255,255,0.8)' }}>Most Used Browser</span>
              <span style={{ color: '#FF9800', fontWeight: 'bold' }}>
                {stats.browsers[0]?.browser || 'N/A'}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Page Views Table */}
      <h3 style={{ color: '#fff', marginBottom: '15px' }}>Recent Page Views (Last 100)</h3>
      {loading ? (
        <div className="loading-state">Loading views...</div>
      ) : views.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👀</div>
          <h3>No page views yet</h3>
          <p>Navigate the site to generate data</p>
        </div>
      ) : (
        <div className="data-table">
          <div className="table-header">
            <div className="table-cell">Time</div>
            <div className="table-cell">Visitor ID</div>
            <div className="table-cell">Path</div>
            <div className="table-cell">Referrer</div>
            <div className="table-cell">Browser</div>
            <div className="table-cell">Locale</div>
            <div className="table-cell">Timezone</div>
          </div>
          {views.map(v => (
            <div key={v.id} className="table-row">
              <div className="table-cell">{formatTime(v.ts)}</div>
              <div className="table-cell" title={v.visitorId}>
                {v.visitorId.slice(0, 8)}…
              </div>
              <div className="table-cell" title={v.path}>
                {v.path}
              </div>
              <div className="table-cell" title={v.referrer || ''}>
                {v.referrer
                  ? (() => {
                      try {
                        return new URL(v.referrer).hostname;
                      } catch {
                        return '-';
                      }
                    })()
                  : '-'}
              </div>
              <div className="table-cell">{shortUA(v.userAgent)}</div>
              <div className="table-cell">{v.language || '-'}</div>
              <div className="table-cell">{v.timezone || '-'}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AdminVisitors;
