'use strict';
const MANIFEST = 'flutter-app-manifest';
const TEMP = 'flutter-temp-cache';
const CACHE_NAME = 'flutter-app-cache';

const RESOURCES = {"assets/AssetManifest.bin": "2cf417df939740708d8511c8d2eb9868",
"assets/AssetManifest.bin.json": "5435d0bd722d748c55f5bfbb4f9174bf",
"assets/AssetManifest.json": "05be2dd498a52a294778a31d401dd736",
"assets/assets/audio/bg.mp3": "37b714fb451e7d7d135702fcbb96a6b3",
"assets/assets/audio/Bullet.wav": "0ddeaae0d756ec57509487639a045335",
"assets/assets/audio/Coin.mp3": "79b2e0a9e5bc34512e8343b6d1abe03c",
"assets/assets/audio/hit.wav": "82000df119926f36fc35e45e9d917375",
"assets/assets/audio/Jet.mp3": "35b344d3c23768593464a7b8bd759110",
"assets/assets/audio/Jump.mp3": "9f3eec3afe6bc4ed1a1198acd1471954",
"assets/assets/audio/miaw.mp3": "31d61c218106496dd4d867adc704023d",
"assets/assets/audio/platform.mp3": "a83975a1ce1b0e401e91a284745c291b",
"assets/assets/cats/cat1_fall.png": "75cfb0a7a957e1b3006810ed89e223f0",
"assets/assets/cats/cat1_jump.png": "75cfb0a7a957e1b3006810ed89e223f0",
"assets/assets/fonts/DaveysDoodleface.ttf": "944a2b6f684512b360f91e72d8812cbc",
"assets/assets/fonts/pixelsix00.ttf": "2964c8aa368bd3d475436e914233944b",
"assets/assets/images/atlasMap.atlas": "e9c709bb525b6644cb388dddc2457c47",
"assets/assets/images/atlasMap.png": "f1519d27aa9e2d1085379f6041e31e33",
"assets/assets/images/background.png": "e8e14fc564f56d0957824cc0a27708b0",
"assets/assets/images/blackProfile.png": "c919ea95a78b9a21ee37a10d9ec3cc6c",
"assets/assets/images/loki_fall.png": "1f0469eb803b1f27e3a84722333e3ef6",
"assets/assets/images/loki_jump.png": "977e1f3306c5d220e9e447d89f45741a",
"assets/assets/images/mila_fall.png": "36503e66b43b3e300334334e1621a824",
"assets/assets/images/mila_jump.png": "87a62978b89d73c7e665287c63012ff1",
"assets/assets/images/milo_fall.png": "5c15f13c0c3394f2d638c734a35704fa",
"assets/assets/images/milo_jump.png": "5935a4f8c8898902ed7a5adf34754279",
"assets/assets/images/po_fall.png": "8db47ea3305306f97581b0e7eeef3621",
"assets/assets/images/po_jump.png": "16143cbab07df24a4b22e713861271db",
"assets/assets/images/toffee_fall.png": "8dc56d773233e372fb757e21f052ae15",
"assets/assets/images/toffee_jump.png": "ccfbd1068a736f7852495f0ea1857305",
"assets/assets/ui/background.png": "e8e14fc564f56d0957824cc0a27708b0",
"assets/assets/ui/background2.png": "ce1bf0ac2eab69b30aa0330bacef8872",
"assets/assets/ui/BrokenLandPiece_Beige.png": "edc0dd4503fbc477f0da51000a7c1636",
"assets/assets/ui/Characterselectionbg.png": "9b81c0ced1af60f47f779566e74fa6e0",
"assets/assets/ui/csBG1.png": "be91817c09c76b41a60cfc9423719165",
"assets/assets/ui/csBG2.png": "f85c1251ed685f9fa452429585619de8",
"assets/assets/ui/csHeader.png": "4d7d89421b71182687962ec1d2e9fad0",
"assets/assets/ui/HappyCloud.png": "69b407ff9a2c6be64de3819b886154d3",
"assets/assets/ui/heroJump.png": "bd46d9332cf9ee465682a27e271ecae9",
"assets/assets/ui/hsTitle.png": "bd8f5d06e73031e065bafd0cac166305",
"assets/assets/ui/hsTitle1.png": "1f4460b9d7186a0e6fa33d47cf257f1c",
"assets/assets/ui/hsTitle2.png": "f0644265302df48101d0b3f7fea5c357",
"assets/assets/ui/LandPiece_DarkBlue.png": "7a7075d676bf4f9f12e5548342e195d1",
"assets/assets/ui/LandPiece_DarkMulticolored.png": "6f425798897edf3d411cdc6b6949275c",
"assets/assets/ui/r.png": "cc2983799c654fc76803f78f795eaa9a",
"assets/assets/ui/title.png": "3ae279b9d81bbd836d0b6768e78b1962",
"assets/assets/ui/y.png": "50fda197f53a94a079b7062a06dcd825",
"assets/FontManifest.json": "7216a7ee81db425e1acda28c32a2e3a2",
"assets/fonts/MaterialIcons-Regular.otf": "c0ad29d56cfe3890223c02da3c6e0448",
"assets/NOTICES": "34e6a792eaacbcd2f6d8c2f43b6aa057",
"assets/shaders/ink_sparkle.frag": "ecc85a2e95f5e9f53123dcaf8cb9b6ce",
"canvaskit/canvaskit.js": "86e461cf471c1640fd2b461ece4589df",
"canvaskit/canvaskit.js.symbols": "68eb703b9a609baef8ee0e413b442f33",
"canvaskit/canvaskit.wasm": "efeeba7dcc952dae57870d4df3111fad",
"canvaskit/chromium/canvaskit.js": "34beda9f39eb7d992d46125ca868dc61",
"canvaskit/chromium/canvaskit.js.symbols": "5a23598a2a8efd18ec3b60de5d28af8f",
"canvaskit/chromium/canvaskit.wasm": "64a386c87532ae52ae041d18a32a3635",
"canvaskit/skwasm.js": "f2ad9363618c5f62e813740099a80e63",
"canvaskit/skwasm.js.symbols": "80806576fa1056b43dd6d0b445b4b6f7",
"canvaskit/skwasm.wasm": "f0dfd99007f989368db17c9abeed5a49",
"canvaskit/skwasm_st.js": "d1326ceef381ad382ab492ba5d96f04d",
"canvaskit/skwasm_st.js.symbols": "c7e7aac7cd8b612defd62b43e3050bdd",
"canvaskit/skwasm_st.wasm": "56c3973560dfcbf28ce47cebe40f3206",
"favicon.png": "5dcef449791fa27946b3d35ad8803796",
"flutter.js": "76f08d47ff9f5715220992f993002504",
"flutter_bootstrap.js": "70497b4a3aeeabe65f06fb9c33abd6ee",
"icons/Icon-192.png": "ac9a721a12bbc803b44f645561ecb1e1",
"icons/Icon-512.png": "96e752610906ba2a93c65f8abe1645f1",
"icons/Icon-maskable-192.png": "c457ef57daa1d16f64b27b786ec2ea3c",
"icons/Icon-maskable-512.png": "301a7604d45b3e739efc881eb04896ea",
"index.html": "7177fc39cb33c2b81331d142d61af965",
"/": "7177fc39cb33c2b81331d142d61af965",
"main.dart.js": "ceaff459d7ee93542bd9836cedb9f07d",
"manifest.json": "4f84e38845c82a8bb4e4d327110a8fd0",
"version.json": "b24a07baa1c3472ece09ff7a5b2c7974"};
// The application shell files that are downloaded before a service worker can
// start.
const CORE = ["main.dart.js",
"index.html",
"flutter_bootstrap.js",
"assets/AssetManifest.bin.json",
"assets/FontManifest.json"];

// During install, the TEMP cache is populated with the application shell files.
self.addEventListener("install", (event) => {
  self.skipWaiting();
  return event.waitUntil(
    caches.open(TEMP).then((cache) => {
      return cache.addAll(
        CORE.map((value) => new Request(value, {'cache': 'reload'})));
    })
  );
});
// During activate, the cache is populated with the temp files downloaded in
// install. If this service worker is upgrading from one with a saved
// MANIFEST, then use this to retain unchanged resource files.
self.addEventListener("activate", function(event) {
  return event.waitUntil(async function() {
    try {
      var contentCache = await caches.open(CACHE_NAME);
      var tempCache = await caches.open(TEMP);
      var manifestCache = await caches.open(MANIFEST);
      var manifest = await manifestCache.match('manifest');
      // When there is no prior manifest, clear the entire cache.
      if (!manifest) {
        await caches.delete(CACHE_NAME);
        contentCache = await caches.open(CACHE_NAME);
        for (var request of await tempCache.keys()) {
          var response = await tempCache.match(request);
          await contentCache.put(request, response);
        }
        await caches.delete(TEMP);
        // Save the manifest to make future upgrades efficient.
        await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
        // Claim client to enable caching on first launch
        self.clients.claim();
        return;
      }
      var oldManifest = await manifest.json();
      var origin = self.location.origin;
      for (var request of await contentCache.keys()) {
        var key = request.url.substring(origin.length + 1);
        if (key == "") {
          key = "/";
        }
        // If a resource from the old manifest is not in the new cache, or if
        // the MD5 sum has changed, delete it. Otherwise the resource is left
        // in the cache and can be reused by the new service worker.
        if (!RESOURCES[key] || RESOURCES[key] != oldManifest[key]) {
          await contentCache.delete(request);
        }
      }
      // Populate the cache with the app shell TEMP files, potentially overwriting
      // cache files preserved above.
      for (var request of await tempCache.keys()) {
        var response = await tempCache.match(request);
        await contentCache.put(request, response);
      }
      await caches.delete(TEMP);
      // Save the manifest to make future upgrades efficient.
      await manifestCache.put('manifest', new Response(JSON.stringify(RESOURCES)));
      // Claim client to enable caching on first launch
      self.clients.claim();
      return;
    } catch (err) {
      // On an unhandled exception the state of the cache cannot be guaranteed.
      console.error('Failed to upgrade service worker: ' + err);
      await caches.delete(CACHE_NAME);
      await caches.delete(TEMP);
      await caches.delete(MANIFEST);
    }
  }());
});
// The fetch handler redirects requests for RESOURCE files to the service
// worker cache.
self.addEventListener("fetch", (event) => {
  if (event.request.method !== 'GET') {
    return;
  }
  var origin = self.location.origin;
  var key = event.request.url.substring(origin.length + 1);
  // Redirect URLs to the index.html
  if (key.indexOf('?v=') != -1) {
    key = key.split('?v=')[0];
  }
  if (event.request.url == origin || event.request.url.startsWith(origin + '/#') || key == '') {
    key = '/';
  }
  // If the URL is not the RESOURCE list then return to signal that the
  // browser should take over.
  if (!RESOURCES[key]) {
    return;
  }
  // If the URL is the index.html, perform an online-first request.
  if (key == '/') {
    return onlineFirst(event);
  }
  event.respondWith(caches.open(CACHE_NAME)
    .then((cache) =>  {
      return cache.match(event.request).then((response) => {
        // Either respond with the cached resource, or perform a fetch and
        // lazily populate the cache only if the resource was successfully fetched.
        return response || fetch(event.request).then((response) => {
          if (response && Boolean(response.ok)) {
            cache.put(event.request, response.clone());
          }
          return response;
        });
      })
    })
  );
});
self.addEventListener('message', (event) => {
  // SkipWaiting can be used to immediately activate a waiting service worker.
  // This will also require a page refresh triggered by the main worker.
  if (event.data === 'skipWaiting') {
    self.skipWaiting();
    return;
  }
  if (event.data === 'downloadOffline') {
    downloadOffline();
    return;
  }
});
// Download offline will check the RESOURCES for all files not in the cache
// and populate them.
async function downloadOffline() {
  var resources = [];
  var contentCache = await caches.open(CACHE_NAME);
  var currentContent = {};
  for (var request of await contentCache.keys()) {
    var key = request.url.substring(origin.length + 1);
    if (key == "") {
      key = "/";
    }
    currentContent[key] = true;
  }
  for (var resourceKey of Object.keys(RESOURCES)) {
    if (!currentContent[resourceKey]) {
      resources.push(resourceKey);
    }
  }
  return contentCache.addAll(resources);
}
// Attempt to download the resource online before falling back to
// the offline cache.
function onlineFirst(event) {
  return event.respondWith(
    fetch(event.request).then((response) => {
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(event.request, response.clone());
        return response;
      });
    }).catch((error) => {
      return caches.open(CACHE_NAME).then((cache) => {
        return cache.match(event.request).then((response) => {
          if (response != null) {
            return response;
          }
          throw error;
        });
      });
    })
  );
}
