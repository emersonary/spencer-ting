import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { PropertyCard } from '../components/property/PropertyCard';
import { AppLink } from '../components/routing/AppLink';
import { propertyService, type Property } from '../services/property';

type PropertiesTab = 'curated' | 'developments';

export function Properties() {
  const { t } = useTranslation();
  const [searchParams, setSearchParams] = useSearchParams();
  const tab: PropertiesTab = searchParams.get('tab') === 'developments' ? 'developments' : 'curated';

  function selectTab(next: PropertiesTab) {
    const params = new URLSearchParams(searchParams);
    if (next === 'developments') params.set('tab', 'developments');
    else params.delete('tab');
    setSearchParams(params);
  }
  const [properties, setProperties] = useState<Property[]>([]);
  const [query, setQuery] = useState('');
  const [borough, setBorough] = useState('');
  const [propertyType, setPropertyType] = useState('');
  const [luxuryOnly, setLuxuryOnly] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    void propertyService
      .search({ query, borough, propertyType, luxuryOnly })
      .then((res) => setProperties(res.properties))
      .catch(() => setProperties([]))
      .finally(() => setLoading(false));
  }, [query, borough, propertyType, luxuryOnly]);

  return (
    <section className="section">
      <div className="container">
        <div className="section-header">
          <h1>{t('properties.title')}</h1>
          <div className="gold-line" />
          <p>{t('properties.subtitle')}</p>
        </div>

        <div className="page-tabs" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'curated'}
            className={tab === 'curated' ? 'active' : undefined}
            onClick={() => selectTab('curated')}
          >
            {t('nav.curatedListings')}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'developments'}
            className={tab === 'developments' ? 'active' : undefined}
            onClick={() => selectTab('developments')}
          >
            {t('nav.newDevelopments')}
          </button>
        </div>

        {tab === 'developments' ? (
          <div className="properties-empty">
            <p>{t('properties.newDevelopmentsEmpty')}</p>
          </div>
        ) : (
        <>
        <div className="property-search-bar">
          <input
            type="text"
            placeholder={t('properties.searchPlaceholder')}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <select value={borough} onChange={(e) => setBorough(e.target.value)}>
            <option value="">{t('properties.borough')}</option>
            <option value="Manhattan">{t('boroughs.manhattan')}</option>
            <option value="Brooklyn">{t('boroughs.brooklyn')}</option>
          </select>
          <select value={propertyType} onChange={(e) => setPropertyType(e.target.value)}>
            <option value="">{t('properties.type')}</option>
            <option value="condo">{t('properties.types.condo')}</option>
            <option value="co-op">{t('properties.types.co-op')}</option>
            <option value="townhouse">{t('properties.types.townhouse')}</option>
          </select>
          <label style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.875rem' }}>
            <input type="checkbox" checked={luxuryOnly} onChange={(e) => setLuxuryOnly(e.target.checked)} />
            {t('properties.luxuryOnly')}
          </label>
        </div>

        {loading ? (
          <div className="page-loading">{t('common.loading')}</div>
        ) : properties.length === 0 ? (
          <div className="properties-empty">
            <p>{query || borough || propertyType || luxuryOnly ? t('properties.noResults') : t('properties.emptyCatalog')}</p>
            <AppLink to="/contact" className="btn btn-dark">{t('hero.ctaTalk')}</AppLink>
          </div>
        ) : (
          <div className="grid-3">
            {properties.map((p) => (
              <PropertyCard key={p.id} property={p} />
            ))}
          </div>
        )}
        </>
        )}
      </div>
    </section>
  );
}
