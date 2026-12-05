/**
 * Copyright 2018 Google Inc. All Rights Reserved.
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *     http://www.apache.org/licenses/LICENSE-2.0
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

// If the loader is already loaded, just stop.
if (!self.define) {
  let registry = {};

  // Used for `eval` and `importScripts` where we can't get script URL by other means.
  // In both cases, it's safe to use a global var because those functions are synchronous.
  let nextDefineUri;

  const singleRequire = (uri, parentUri) => {
    uri = new URL(uri + ".js", parentUri).href;
    return registry[uri] || (
      
        new Promise(resolve => {
          if ("document" in self) {
            const script = document.createElement("script");
            script.src = uri;
            script.onload = resolve;
            document.head.appendChild(script);
          } else {
            nextDefineUri = uri;
            importScripts(uri);
            resolve();
          }
        })
      
      .then(() => {
        let promise = registry[uri];
        if (!promise) {
          throw new Error(`Module ${uri} didn’t register its module`);
        }
        return promise;
      })
    );
  };

  self.define = (depsNames, factory) => {
    const uri = nextDefineUri || ("document" in self ? document.currentScript.src : "") || location.href;
    if (registry[uri]) {
      // Module is already loading or loaded.
      return;
    }
    let exports = {};
    const require = depUri => singleRequire(depUri, uri);
    const specialDeps = {
      module: { uri },
      exports,
      require
    };
    registry[uri] = Promise.all(depsNames.map(
      depName => specialDeps[depName] || require(depName)
    )).then(deps => {
      factory(...deps);
      return exports;
    });
  };
}
define(['./workbox-7e5eb42b'], (function (workbox) { 'use strict';

  self.skipWaiting();
  workbox.clientsClaim();
  /**
   * The precacheAndRoute() method efficiently caches and responds to
   * requests for URLs in the manifest.
   * See https://goo.gl/S9QRab
   */
  workbox.precacheAndRoute([{
    "url": "pwa-maskable-512x512.png",
    "revision": "051a29d604c3d6cf3b9af89c8a31f14f"
  }, {
    "url": "pwa-512x512.png",
    "revision": "7417d6e41d609c60ff19af6484e32ef2"
  }, {
    "url": "pwa-192x192.png",
    "revision": "1624a45f6b886011c93260cc267eea93"
  }, {
    "url": "index.html",
    "revision": "9a2312e14feaa50c47555c1bb0cbcbb0"
  }, {
    "url": "icon.svg",
    "revision": "3c0b9e146118078e02d3ed60c02a1d1f"
  }, {
    "url": "apple-touch-icon.png",
    "revision": "aee20607a30d38a54da79812b172740b"
  }, {
    "url": "assets/workbox-window.prod.es5-Bd17z0YL.js",
    "revision": null
  }, {
    "url": "assets/index-DfnRJ4s9.css",
    "revision": null
  }, {
    "url": "assets/index-DAP5_hRU.js",
    "revision": null
  }, {
    "url": "assets/ibm-plex-sans-arabic-latin-700-normal-BzSf6GNr.woff2",
    "revision": null
  }, {
    "url": "assets/ibm-plex-sans-arabic-latin-600-normal-KrqB56Mw.woff2",
    "revision": null
  }, {
    "url": "assets/ibm-plex-sans-arabic-latin-500-normal-Cd6jVIg7.woff2",
    "revision": null
  }, {
    "url": "assets/ibm-plex-sans-arabic-latin-400-normal-Bo5KPYvw.woff2",
    "revision": null
  }, {
    "url": "assets/ibm-plex-sans-arabic-arabic-700-normal-DrtBj6UE.woff2",
    "revision": null
  }, {
    "url": "assets/ibm-plex-sans-arabic-arabic-600-normal-0pRdybE_.woff2",
    "revision": null
  }, {
    "url": "assets/ibm-plex-sans-arabic-arabic-500-normal-C4MQITzh.woff2",
    "revision": null
  }, {
    "url": "assets/ibm-plex-sans-arabic-arabic-400-normal-CyU-ddYS.woff2",
    "revision": null
  }, {
    "url": "assets/ibm-plex-mono-latin-600-normal-BgSNZQsw.woff2",
    "revision": null
  }, {
    "url": "assets/ibm-plex-mono-latin-500-normal-DSY6xOcd.woff2",
    "revision": null
  }, {
    "url": "assets/ibm-plex-mono-latin-400-normal-DMJ8VG8y.woff2",
    "revision": null
  }, {
    "url": "assets/alexandria-latin-800-normal-C5I2bHKQ.woff2",
    "revision": null
  }, {
    "url": "assets/alexandria-latin-700-normal-9QjHO7f_.woff2",
    "revision": null
  }, {
    "url": "assets/alexandria-latin-600-normal-Cb47BBea.woff2",
    "revision": null
  }, {
    "url": "assets/alexandria-latin-500-normal-o9m_ToVq.woff2",
    "revision": null
  }, {
    "url": "assets/alexandria-latin-400-normal-B5n5wvSf.woff2",
    "revision": null
  }, {
    "url": "assets/alexandria-arabic-800-normal-D_Q5AF3a.woff2",
    "revision": null
  }, {
    "url": "assets/alexandria-arabic-700-normal-D0In6rsA.woff2",
    "revision": null
  }, {
    "url": "assets/alexandria-arabic-600-normal-CG1onHtq.woff2",
    "revision": null
  }, {
    "url": "assets/alexandria-arabic-500-normal-Dphr8v-Z.woff2",
    "revision": null
  }, {
    "url": "assets/alexandria-arabic-400-normal-DeffmtNo.woff2",
    "revision": null
  }, {
    "url": "manifest.webmanifest",
    "revision": "0fb74ee6922e16923ad36107a1ad7b2b"
  }], {});
  workbox.cleanupOutdatedCaches();
  workbox.registerRoute(new workbox.NavigationRoute(workbox.createHandlerBoundToURL("index.html")));

}));
