import { useEffect, useState } from 'react';
import { useMatch } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { AppLink, AppNavLink } from '../components/routing/AppLink';
import { blogService, type BlogPostSummary } from '../services/blog';
import { NeighborhoodGuide } from './Neighborhoods';

type InsightsTab = 'all' | 'reports' | 'neighborhoods';

export function Blog() {
  const { t, i18n } = useTranslation();
  const reportsMatch = useMatch('/blog/market-reports');
  const neighborhoodsMatch = useMatch('/blog/neighborhoods');
  const tab: InsightsTab = neighborhoodsMatch ? 'neighborhoods' : reportsMatch ? 'reports' : 'all';
  const [posts, setPosts] = useState<BlogPostSummary[]>([]);
  const [loading, setLoading] = useState(tab === 'all');

  useEffect(() => {
    if (tab !== 'all') return;
    setLoading(true);
    void blogService
      .listPublished(i18n.language)
      .then(setPosts)
      .catch(() => setPosts([]))
      .finally(() => setLoading(false));
  }, [i18n.language, tab]);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h1>{t('blog.title')}</h1>
          <div className="gold-line" />
          <p>{t('blog.subtitle')}</p>
        </div>

        <div className="page-tabs" role="tablist">
          <AppNavLink to="/blog" end role="tab" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            {t('nav.blogAll')}
          </AppNavLink>
          <AppNavLink to="/blog/market-reports" role="tab" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            {t('nav.marketReports')}
          </AppNavLink>
          <AppNavLink to="/blog/neighborhoods" role="tab" className={({ isActive }) => (isActive ? 'active' : undefined)}>
            {t('nav.neighborhoods')}
          </AppNavLink>
        </div>

        {tab === 'reports' ? (
          <div className="properties-empty">
            <h2>{t('blog.marketReportsTitle')}</h2>
            <p>{t('blog.marketReportsEmpty')}</p>
          </div>
        ) : tab === 'neighborhoods' ? (
          <NeighborhoodGuide />
        ) : loading ? (
          <div className="page-loading">{t('common.loading')}</div>
        ) : posts.length === 0 ? (
          <p className="text-center text-muted">{t('blog.noPosts')}</p>
        ) : (
          <div className="grid-3">
            {posts.map((post) => (
              <AppLink key={post.id} to={`/blog/${post.slug}`} className="card" style={{ padding: '2rem', textDecoration: 'none', color: 'inherit' }}>
                <h3>{post.title}</h3>
                <p className="text-muted">{post.summary}</p>
                <span className="text-gold" style={{ fontSize: '0.875rem' }}>{t('blog.readMore')} →</span>
              </AppLink>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
