// Analytics for secondary pages (routes, news, privacy). Settings in /config.js
{const CFG=window.SITE_CONFIG||{};const add=(src,attrs)=>{const sc=document.createElement('script');sc.async=1;sc.src=src;Object.entries(attrs||{}).forEach(([k,v])=>sc.setAttribute(k,v));document.head.appendChild(sc)};
if(CFG.METRICA_ID){window.ym=window.ym||function(){(ym.a=ym.a||[]).push(arguments)};ym.l=+new Date();add('https://mc.yandex.ru/metrika/tag.js');ym(CFG.METRICA_ID,'init',{clickmap:true,trackLinks:true,accurateTrackBounce:true,webvisor:true})}
if(CFG.GA_ID){window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',CFG.GA_ID);add('https://www.googletagmanager.com/gtag/js?id='+encodeURIComponent(CFG.GA_ID))}
const lane=document.body.dataset.lane;if(lane){if(window.ym&&CFG.METRICA_ID)ym(CFG.METRICA_ID,'reachGoal','route_page_view',{lane});if(window.gtag&&CFG.GA_ID)gtag('event','route_page_view',{lane})}}

(() => {
  const hostname = location.hostname.replace(/^www\./, '');
  const websiteId = window.SITE_CONFIG?.UMAMI_SITES?.[hostname];
  if (!websiteId) return;

  window.movibidsAnalyticsPayload = (_type, payload) => {
    if (payload.referrer) {
      try {
        payload.referrer = new URL(payload.referrer).origin;
      } catch {
        delete payload.referrer;
      }
    }
    return payload;
  };

  const script = document.createElement('script');
  script.async = true;
  script.src = '/_analytics/script.js';
  script.dataset.hostUrl = location.origin + '/_analytics';
  script.dataset.websiteId = websiteId;
  script.dataset.excludeSearch = 'true';
  script.dataset.excludeHash = 'true';
  script.dataset.doNotTrack = 'true';
  script.dataset.beforeSend = 'movibidsAnalyticsPayload';
  document.head.appendChild(script);

  document.addEventListener('click', event => {
    const link = event.target?.closest?.('a[data-contact-event]');
    if (link) window.umami?.track(link.dataset.contactEvent);
  });
})();
