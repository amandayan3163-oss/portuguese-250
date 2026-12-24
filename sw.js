const CACHE_VERSION = 'pt250-v10.0.0';
const SHELL_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './assets/apple-touch-icon.png',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/avatars/parrot_s1_daily.png',
  './assets/avatars/parrot_s2_chef.png',
  './assets/avatars/parrot_s3_travel.png',
  './assets/avatars/parrot_s4_surf.png',
  './assets/avatars/parrot_s5_shop.png',
  './assets/avatars/parrot_s6_samba.png',
  './assets/avatars/parrot_s7_biz.png',
  './assets/avatars/parrot_s8_doctor.png',
  './assets/avatars/parrot_s9_home.png',
  './assets/avatars/parrot_s10_grad.png',
  './assets/avatars/parrot_megaphone.png',
  './assets/avatars/parrot_speaker.png',
  './assets/avatars/parrot_teacher.png',
  './assets/avatars/parrot_victory.png',
  './assets/avatars/parrot_trophy.png',
  './assets/avatars/parrot_champ_leap.png',
  './assets/avatars/parrot_party.png',
  './assets/avatars/parrot_diamond.png',
  './assets/avatars/parrot_boss_robot.png',
  './assets/avatars/parrot_chest_open.png',
  './assets/avatars/parrot_chest_gold.png',
  './assets/avatars/parrot_chest_blue.png',
  './assets/avatars/parrot_chest_purple.png',
  './assets/avatars/parrot_chest_med.png',
  './assets/avatars/parrot_castle_gold.png',
  './assets/ui/emblem_blitz.png',
  './assets/ui/emblem_celpe.png',
  './assets/ui/emblem_call.png',
  './assets/ui/emblem_box.png',
  './assets/ui/emblem_games.png',
  './assets/ui/emblem_furnace.png',
  './assets/ui/emblem_star.png',
  './src/app.js',
  './src/db/indexeddb.js',
  './src/engine/srs-cross-modal.js',
  './src/engine/audio-eval.js',
  './src/engine/groq-whisper.js',
  './src/engine/gacha-streak.js',
  './src/engine/mini-games.js',
  './src/ui/duo-v3.css',
  './src/ui/v8.css',
  './src/ui/v9-theme.css',
  './src/ui/v8-views.js',
  './src/ui/v9-screens.js',
  './src/engine/v8-audio-tools.js',
  './src/engine/v9-juice.js',
  './data/v8/grammar-arcade-data.js',
  './src/ui/mascots.js',
  './data/manifest.json',
  './data/audio_manifest.json',
  './data/schemas/sentence.schema.json',
  './data/tiers/tier-t1-001.js',
  './data/tiers/tier-t2-001.js',
  './data/tiers/tier-t2-002.js',
  './data/tiers/tier-t3-001.js',
  './data/tiers/tier-t3-002.js',
  './data/vocab/manifest.json',
  './data/vocab/vocab-t1-t2.js',
  './data/vocab/dict-extra.js',
  './data/curriculum/three-year-engine.js',
  './data/curriculum/extra-scenes-engine.js',
  './data/languages/english-pack.js',
  './data/languages/pt-europe-pack.js',
  './data/courses/en-course.js',
  './data/courses/pt-pt-course.js',
  './data/courses/polyglot-engine.js',
  './data/courses/registry.js',
  './data/courses/packs/romance-pack.js',
  './data/courses/packs/germanic-sea-pack.js',
  './data/courses/packs/asian-pack.js',
  './data/calls/voice-calls.js',
  './data/calls/voice-calls-extra.js',
  './data/citizenship/oral_qa.json',
  './data/citizenship/topic_cards.json',
  './data/citizenship/writing_templates.json',
  './data/citizenship/listening_briefs.json'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE_VERSION).then(c => c.addAll(SHELL_ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION && k !== 'pt250-audio-v2').map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin === location.origin) {
    e.respondWith(
      caches.match(e.request).then(cached => {
        const net = fetch(e.request).then(res => {
          if (res && res.status === 200) {
            const copy = res.clone();
            caches.open(CACHE_VERSION).then(c => c.put(e.request, copy));
          }
          return res;
        }).catch(() => cached);
        return cached || net;
      })
    );
  }
});
