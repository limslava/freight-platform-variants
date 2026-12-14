// Site settings. Edit and upload, no build needed.
window.SITE_CONFIG = {
  MOVIBIDS_URL: "https://movibids.com",
  FREVIGO_URL: "https://frevigo.com",
  CLIENT_CABINET_URL: "",        // FSP client portal, e.g. https://app.movibids.com/portal
  SUPPLIER_CABINET_URL: "",      // FSP supplier cabinet, e.g. https://app.frevigo.com/supplier
  LEAD_EMAIL: "",                // where form requests go if no endpoint, e.g. sales@movibids.com
  CONTACT_EMAIL: "info@movibids.com", // public footer email, independent of forms
  CARRIER_EMAIL: "",             // FreVigo contact, e.g. carriers@frevigo.com
  LEAD_ENDPOINT: "",             // optional URL that accepts POST JSON from forms; empty = opens the visitor's mail app
  PHONE: "+971 55 385 0837",      // shown in the footer
  TELEGRAM_URL: "",              // e.g. https://t.me/movibids ; empty hides Telegram buttons
  METRICA_ID: 0,                 // Yandex Metrica counter number
  GA_ID: "",                     // Google Analytics 4, e.g. G-XXXXXXX
  UMAMI_SITES: {
    "movibids.com": "0c9806fe-3d45-4690-ac0c-f13399f048c4",
    "movibids.ru": "fe001d0d-8781-4467-b9a9-9807647b8263"
  },
  DEMO: true,                    // true shows the "sample rates" note; set false once real rates are in data/rates.js
  ESCROW: false,                 // true shows the safe-payment promise; switch on only when the bank partner is live
  DEFAULT_LANG: "en",            // "en" or "ru"
  AUTO_LANG: false               // true = Russian for visitors whose browser is in Russian
};
