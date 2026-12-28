import { useCallback, useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { EnquiryModal } from './components/EnquiryModal';
import { HomePage } from './pages/HomePage';
import { ProductsPage } from './pages/ProductsPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { BrandsPage } from './pages/BrandsPage';
import { DriversPage } from './pages/DriversPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';
import { EwastePage } from './pages/EwastePage';
import { PRODUCTS } from './data/siteData';
import { PageRoute, ProductItem } from './types';
import { applyRouteSeo } from './utils/seo';

interface NavState {
  route: PageRoute;
  brand?: string;
  category?: string;
  search?: string;
  productId?: string;
}

function parseHash(): NavState {
  const raw = window.location.hash.replace(/^#\/?/, '').trim();
  if (!raw) return { route: 'home' };

  const [pathPart, queryPart] = raw.split('?');
  const params = new URLSearchParams(queryPart || '');
  const segments = pathPart.split('/').filter(Boolean);
  const first = segments[0] || '';

  if (first === 'product' && segments[1]) {
    return { route: 'product-detail', productId: segments[1] };
  }
  if (first === 'products') {
    return {
      route: 'products',
      brand: params.get('brand') || undefined,
      category: params.get('category') || undefined,
      search: params.get('q') || undefined,
    };
  }
  if (first === 'brands') return { route: 'brands' };
  if (first === 'drivers') {
    return { route: 'drivers', brand: params.get('brand') || undefined };
  }
  if (first === 'about') return { route: 'about' };
  if (first === 'contact') return { route: 'contact' };
  if (first === 'ewaste') return { route: 'ewaste' };

  return { route: 'home' };
}

function buildHash(state: NavState): string {
  if (state.route === 'home') return '#/';
  if (state.route === 'product-detail' && state.productId) {
    return `#/product/${state.productId}`;
  }
  const params = new URLSearchParams();
  if (state.brand) params.set('brand', state.brand);
  if (state.category) params.set('category', state.category);
  if (state.search) params.set('q', state.search);
  const qs = params.toString();
  return `#/${state.route}${qs ? `?${qs}` : ''}`;
}

export default function App() {
  const [nav, setNav] = useState<NavState>(() => parseHash());
  const [enquiryOpen, setEnquiryOpen] = useState(false);
  const [enquiryProduct, setEnquiryProduct] = useState<string | undefined>(undefined);

  useEffect(() => {
    const onHashChange = () => {
      setNav(parseHash());
      window.scrollTo({ top: 0, behavior: 'auto' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const handleNavigate = useCallback(
    (
      route: PageRoute,
      opts?: { brand?: string; category?: string; search?: string }
    ) => {
      const next: NavState = {
        route,
        brand: opts?.brand,
        category: opts?.category,
        search: opts?.search,
      };
      setNav(next);
      window.location.hash = buildHash(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    []
  );

  const handleSelectProduct = useCallback((product: ProductItem) => {
    const next: NavState = {
      route: 'product-detail',
      productId: product.id,
    };
    setNav(next);
    window.location.hash = buildHash(next);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleOpenEnquiry = useCallback((preselect?: string) => {
    setEnquiryProduct(preselect);
    setEnquiryOpen(true);
  }, []);

  const activeProduct =
    nav.route === 'product-detail'
      ? PRODUCTS.find((p) => p.id === nav.productId) || PRODUCTS[0]
      : undefined;

  useEffect(() => {
    applyRouteSeo({
      route: nav.route,
      brand: nav.brand,
      category: nav.category,
      search: nav.search,
      product: activeProduct,
    });
  }, [nav.route, nav.brand, nav.category, nav.search, activeProduct]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F8FA] text-[#0B1220]">
      <Navbar
        activeRoute={nav.route}
        onNavigate={handleNavigate}
        onSelectProduct={handleSelectProduct}
        onOpenEnquiry={handleOpenEnquiry}
      />

      <main className="flex-1">
        {nav.route === 'home' && (
          <HomePage
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {nav.route === 'products' && (
          <ProductsPage
            key={`${nav.brand || 'all'}-${nav.category || 'all'}-${nav.search || ''}`}
            initialBrand={nav.brand}
            initialCategory={nav.category}
            initialSearch={nav.search}
            onSelectProduct={handleSelectProduct}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {nav.route === 'product-detail' && activeProduct && (
          <ProductDetailPage
            product={activeProduct}
            onBack={() => handleNavigate('products')}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
            onOpenEnquiry={handleOpenEnquiry}
          />
        )}

        {nav.route === 'brands' && <BrandsPage onNavigate={handleNavigate} />}

        {nav.route === 'drivers' && (
          <DriversPage key={nav.brand || 'all'} initialBrand={nav.brand} />
        )}

        {nav.route === 'about' && (
          <AboutPage onNavigate={handleNavigate} onOpenEnquiry={() => handleOpenEnquiry()} />
        )}

        {nav.route === 'contact' && <ContactPage />}

        {nav.route === 'ewaste' && <EwastePage />}
      </main>

      <Footer onNavigate={handleNavigate} onOpenEnquiry={() => handleOpenEnquiry()} />

      <EnquiryModal
        open={enquiryOpen}
        defaultProduct={enquiryProduct}
        onClose={() => setEnquiryOpen(false)}
      />
    </div>
  );
}
