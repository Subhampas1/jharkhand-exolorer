import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, Building2, Landmark, MapPin, Search, X } from 'lucide-react';
import { JHARKHAND_DISTRICTS, JHARKHAND_PLACES } from '../../features/home/data/previewContent';
import { JHARKHAND_CITIES } from '../../features/home/data/jharkhandCities';
import { getPlaceDossier } from '../../features/destinations/placeArchive';
import { getRealDistrictPhoto, getRealPlacePhoto } from '../../features/destinations/realPlacePhotos';
import { EditorialImage } from '../ui/EditorialImage';
import { cn } from '../../lib/utils';

type SearchScope = 'all' | 'City' | 'District' | 'Place';

interface SearchResult {
  id: string;
  name: string;
  type: 'City' | 'District' | 'Place';
  subtitle: string;
  keywords: string;
  href: string;
  imageSrc: string;
  fallbackSrc: string;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (to: string) => void;
}

const SCOPE_OPTIONS: ReadonlyArray<{ id: SearchScope; label: string }> = [
  { id: 'all', label: 'All' },
  { id: 'City', label: 'Cities' },
  { id: 'District', label: 'Districts' },
  { id: 'Place', label: 'Places' },
];

export function SearchModal({ open, onClose, onNavigate }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [scope, setScope] = useState<SearchScope>('all');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;

    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 30);

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    document.addEventListener('keydown', onKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(timer);
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [open, onClose]);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setDebouncedQuery(query.trim().toLowerCase());
    }, 90);
    return () => window.clearTimeout(timer);
  }, [query]);

  const index = useMemo<SearchResult[]>(() => {
    const districtMap = new Map(JHARKHAND_DISTRICTS.map((d) => [d.id, d]));

    const cityItems: SearchResult[] = JHARKHAND_CITIES.map((c) => {
      const dist = districtMap.get(c.districtId);
      const fallback = dist?.imageSrc ?? '/src/assets/images/hero_jharkhand_plateau_1798565636148.jpg';
      return {
        id: `city-${c.id}`,
        name: c.name,
        type: 'City',
        subtitle: `${c.districtName} · ${c.note}`,
        keywords: [
          c.name,
          c.districtName,
          c.note,
          ...(c.aliases ?? []),
        ]
          .join(' ')
          .toLowerCase(),
        href: `/districts/${c.districtId}`,
        imageSrc: getRealDistrictPhoto(c.districtId, fallback),
        fallbackSrc: fallback,
      };
    });

    const districtItems: SearchResult[] = JHARKHAND_DISTRICTS.map((d) => ({
      id: `district-${d.id}`,
      name: d.name,
      type: 'District',
      subtitle: `${d.division} Division · HQ: ${d.headquarters}`,
      keywords: [d.name, d.division, d.headquarters, d.summary, ...d.highlights]
        .join(' ')
        .toLowerCase(),
      href: `/districts/${d.id}`,
      imageSrc: getRealDistrictPhoto(d.id, d.imageSrc),
      fallbackSrc: d.imageSrc,
    }));

    const placeItems: SearchResult[] = JHARKHAND_PLACES.map((p) => {
      const dossier = getPlaceDossier(p);
      return {
        id: `place-${p.slug}`,
        name: p.name,
        type: 'Place',
        subtitle: `${p.districtName} · ${p.categoryLabel} · ${dossier.era}`,
        keywords: [
          p.name,
          p.districtName,
          p.division,
          p.categoryLabel,
          dossier.era,
          dossier.famousFor,
          dossier.tagline,
          ...dossier.highlights,
        ]
          .join(' ')
          .toLowerCase(),
        href: `/destinations/${p.slug}`,
        imageSrc: getRealPlacePhoto(p.slug, p.imageSrc),
        fallbackSrc: p.imageSrc,
      };
    });

    return [...placeItems, ...cityItems, ...districtItems];
  }, []);

  const results = useMemo(() => {
    const scoped = scope === 'all' ? index : index.filter((item) => item.type === scope);
    if (!debouncedQuery) {
      return scoped.slice(0, 14);
    }

    const terms = debouncedQuery.split(/\s+/).filter(Boolean);
    return scoped
      .map((item) => {
        const lowerName = item.name.toLowerCase();
        const matchesAll = terms.every(
          (term) =>
            lowerName.includes(term) ||
            item.keywords.includes(term) ||
            item.type.toLowerCase().includes(term),
        );
        if (!matchesAll) return null;
        let score = 0;
        if (lowerName === debouncedQuery) score += 100;
        else if (lowerName.startsWith(debouncedQuery)) score += 60;
        else if (lowerName.includes(debouncedQuery)) score += 40;
        if (item.type === 'City' && lowerName.includes(debouncedQuery)) score += 10;
        if (item.type === 'District' && lowerName.includes(debouncedQuery)) score += 8;
        return { item, score };
      })
      .filter((entry): entry is { item: SearchResult; score: number } => Boolean(entry))
      .sort((a, b) => b.score - a.score || a.item.name.localeCompare(b.item.name))
      .slice(0, 28)
      .map((entry) => entry.item);
  }, [debouncedQuery, index, scope]);

  if (!open) return null;

  const handleSelect = (href: string) => {
    setQuery('');
    setDebouncedQuery('');
    onClose();
    onNavigate(href);
  };

  const renderTypeIcon = (type: SearchResult['type']) => {
    if (type === 'City') return <Building2 className="h-3 w-3" aria-hidden="true" />;
    if (type === 'District') return <MapPin className="h-3 w-3" aria-hidden="true" />;
    return <Landmark className="h-3 w-3" aria-hidden="true" />;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search cities, districts, and places in Jharkhand"
      className="apple-backdrop-fade fixed inset-0 z-50 flex items-start justify-center bg-[#0d1f30]/44 px-4 pt-20 backdrop-blur-md sm:pt-24"
      onClick={onClose}
    >
      <div
        className="apple-modal-spring w-full max-w-2xl overflow-hidden rounded-[30px] border border-white/28 bg-[linear-gradient(145deg,rgba(255,255,255,0.14)_0%,rgba(22,48,70,0.52)_55%,rgba(18,40,58,0.68)_100%)] text-white backdrop-blur-[32px] backdrop-saturate-[185%] shadow-[inset_0_1.5px_0_rgba(255,255,255,0.55),inset_0_-1px_0_rgba(240,207,160,0.22),0_30px_80px_rgba(8,22,36,0.48)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-white/12 px-5 py-4">
          <Search className="h-4 w-4 shrink-0 text-aqua" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search by city, district, place, waterfall, temple, fort…"
            aria-label="Search cities, districts, and places"
            className="w-full bg-transparent text-sm text-warm-white placeholder:text-muted/75 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-muted hover:bg-white/10 hover:text-warm-white cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Scope filter chips */}
        <div className="flex flex-wrap items-center gap-1.5 border-b border-white/10 px-5 py-2.5">
          {SCOPE_OPTIONS.map((opt) => {
            const active = scope === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => setScope(opt.id)}
                className={cn(
                  'rounded-full px-3.5 py-1 text-xs font-medium transition-all cursor-pointer',
                  active
                    ? 'bg-aqua text-[#091013] font-semibold'
                    : 'bg-white/6 text-muted hover:bg-white/12 hover:text-warm-white',
                )}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="max-h-[58vh] overflow-y-auto p-3">
          {results.length === 0 ? (
            <div className="px-4 py-10 text-center text-sm text-muted">
              No cities, districts, or places matching &ldquo;{query}&rdquo;.
            </div>
          ) : (
            <ul className="space-y-1">
              {results.map((item) => (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => handleSelect(item.href)}
                    className="flex w-full items-center justify-between gap-3.5 rounded-2xl px-3 py-2.5 text-left transition-colors hover:bg-white/10 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-aqua"
                  >
                    <div className="flex min-w-0 items-center gap-3.5">
                      <div className="h-11 w-14 shrink-0 overflow-hidden rounded-xl bg-bg-primary">
                        <EditorialImage
                          src={item.imageSrc}
                          fallbackSrc={item.fallbackSrc}
                          alt={item.name}
                          fallbackLabel={item.name}
                          className="h-full w-full"
                        />
                      </div>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-warm-white">{item.name}</p>
                        <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-muted">
                          <span className="inline-flex items-center gap-1 text-aqua/90 shrink-0">
                            {renderTypeIcon(item.type)}
                            {item.type}
                          </span>
                          <span aria-hidden="true" className="opacity-45">·</span>
                          <span className="truncate">{item.subtitle}</span>
                        </p>
                      </div>
                    </div>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-aqua/80" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
