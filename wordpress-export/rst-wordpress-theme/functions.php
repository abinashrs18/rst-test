<?php
/**
 * Retail Solutions & Technologies Theme Functions
 *
 * @package rst-theme
 */

if (!defined('ABSPATH')) {
    exit;
}

define('RST_THEME_VERSION', '1.0.0');

/**
 * Basic theme supports.
 */
function rst_theme_setup() {
    add_theme_support('title-tag');
    add_theme_support('html5', array('search-form', 'gallery', 'caption', 'style', 'script'));
}
add_action('after_setup_theme', 'rst_theme_setup');

/**
 * Enqueue compiled Vite stylesheet & ES module bundle.
 */
function rst_theme_enqueue_assets() {
    $theme_uri = get_template_directory_uri();

    // Google Fonts
    wp_enqueue_style(
        'rst-google-fonts',
        'https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap',
        array(),
        null
    );

    // Compiled Tailwind + App CSS
    wp_enqueue_style(
        'rst-app-style',
        $theme_uri . '/assets/index-Dqw2P8LM.css',
        array('rst-google-fonts'),
        RST_THEME_VERSION
    );

    // Compiled React + Vite App JS
    wp_enqueue_script(
        'rst-app-script',
        $theme_uri . '/assets/index-OZ5O00Yn.js',
        array(),
        RST_THEME_VERSION,
        true
    );
}
add_action('wp_enqueue_scripts', 'rst_theme_enqueue_assets');

/**
 * Add type="module" to Vite bundle script tag.
 */
function rst_theme_module_script($tag, $handle, $src) {
    if ($handle === 'rst-app-script') {
        return '<script type="module" src="' . esc_url($src) . '"></script>' . "\n";
    }
    return $tag;
}
add_filter('script_loader_tag', 'rst_theme_module_script', 10, 3);

/**
 * Output RST_THEME_URI global and SEO / AEO / GEO metadata + Schema.org JSON-LD in <head>.
 */
function rst_theme_head_meta() {
    $theme_uri = esc_url(get_template_directory_uri());
    $site_url  = esc_url(home_url('/'));
    $banner    = $theme_uri . '/src/assets/images/retsol_banner_v2_1798457841118.jpg';
    ?>
    <script>window.RST_THEME_URI = <?php echo wp_json_encode(get_template_directory_uri()); ?>;</script>
    <meta name="description" content="Authorized AIDC distributor and service partner in India for Retsol, Citizen, TSC, Datalogic, Mindeo, Urovo, BarTender, Sunmi, and A-POS barcode printers, scanners, POS systems, and drivers." />
    <meta name="keywords" content="Retail Solutions and Technologies, RST, Retsol, Citizen barcode printer, TSC printer India, Datalogic scanner, Mindeo, Urovo RFID, BarTender software, Sunmi POS, A-POS, thermal receipt printer, barcode scanner driver download" />
    <meta name="robots" content="index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1" />
    <meta name="geo.region" content="IN-TN" />
    <meta name="geo.placename" content="Chennai" />
    <meta name="geo.position" content="13.024835;80.261718" />
    <meta name="ICBM" content="13.024835, 80.261718" />
    <link rel="icon" href="https://www.retailsolution.in/wp-content/uploads/2024/09/logo.png" />

    <!-- OpenGraph -->
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="Retail Solutions &amp; Technologies" />
    <meta property="og:locale" content="en_IN" />
    <meta property="og:url" content="<?php echo $site_url; ?>" />
    <meta property="og:title" content="Retail Solutions &amp; Technologies — Barcode Printers, Scanners &amp; POS India" />
    <meta property="og:description" content="Master distributor and service partner for Retsol, Citizen, TSC, Datalogic, Mindeo, Urovo, BarTender, Sunmi, and A-POS across India." />
    <meta property="og:image" content="<?php echo $banner; ?>" />

    <!-- Twitter / X -->
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content="Retail Solutions &amp; Technologies — Barcode Printers, Scanners &amp; POS India" />
    <meta name="twitter:description" content="Master distributor and service partner for Retsol, Citizen, TSC, Datalogic, Mindeo, Urovo, BarTender, Sunmi, and A-POS across India." />
    <meta name="twitter:image" content="<?php echo $banner; ?>" />

    <!-- Static Schema.org JSON-LD for SEO, AEO & GEO -->
    <script type="application/ld+json">
    {
      "@context": "https://schema.org",
      "@graph": [
        {
          "@type": "Organization",
          "@id": "https://www.retailsolution.in/#organization",
          "name": "Retail Solutions & Technologies",
          "alternateName": "RST",
          "url": "https://www.retailsolution.in/",
          "logo": "https://www.retailsolution.in/wp-content/uploads/2024/09/logo.png",
          "email": "sales@retailsolution.in",
          "telephone": "+91-94426-44933",
          "areaServed": { "@type": "Country", "name": "India" },
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "33, Tiruveedhiamman Koil Street, Ramakrishna Nagar, RA Puram",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "600028",
            "addressCountry": "IN"
          },
          "contactPoint": [
            {
              "@type": "ContactPoint",
              "contactType": "sales",
              "telephone": "+91-94426-44933",
              "email": "sales@retailsolution.in",
              "areaServed": "IN",
              "availableLanguage": ["English", "Tamil", "Hindi"]
            },
            {
              "@type": "ContactPoint",
              "contactType": "technical support",
              "telephone": "+91-94426-44936",
              "areaServed": "IN",
              "availableLanguage": ["English", "Hindi", "Tamil"]
            }
          ],
          "brand": [
            { "@type": "Brand", "name": "Retsol" },
            { "@type": "Brand", "name": "Citizen" },
            { "@type": "Brand", "name": "TSC" },
            { "@type": "Brand", "name": "Datalogic" },
            { "@type": "Brand", "name": "Mindeo" },
            { "@type": "Brand", "name": "Urovo" },
            { "@type": "Brand", "name": "BarTender" },
            { "@type": "Brand", "name": "Sunmi" },
            { "@type": "Brand", "name": "A-POS" }
          ]
        },
        {
          "@type": "LocalBusiness",
          "@id": "https://www.retailsolution.in/#hq",
          "name": "Retail Solutions & Technologies — Head Office",
          "telephone": "+91-94426-44933",
          "email": "sales@retailsolution.in",
          "openingHours": "Mo-Sa 10:00-19:00",
          "address": {
            "@type": "PostalAddress",
            "streetAddress": "33, Tiruveedhiamman Koil Street, Ramakrishna Nagar, RA Puram",
            "addressLocality": "Chennai",
            "addressRegion": "Tamil Nadu",
            "postalCode": "600028",
            "addressCountry": "IN"
          },
          "geo": {
            "@type": "GeoCoordinates",
            "latitude": 13.024835,
            "longitude": 80.261718
          }
        },
        {
          "@type": "WebSite",
          "@id": "https://www.retailsolution.in/#website",
          "url": "https://www.retailsolution.in/",
          "name": "Retail Solutions & Technologies",
          "potentialAction": {
            "@type": "SearchAction",
            "target": "https://www.retailsolution.in/#/products?q={search_term_string}",
            "query-input": "required name=search_term_string"
          }
        }
      ]
    }
    </script>
    <?php
}
add_action('wp_head', 'rst_theme_head_meta', 1);

/**
 * Prevent WP admin bar from covering sticky navbar on front-end for visitors.
 */
add_filter('show_admin_bar', function ($show) {
    return current_user_can('manage_options') ? $show : false;
});

/**
 * Preconnect Google Fonts for faster loading.
 */
function rst_theme_preconnect() {
    echo '<link rel="preconnect" href="https://fonts.googleapis.com" />' . "\n";
    echo '<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />' . "\n";
}
add_action('wp_head', 'rst_theme_preconnect', 0);
