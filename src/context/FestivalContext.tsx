import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import {
  INITIAL_EVENT_SETTINGS,
  INITIAL_GALLERY,
  INITIAL_NEWS,
  INITIAL_PERFORMERS,
  INITIAL_PRODUCTS,
  INITIAL_SCHEDULES,
  INITIAL_SPONSORS,
  INITIAL_TENANTS,
} from '../data/sampleData';
import { dataService, type FestivalBundle } from '../lib/dataService';

export type AppRoute =
  | '/'
  | '/about'
  | '/food-beverage'
  | '/activities'
  | '/schedule'
  | '/registration'
  | '/gallery-news'
  | '/passport'
  | '/admin';

const VALID_ROUTES: AppRoute[] = [
  '/',
  '/about',
  '/food-beverage',
  '/activities',
  '/schedule',
  '/registration',
  '/gallery-news',
  '/passport',
  '/admin',
];

export function isSafeHttpOrLocalUrl(url: string): boolean {
  const trimmed = url.trim();
  if (!trimmed) return false;
  if (trimmed.startsWith('art://')) return true;
  if (trimmed.startsWith('/assets/')) return true;
  if (trimmed.startsWith('/src/assets/')) return true;
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0,
  }).format(amount);
}

interface FestivalContextValue {
  route: AppRoute;
  navigate: (to: AppRoute) => void;
  bundle: FestivalBundle;
  loading: boolean;
  error: string | null;
  refreshBundle: () => Promise<void>;
  votedProductId: string | null;
  markVotedProduct: (productId: string) => void;
}

const FestivalContext = createContext<FestivalContextValue | null>(null);

function normalizePath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';
  if (VALID_ROUTES.includes(clean as AppRoute)) {
    return clean as AppRoute;
  }
  return '/';
}

export function FestivalProvider({ children }: { children: React.ReactNode }) {
  const [route, setRoute] = useState<AppRoute>(() => normalizePath(window.location.pathname));
  const [bundle, setBundle] = useState<FestivalBundle>({
    settings: INITIAL_EVENT_SETTINGS,
    tenants: INITIAL_TENANTS,
    products: INITIAL_PRODUCTS,
    performers: INITIAL_PERFORMERS,
    schedules: INITIAL_SCHEDULES,
    gallery: INITIAL_GALLERY,
    news: INITIAL_NEWS,
    sponsors: INITIAL_SPONSORS,
    voteSummary: [],
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [votedProductId, setVotedProductId] = useState<string | null>(() =>
    dataService.getLocalVotedProductId()
  );

  const refreshBundle = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const next = await dataService.loadPublicBundle();
      setBundle(next);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Gagal memuat data festival.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refreshBundle();
  }, [refreshBundle]);

  useEffect(() => {
    const onPopState = () => {
      setRoute(normalizePath(window.location.pathname));
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback((to: AppRoute) => {
    if (window.location.pathname !== to) {
      window.history.pushState({}, '', to);
    }
    setRoute(to);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const markVotedProduct = useCallback((productId: string) => {
    setVotedProductId(productId);
  }, []);

  return (
    <FestivalContext.Provider
      value={{
        route,
        navigate,
        bundle,
        loading,
        error,
        refreshBundle,
        votedProductId,
        markVotedProduct,
      }}
    >
      {children}
    </FestivalContext.Provider>
  );
}

export function useFestival() {
  const ctx = useContext(FestivalContext);
  if (!ctx) throw new Error('useFestival must be used inside FestivalProvider');
  return ctx;
}
