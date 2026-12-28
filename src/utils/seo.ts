import { BRANDS, CATEGORIES, COMPANY, OFFICES, PRODUCTS } from '../data/siteData';
import { PageRoute, ProductItem } from '../types';

export interface SeoInput {
  route: PageRoute;
  brand?: string;
  category?: string;
  search?: string;
  product?: ProductItem;
}

const DEFAULT_OG_IMAGE =
  'https://www.retailsolution.in/wp-content/uploads/2024/12/retail-banner.jpg';

function upsertMeta(attr: 'name' | 'property', key: string, content: string) {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let link = document.head.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function upsertJsonLd(id: string, data: Record<string, unknown>) {
  let script = document.getElementById(id) as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = id;
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

function getBaseUrl(): string {
  return window.location.origin + window.location.pathname;
}

export function applyRouteSeo({ route, brand, category, search, product }: SeoInput) {
  const baseUrl = getBaseUrl();
  const brandObj = brand ? BRANDS.find((b) => b.slug === brand) : undefined;
  const categoryObj = category ? CATEGORIES.find((c) => c.slug === category) : undefined;

  let title = `${COMPANY.name} — Barcode Printers, Scanners & POS Hardware India`;
  let description =
    'Authorized Indian distributor of Retsol, Citizen, TSC, Datalogic, Mindeo, Urovo, BarTender, Sunmi, and A-POS barcode printers, scanners, POS systems, and drivers.';
  let image = DEFAULT_OG_IMAGE;
  let canonicalUrl = `${baseUrl}#/`;
  let graph: Record<string, unknown>[] = [];

  const orgRef = {
    '@type': 'Organization',
    name: COMPANY.name,
    url: baseUrl,
    logo: COMPANY.logoUrl,
  };

  if (route === 'home') {
    title = 'Retail Solutions & Technologies — Barcode Printers, Scanners & POS India';
    description =
      'Shop 150+ AIDC products from Retsol, Citizen, TSC, Datalogic, Mindeo, Urovo, BarTender, Sunmi & A-POS. Official driver downloads, pan-India sales, and service.';
    canonicalUrl = `${baseUrl}#/`;
    graph = [
      {
        '@type': 'WebPage',
        name: title,
        description,
        url: canonicalUrl,
        isPartOf: { '@type': 'WebSite', name: COMPANY.name, url: baseUrl },
      },
      {
        '@type': 'FAQPage',
        mainEntity: [
          {
            '@type': 'Question',
            name: 'Which AIDC and barcode brands does Retail Solutions & Technologies supply in India?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Retail Solutions & Technologies (RST) supplies Retsol, Citizen, TSC, Datalogic, Mindeo, Urovo, BarTender, Sunmi, and A-POS across India.',
            },
          },
          {
            '@type': 'Question',
            name: 'Where can I download official Retsol, TSC, Citizen, and Datalogic drivers?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Verified Windows and macOS printer drivers, OPOS utilities, and scanner configuration tools are available on the RST Drivers & Support page, with support available at 94426 44936.',
            },
          },
          {
            '@type': 'Question',
            name: 'Does RST provide sales, service, and factory support across India?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Yes. RST operates its Head Office in RA Puram (Chennai), its manufacturing facility in Senneerkuppam (Poonamallee Taluk, Chennai), and branches in Trichy, Bangalore, New Delhi, Mumbai, Ahmedabad, and Kolkata.',
            },
          },
          {
            '@type': 'Question',
            name: 'How can businesses buy in bulk or become a certified Retsol dealer?',
            acceptedAnswer: {
              '@type': 'Answer',
              text: 'Call +91 94426 44933, email sales@retailsolution.in, or submit the Contact Us form selecting Sales enquiry or Dealership.',
            },
          },
        ],
      },
    ];
  } else if (route === 'products') {
    if (search) {
      title = `Search: ${search} — ${COMPANY.name}`;
      description = `Search results for "${search}" across barcode printers, receipt printers, scanners, mobile computers, and POS terminals at ${COMPANY.name}.`;
      canonicalUrl = `${baseUrl}#/products?q=${encodeURIComponent(search)}`;
    } else if (brandObj) {
      title = `${brandObj.name} Barcode & POS Products India — ${COMPANY.shortName}`;
      description = `${brandObj.summary} Browse genuine ${brandObj.name} models with pan-India sales and warranty support from ${COMPANY.name}.`;
      canonicalUrl = `${baseUrl}#/products?brand=${encodeURIComponent(brandObj.slug)}`;
    } else if (categoryObj) {
      title = `${categoryObj.name} in India — ${COMPANY.name}`;
      description = `${categoryObj.description} Compare leading models distributed nationwide by ${COMPANY.name}.`;
      canonicalUrl = `${baseUrl}#/products?category=${encodeURIComponent(categoryObj.slug)}`;
    } else {
      title = `All AIDC, Barcode & POS Products — ${COMPANY.name}`;
      description = `Explore ${PRODUCTS.length}+ barcode printers, thermal receipt printers, scanners, POS machines, cash drawers, and mobile computers across ${BRANDS.length} brands.`;
      canonicalUrl = `${baseUrl}#/products`;
    }

    graph = [
      {
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        about: orgRef,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}#/` },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${baseUrl}#/products` },
          ...(brandObj
            ? [{ '@type': 'ListItem', position: 3, name: brandObj.name, item: canonicalUrl }]
            : categoryObj
              ? [{ '@type': 'ListItem', position: 3, name: categoryObj.name, item: canonicalUrl }]
              : []),
        ],
      },
    ];
  } else if (route === 'product-detail' && product) {
    title = `${product.name} (${product.brandName}) — Specs & Enquiry | ${COMPANY.shortName}`;
    description = `${product.shortDesc} Available in India from ${COMPANY.name} with warranty support, drivers, and fast regional dispatch.`;
    image = product.imageUrl || DEFAULT_OG_IMAGE;
    canonicalUrl = `${baseUrl}#/product/${encodeURIComponent(product.id)}`;
    graph = [
      {
        '@type': 'Product',
        name: product.name,
        model: product.model,
        sku: product.id,
        image: product.imageUrl,
        description: product.description || product.shortDesc,
        brand: { '@type': 'Brand', name: product.brandName },
        category: product.categoryName,
        additionalProperty: product.specs.map((s) => ({
          '@type': 'PropertyValue',
          name: s.label,
          value: s.value,
        })),
        offers: {
          '@type': 'Offer',
          availability: 'https://schema.org/InStock',
          seller: orgRef,
          areaServed: 'IN',
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}#/` },
          { '@type': 'ListItem', position: 2, name: 'Products', item: `${baseUrl}#/products` },
          {
            '@type': 'ListItem',
            position: 3,
            name: product.brandName,
            item: `${baseUrl}#/products?brand=${encodeURIComponent(product.brandSlug)}`,
          },
          { '@type': 'ListItem', position: 4, name: product.name, item: canonicalUrl },
        ],
      },
    ];
  } else if (route === 'brands') {
    title = `Authorized AIDC & POS Brands — ${COMPANY.name}`;
    description = `Explore all ${BRANDS.length} authorized brands distributed by ${COMPANY.name}: Retsol, Citizen, TSC, Datalogic, Mindeo, Urovo, BarTender, Sunmi, and A-POS.`;
    canonicalUrl = `${baseUrl}#/brands`;
    graph = [
      {
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: BRANDS.map((b, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: b.name,
            url: `${baseUrl}#/products?brand=${encodeURIComponent(b.slug)}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}#/` },
          { '@type': 'ListItem', position: 2, name: 'Brands', item: canonicalUrl },
        ],
      },
    ];
  } else if (route === 'drivers') {
    title = brandObj
      ? `${brandObj.name} Drivers & Utilities Download — ${COMPANY.shortName}`
      : `Download Barcode & Thermal Printer Drivers — ${COMPANY.name}`;
    description =
      'Download official Windows and macOS printer drivers, OPOS utilities, and scanner configuration tools for Retsol, TSC, Citizen, Datalogic, Mindeo, and Urovo.';
    canonicalUrl = brandObj
      ? `${baseUrl}#/drivers?brand=${encodeURIComponent(brandObj.slug)}`
      : `${baseUrl}#/drivers`;
    graph = [
      {
        '@type': 'CollectionPage',
        name: title,
        description,
        url: canonicalUrl,
        about: orgRef,
      },
      {
        '@type': 'HowTo',
        name: 'How to install a Retsol, TSC, or Citizen thermal printer driver',
        step: [
          {
            '@type': 'HowToStep',
            name: 'Find your exact model',
            text: 'Search or filter by brand (Retsol, TSC, Citizen, Datalogic, Mindeo, or Urovo) to locate the exact hardware model driver.',
          },
          {
            '@type': 'HowToStep',
            name: 'Download the driver package',
            text: 'Select Download ZIP for direct Windows/macOS installers or follow the official manufacturer download link.',
          },
          {
            '@type': 'HowToStep',
            name: 'Connect and test print',
            text: 'Extract and run the installer, connect the printer via USB, LAN, or Bluetooth, and print a calibration/test page. Call 94426 44936 for installation help.',
          },
        ],
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}#/` },
          { '@type': 'ListItem', position: 2, name: 'Drivers', item: canonicalUrl },
        ],
      },
    ];
  } else if (route === 'about') {
    title = `About ${COMPANY.name} — 25+ Years in AIDC & POS Solutions`;
    description =
      'Learn about Retail Solutions & Technologies (RST), serving 200,000+ businesses across 20+ industries with barcode, POS, RFID, and Retsol hardware manufactured in Chennai.';
    canonicalUrl = `${baseUrl}#/about`;
    graph = [
      {
        '@type': 'AboutPage',
        name: title,
        description,
        url: canonicalUrl,
        mainEntity: orgRef,
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}#/` },
          { '@type': 'ListItem', position: 2, name: 'About Us', item: canonicalUrl },
        ],
      },
    ];
  } else if (route === 'contact') {
    title = `Contact Us — Sales, Service & 8 Offices Across India | ${COMPANY.shortName}`;
    description =
      'Reach RST & Retsol sales (+91 94426 44933), technical service (94426 44936), or supplier teams. Visit our Chennai HQ, Senneerkuppam factory, or 6 regional branches.';
    canonicalUrl = `${baseUrl}#/contact`;
    graph = [
      {
        '@type': 'ContactPage',
        name: title,
        description,
        url: canonicalUrl,
        mainEntity: {
          ...orgRef,
          contactPoint: [
            {
              '@type': 'ContactPoint',
              contactType: 'sales',
              telephone: '+91-94426-44933',
              email: COMPANY.email,
              areaServed: 'IN',
              availableLanguage: ['English', 'Tamil', 'Hindi'],
            },
            {
              '@type': 'ContactPoint',
              contactType: 'technical support',
              telephone: '+91-94426-44936',
              areaServed: 'IN',
              availableLanguage: ['English', 'Hindi', 'Tamil'],
            },
          ],
          location: OFFICES.map((o) => ({
            '@type': 'Place',
            name: `${COMPANY.name} — ${o.type}: ${o.city}`,
            address: o.address,
            telephone: o.phone || undefined,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}#/` },
          { '@type': 'ListItem', position: 2, name: 'Contact Us', item: canonicalUrl },
        ],
      },
    ];
  } else if (route === 'ewaste') {
    title = `E-Waste Recycling Policy & 21 Collection Centers — ${COMPANY.name}`;
    description = `Responsible recycling for obsolete barcode printers, scanners, and POS hardware across 21 authorized centers in India. Call toll-free ${COMPANY.tollFreeEwaste}.`;
    canonicalUrl = `${baseUrl}#/ewaste`;
    graph = [
      {
        '@type': 'WebPage',
        name: title,
        description,
        url: canonicalUrl,
        about: {
          '@type': 'Service',
          name: 'E-Waste Collection & Recycling Program',
          provider: orgRef,
          areaServed: 'IN',
          servicePhone: COMPANY.tollFreeEwaste,
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${baseUrl}#/` },
          { '@type': 'ListItem', position: 2, name: 'E-Waste Policy', item: canonicalUrl },
        ],
      },
    ];
  }

  document.title = title;
  upsertMeta('name', 'description', description);
  upsertMeta('property', 'og:title', title);
  upsertMeta('property', 'og:description', description);
  upsertMeta('property', 'og:url', canonicalUrl);
  upsertMeta('property', 'og:image', image);
  upsertMeta('name', 'twitter:title', title);
  upsertMeta('name', 'twitter:description', description);
  upsertMeta('name', 'twitter:image', image);
  upsertCanonical(canonicalUrl);

  upsertJsonLd('rst-dynamic-ldjson', {
    '@context': 'https://schema.org',
    '@graph': graph,
  });
}
