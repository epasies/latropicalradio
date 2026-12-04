/* ==========================================================
   La Tropical Radio – player
   Sin dependencias. Uso:
     TropicalPlayer(document.getElementById('player'), {
       url: 'https://s28.myradiostream.com/27372'
     });
   ========================================================== */
(function () {
  'use strict';

  /* Iconos: Font Awesome Free 5 (CC BY 4.0, fontawesome.com) y los de play/pausa propios */
  var ICONS = {
      "history": "<svg viewBox=\"0 -32 512 576\" aria-hidden=\"true\"><path transform=\"matrix(1 0 0 -1 0 448)\" d=\"M504 192.469c0.25293 -136.64 -111.18 -248.372 -247.82 -248.468c-59.0146 -0.0419922 -113.223 20.5303 -155.821 54.9111c-11.0771 8.93945 -11.9053 25.541 -1.83984 35.6064l11.2676 11.2676c8.6084 8.6084 22.3525 9.55078 31.8906 1.9834 c31.3848 -24.9043 71.1045 -39.7695 114.323 -39.7695c101.705 0 184 82.3105 184 184c0 101.705 -82.3105 184 -184 184c-48.8145 0 -93.1494 -18.9688 -126.068 -49.9316l50.7539 -50.7539c10.0801 -10.0801 2.94141 -27.3145 -11.3125 -27.3145h-145.373 c-8.83691 0 -16 7.16309 -16 16v145.373c0 14.2539 17.2344 21.3926 27.3145 11.3135l49.3711 -49.3711c44.5234 42.5488 104.866 68.6846 171.314 68.6846c136.81 0 247.747 -110.78 248 -247.531zM323.088 113.685c-8.1377 -10.4629 -23.2158 -12.3467 -33.6787 -4.20996 l-65.4092 50.874v135.651c0 13.2549 10.7451 24 24 24h16c13.2549 0 24 -10.7451 24 -24v-104.349l40.7012 -31.6572c10.4629 -8.13672 12.3477 -23.2158 4.20996 -33.6787z\"/></svg>",
      "close": "<svg viewBox=\"-112 -32 576 576\" aria-hidden=\"true\"><path transform=\"matrix(1 0 0 -1 0 448)\" d=\"M242.72 192l100.07 -100.07c12.2803 -12.29 12.2803 -32.1992 0 -44.4795l-22.2402 -22.2402c-12.2803 -12.2803 -32.2002 -12.2803 -44.4795 0l-100.07 100.07l-100.07 -100.07c-12.2793 -12.2803 -32.1992 -12.2803 -44.4795 0l-22.2402 22.2402 c-12.2803 12.29 -12.2803 32.2002 0 44.4795l100.07 100.07l-100.07 100.07c-12.2803 12.29 -12.2803 32.1992 0 44.4795l22.2402 22.2402c12.29 12.2803 32.2002 12.2803 44.4795 0l100.07 -100.07l100.07 100.07c12.29 12.2803 32.1992 12.2803 44.4795 0 l22.2402 -22.2402c12.2803 -12.29 12.2803 -32.2002 0 -44.4795z\"/></svg>",
      "vol3": "<svg viewBox=\"0 -32 576 576\" aria-hidden=\"true\"><path transform=\"matrix(1 0 0 -1 0 448)\" d=\"M215.03 376.95c15.0098 15.0098 40.9697 4.49023 40.9697 -16.9697v-335.961c0 -21.4395 -25.9404 -32 -40.9697 -16.9697l-88.9707 88.9502h-102.06c-13.2598 0 -24 10.75 -24 24v144c0 13.2598 10.7402 24 24 24h102.06zM448.35 428.03 c79.9199 -52.46 127.65 -140.7 127.65 -236.03s-47.7305 -183.58 -127.65 -236.04c-11.5801 -7.61035 -26.4697 -3.75977 -33.5098 6.9502c-7.33984 11.1602 -4.21973 26.1797 6.9502 33.5c66.2695 43.4902 105.82 116.6 105.82 195.58 c0 78.9795 -39.5508 152.09 -105.82 195.58c-11.1699 7.33008 -14.29 22.3398 -6.9502 33.5098c7.33008 11.1895 22.3398 14.2803 33.5098 6.9502zM480 192c0 -63.54 -32.0596 -121.94 -85.7695 -156.24c-12 -7.67969 -26.6104 -2.89941 -33.1201 7.45996 c-7.09082 11.29 -3.78027 26.2207 7.40918 33.3604c39.75 25.3896 63.4805 68.5303 63.4805 115.42s-23.7305 90.0303 -63.4805 115.42c-11.1895 7.15039 -14.5 22.0801 -7.40918 33.3604c7.08984 11.2793 21.9297 14.5996 33.1201 7.45996 c53.71 -34.2998 85.7695 -92.71 85.7695 -156.24zM338.23 268.87c28.2393 -15.54 45.7793 -44.9805 45.7793 -76.8604s-17.54 -61.3301 -45.7695 -76.8799c-11.5605 -6.34961 -26.1807 -2.20996 -32.6104 9.4502c-6.38965 11.6104 -2.16016 26.2002 9.4502 32.6104 c12.9004 7.08984 20.9199 20.4297 20.9199 34.8096c0 14.3701 -8.01953 27.7197 -20.9297 34.8096c-11.6104 6.41016 -15.8398 21 -9.4502 32.6104c6.41992 11.6104 21.0303 15.7803 32.6104 9.4502z\"/></svg>",
      "vol2": "<svg viewBox=\"0 -32 576 576\" aria-hidden=\"true\"><path transform=\"matrix(1 0 0 -1 0 448)\" d=\"M215.03 375.96c15.0098 15 40.9697 4.49023 40.9697 -16.9795v-335.961c0 -21.4395 -25.9404 -32 -40.9697 -16.9697l-88.9707 88.9502h-102.06c-13.2598 0 -24 10.75 -24 24v144c0 13.2598 10.7402 24 24 24h102.06zM338.23 267.88 c28.2393 -15.5498 45.7793 -44.9902 45.7793 -76.8701s-17.54 -61.3301 -45.7695 -76.8799c-11.5605 -6.34961 -26.1807 -2.20996 -32.6104 9.4502c-6.38965 11.6104 -2.16016 26.2002 9.4502 32.6104c12.9004 7.08984 20.9199 20.4297 20.9199 34.8096 s-8.01953 27.7197 -20.9297 34.8203c-11.6104 6.41016 -15.8398 21 -9.4502 32.6094c6.41992 11.6104 21.0303 15.7803 32.6104 9.4502z\"/></svg>",
      "vol1": "<svg viewBox=\"0 -32 576 576\" aria-hidden=\"true\"><path transform=\"matrix(1 0 0 -1 0 448)\" d=\"M215 377c15 15 41 4.46973 41 -17v-336c0 -21.4697 -26 -32 -41 -17l-88.9404 89h-102.06c-13.2461 0 -24 10.7539 -24 24v144c0 13.2461 10.7539 24 24 24h102z\"/></svg>",
      "mute": "<svg viewBox=\"0 -32 576 576\" aria-hidden=\"true\"><path transform=\"matrix(1 0 0 -1 0 448)\" d=\"M215.03 376.95c15.0098 15.0098 40.9697 4.49023 40.9697 -16.9697v-335.961c0 -21.4395 -25.9404 -32 -40.9697 -16.9697l-88.9707 88.9502h-102.06c-13.2598 0 -24 10.75 -24 24v144c0 13.2598 10.7402 24 24 24h102.06zM461.64 192l45.6406 -45.6396 c6.2998 -6.30078 6.2998 -16.5205 0 -22.8203l-22.8203 -22.8203c-6.2998 -6.2998 -16.5195 -6.2998 -22.8203 0l-45.6396 45.6406l-45.6299 -45.6299c-6.2998 -6.30078 -16.5205 -6.30078 -22.8203 0l-22.8193 22.8193c-6.30078 6.2998 -6.30078 16.5205 0 22.8203 l45.6299 45.6299l-45.6406 45.6396c-6.2998 6.30078 -6.2998 16.5205 0 22.8203l22.8203 22.8203c6.2998 6.2998 16.5195 6.2998 22.8203 0l45.6396 -45.6406l45.6396 45.6406c6.30078 6.2998 16.5205 6.2998 22.8203 0l22.8203 -22.8203 c6.2998 -6.2998 6.2998 -16.5195 0 -22.8203z\"/></svg>",
      "play": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12,0.5C5.6,0.5,0.5,5.6,0.5,12S5.6,23.5,12,23.5S23.5,18.4,23.5,12S18.4,0.5,12,0.5z M8.9,17.8V6.2L18,12L8.9,17.8z\"/></svg>",
      "pause": "<svg viewBox=\"0 0 24 24\" aria-hidden=\"true\"><path d=\"M12,0.5C5.6,0.5,0.5,5.6,0.5,12S5.6,23.5,12,23.5S23.5,18.4,23.5,12S18.4,0.5,12,0.5z M10.5,17.1H7.6V6.9h2.9V17.1z M16.4,17.1h-2.9V6.9h2.9V17.1z\"/></svg>"
  };

  var DEFAULTS = {
    url: '',                       // servidor Shoutcast v2
    streamPath: '/stream?icy=http',
    sid: 1,
    pollEvery: 12000,              // ms entre consultas de "qué suena" (parado)
    pollEveryPlaying: 4000,        // ms entre consultas mientras se escucha (sincronía más fina)
    syncDelay: 13,                 // segundos extra de retraso del servidor (súbelo si el título se adelanta, bájalo si se atrasa)
    rpm: 6,                        // velocidad de giro: 6 = una vuelta cada 10 s (un single real gira a 45)
    spinUp: 0.9,                   // segundos en alcanzar la velocidad
    spinDown: 1.6,                 // segundos en pararse
    volume: 0.75,
    historySize: 5,
    defaultArtist: 'La Tropical',
    defaultTitle: 'Tropical vibes with an electronic twist',
    // Galletas de La Tropical para canciones sin carátula: van rotando A → B → C → D → A…
    labels: ['img/vinilo/galleta-A.webp', 'img/vinilo/galleta-B.webp', 'img/vinilo/galleta-C.webp', 'img/vinilo/galleta-D.webp'],
    // Si no se puede conectar con el servidor de la radio
    maintenanceLabel: 'img/vinilo/galleta-maintenance.webp',
    maintenanceArtist: 'SERVER UNDER MAINTENANCE!',
    maintenanceTitle: '(Disculpen las molestias)',
    maintenanceAfter: 2,           // fallos seguidos antes de mostrarlo (evita avisos por un corte puntual)
    // Cuñas de la radio (artista "LATROPICAL" / "La Tropical" o título con "Jingle"):
    // no salen en Last Played Songs ni se muestra su texto; gira la galleta de La Tropical
    isStation: function (song) {
      return /^la\s*tropical\b/i.test(song.artist) || /\bjingle\b/i.test(song.title);
    }
  };

  /* ---------- Utilidades ---------- */

  var jsonpCount = 0;
  function jsonp(url, timeout) {
    return new Promise(function (resolve, reject) {
      var name = '__tp_cb' + (++jsonpCount);
      var script = document.createElement('script');
      var timer = setTimeout(function () { finish(); reject(new Error('timeout')); }, timeout || 10000);
      function finish() {
        clearTimeout(timer);
        delete window[name];
        script.remove();
      }
      window[name] = function (data) { finish(); resolve(data); };
      script.onerror = function () { finish(); reject(new Error('network error')); };
      script.src = url + (url.indexOf('?') < 0 ? '?' : '&') + 'callback=' + name;
      document.head.appendChild(script);
    });
  }

  function el(tag, className) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    return node;
  }

  // "Artista - Canción" → { artist, title }
  function splitSong(text) {
    text = (text || '').trim();
    var i = text.indexOf(' - ');
    var sep = 3;
    if (i < 0) { i = text.indexOf('-'); sep = 1; }
    if (i < 0) return { artist: '', title: text };
    return { artist: text.slice(0, i).trim(), title: text.slice(i + sep).trim() };
  }

  // Limpia artista y título para buscar la carátula
  function searchTerm(artist, title) {
    artist = artist.toLowerCase().split(/\s+(?:&|feat\.?|ft\.?|featuring|x|vs\.?)\s+|,/)[0];
    title = title.toLowerCase()
      .replace(/\s*[\(\[].*?[\)\]]/g, '')            // (Original Mix), [Remix]...
      .split(/\s+(?:feat\.?|ft\.?|featuring)\s+/)[0];
    return (artist + ' ' + title).trim();
  }

  var coverCache = {};
  function findCover(artist, title) {
    var term = searchTerm(artist, title);
    if (!term) return Promise.resolve(null);
    if (term in coverCache) return Promise.resolve(coverCache[term]);
    var url = 'https://itunes.apple.com/search?term=' + encodeURIComponent(term) +
              '&media=music&entity=song&limit=1';
    return jsonp(url).then(function (data) {
      var r = data && data.results && data.results[0];
      var cover = r && r.artworkUrl100 ? r.artworkUrl100.replace(/100x100(bb)?/, '600x600bb') : null;
      coverCache[term] = cover;
      return cover;
    }).catch(function () { return null; });
  }

  function preload(src) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.onload = function () { resolve(src); };
      img.onerror = reject;
      img.src = src;
    });
  }

  function storage(key, value) {
    try {
      if (value === undefined) return localStorage.getItem(key);
      localStorage.setItem(key, value);
    } catch (e) { return null; }
  }

  function clamp(v) { return Math.min(1, Math.max(0, v)); }

  /* ---------- Texto en desplazamiento ----------
     Si un texto no cabe en su caja, se desplaza en bucle hacia la izquierda.
     Artista y canción forman un grupo: si se mueven los dos, van sincronizados
     (mismo recorrido y velocidad); el que cabe se queda quieto.
     La separación mínima entre el final y la repetición la marca --tp-mq-gap en el CSS. */

  var MARQUEE_SPEED = 35;                    // píxeles por segundo
  var marqueeGroups = new Set();
  var marqueeObserver = window.ResizeObserver ? new ResizeObserver(function (entries) {
    entries.forEach(function (e) { if (e.target._mqGroup) fitMarquee(e.target._mqGroup); });
  }) : null;

  function marquee(nodes, texts) {
    nodes.forEach(function (node, i) {
      node.classList.add('tp-mq');
      node.textContent = '';
      var track = node.appendChild(el('span', 'tp-mq-track'));
      track.appendChild(el('span', 'tp-mq-text')).textContent = texts[i];
      if (!node._mqGroup && marqueeObserver) marqueeObserver.observe(node);
      node._mqGroup = nodes;
    });
    marqueeGroups.add(nodes);
    fitMarquee(nodes);
  }

  function fitMarquee(nodes) {
    // 1. Todo quieto y sin copias
    nodes.forEach(function (node) {
      var track = node.firstChild;
      if (!track) return;
      while (track.children.length > 1) track.lastChild.remove();
      track.style.columnGap = '';
      node.classList.remove('is-scrolling');
    });
    if (!nodes[0].isConnected) { marqueeGroups.delete(nodes); return; }

    // 2. Qué textos no caben
    var over = nodes.map(function (node) {
      var width = node.firstChild.firstChild.getBoundingClientRect().width;
      return { node: node, width: width, over: width > node.clientWidth + 1 };
    }).filter(function (m) { return m.over; });
    if (!over.length) return;

    // 3. Mismo recorrido para todos: el del texto más largo + la separación
    var gap = parseFloat(getComputedStyle(over[0].node.firstChild).columnGap) || 0;
    var distance = Math.max.apply(null, over.map(function (m) { return m.width; })) + gap;
    var duration = (distance / MARQUEE_SPEED).toFixed(2) + 's';

    over.forEach(function (m) {
      var track = m.node.firstChild;
      var copy = track.firstChild.cloneNode(true);
      copy.setAttribute('aria-hidden', 'true');
      track.appendChild(copy);
      track.style.columnGap = (distance - m.width) + 'px';   // el más corto deja más hueco
      m.node.style.setProperty('--tp-mq-distance', distance + 'px');
      m.node.style.setProperty('--tp-mq-duration', duration);
    });
    void nodes[0].offsetWidth;               // reinicia las animaciones a la vez
    over.forEach(function (m) { m.node.classList.add('is-scrolling'); });
  }

  // Cuando termina de cargar la tipografía, los anchos cambian: se vuelve a medir
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { marqueeGroups.forEach(fitMarquee); });
  }

  /* ---------- Player ---------- */

  window.TropicalPlayer = function (root, options) {
    var o = Object.assign({}, DEFAULTS, options);
    var touch = window.matchMedia('(pointer: coarse)').matches;

    /* --- Estructura --- */
    root.classList.add('tp');
    root.innerHTML =
      '<div class="tp-deck">' +
        '<div class="tp-turntable">' +
          '<div class="tp-disc">' +
            '<img class="tp-vinyl" src="img/vinilo/vinilo.webp" alt="">' +
            '<div class="tp-label tp-label-backing"></div>' +
            '<div class="tp-label tp-label-default"></div>' +
            '<div class="tp-label tp-cover"></div>' +
            '<div class="tp-label tp-cover"></div>' +
          '</div>' +
          '<img class="tp-reflection" src="img/vinilo/reflejo.webp" alt="">' +
        '</div>' +
        '<div class="tp-history-panel" aria-hidden="true">' +
          '<div class="tp-history-title">Last Played Songs</div>' +
          '<ol class="tp-history-list"></ol>' +
        '</div>' +
        '<button type="button" class="tp-btn tp-play" aria-label="Play"></button>' +
        '<button type="button" class="tp-btn tp-history" aria-label="Last played songs"></button>' +
        '<button type="button" class="tp-btn tp-volume" aria-label="Volume"></button>' +
        '<div class="tp-vol" role="slider" tabindex="-1" aria-label="Volume" aria-valuemin="0" aria-valuemax="100">' +
          '<div class="tp-vol-track"><div class="tp-vol-fill"></div><div class="tp-vol-knob"></div></div>' +
        '</div>' +
      '</div>' +
      '<div class="tp-info" aria-live="polite">' +
        '<div class="tp-artist"></div>' +
        '<div class="tp-title"></div>' +
      '</div>';

    var q = function (s) { return root.querySelector(s); };
    var disc = q('.tp-disc');
    var covers = root.querySelectorAll('.tp-cover');
    var btnPlay = q('.tp-play');
    var btnHistory = q('.tp-history');
    var btnVolume = q('.tp-volume');
    var vol = q('.tp-vol');
    var volTrack = q('.tp-vol-track');
    var info = q('.tp-info');
    var artistEl = q('.tp-artist');
    var titleEl = q('.tp-title');
    var historyList = q('.tp-history-list');

    btnPlay.innerHTML = ICONS.play;
    btnHistory.innerHTML = ICONS.history;

    /* --- Audio --- */
    var audio = new Audio();
    audio.preload = 'none';
    var streamSrc = o.url + o.streamPath;
    var wantPlay = false;
    var isPlaying = false;

    var savedVol = parseFloat(storage('tp-volume'));
    audio.volume = isNaN(savedVol) ? o.volume : clamp(savedVol);

    function play() {
      wantPlay = true;
      root.classList.add('is-loading');
      audio.src = streamSrc;                 // siempre en directo, sin retraso acumulado
      var p = audio.play();
      if (p && p.catch) p.catch(function () { stop(); });
    }

    function stop() {
      wantPlay = false;
      audio.pause();
      audio.removeAttribute('src');          // corta la descarga del stream
      audio.load();
      root.classList.remove('is-loading');
      setPlaying(false);
      flushPending();
    }

    function setPlaying(on) {
      var changed = isPlaying !== on;
      isPlaying = on;
      if (changed && on && typeof pollLoop === 'function') pollLoop();   // al empezar a sonar: consulta ya y pasa a cada 4 s
      btnPlay.innerHTML = on ? ICONS.pause : ICONS.play;
      btnPlay.setAttribute('aria-label', on ? 'Stop' : 'Play');
      spinTo(on ? 1 : 0);
      if ('mediaSession' in navigator) navigator.mediaSession.playbackState = on ? 'playing' : 'paused';
    }

    function onAudioRunning() {
      if (!wantPlay) return;
      root.classList.remove('is-loading');
      if (!isPlaying) setPlaying(true);
      else spinTo(1);
    }

    audio.addEventListener('playing', onAudioRunning);
    // Respaldo: hay navegadores que no avisan con "playing" en streams en directo
    audio.addEventListener('timeupdate', function () { if (audio.currentTime > 0 && !audio.paused) onAudioRunning(); });
    audio.addEventListener('waiting', function () { if (wantPlay) { root.classList.add('is-loading'); spinTo(0.35); } });
    audio.addEventListener('error', function () { if (wantPlay) stop(); });

    btnPlay.addEventListener('click', function () {
      if (wantPlay) stop(); else play();
    });

    /* --- Giro del vinilo --- */
    var angle = 0, speed = 0, target = 0, last = null, running = false;
    var maxSpeed = o.rpm * 360 / 60;         // grados por segundo

    function spinTo(level) {
      target = level;
      if (!running) { running = true; last = null; requestAnimationFrame(frame); }
    }

    function frame(now) {
      if (last === null) last = now;
      var dt = Math.max(0, Math.min((now - last) / 1000, 0.1));
      last = now;
      var goal = target * maxSpeed;
      var rate = maxSpeed / (goal > speed ? o.spinUp : o.spinDown);
      if (speed < goal) speed = Math.min(goal, speed + rate * dt);
      else speed = Math.max(goal, speed - rate * dt);
      angle = (angle + speed * dt) % 360;
      disc.style.transform = 'rotate(' + angle.toFixed(2) + 'deg)';
      if (speed > 0 || target > 0) requestAnimationFrame(frame);
      else running = false;
    }

    /* --- Volumen --- */
    function renderVolume() {
      var v = audio.muted ? 0 : audio.volume;
      btnVolume.innerHTML = v === 0 ? ICONS.mute : v < 0.34 ? ICONS.vol1 : v < 0.67 ? ICONS.vol2 : ICONS.vol3;
      vol.style.setProperty('--v', v);
      vol.setAttribute('aria-valuenow', Math.round(v * 100));
    }

    function setVolume(v) {
      audio.volume = clamp(v);
      audio.muted = false;
      storage('tp-volume', audio.volume);
      renderVolume();
    }

    function volumeFromPointer(e) {
      var r = volTrack.getBoundingClientRect();
      setVolume((r.bottom - e.clientY) / r.height);
    }

    vol.addEventListener('pointerdown', function (e) {
      e.preventDefault();
      vol.setPointerCapture(e.pointerId);
      vol.classList.add('is-dragging');
      volumeFromPointer(e);
    });
    vol.addEventListener('pointermove', function (e) {
      if (vol.hasPointerCapture(e.pointerId)) volumeFromPointer(e);
    });
    vol.addEventListener('pointerup', function () { vol.classList.remove('is-dragging'); });
    vol.addEventListener('keydown', function (e) {
      var step = { ArrowUp: 0.05, ArrowRight: 0.05, ArrowDown: -0.05, ArrowLeft: -0.05 }[e.key];
      if (step) { e.preventDefault(); setVolume(audio.volume + step); }
      if (e.key === 'Escape') closeVolume();
    });

    // Rueda del ratón sobre el icono o la barra
    [btnVolume, vol].forEach(function (node) {
      node.addEventListener('wheel', function (e) {
        e.preventDefault();
        root.classList.add('is-volume-open');
        setVolume(audio.volume + (e.deltaY < 0 ? 0.05 : -0.05));
      }, { passive: false });
    });

    function closeVolume() { root.classList.remove('is-volume-open'); }

    btnVolume.addEventListener('click', function (e) {
      e.stopPropagation();
      if (touch) {                           // en móvil el volumen va con los botones del teléfono
        audio.muted = !audio.muted;
        renderVolume();
      } else if (root.classList.toggle('is-volume-open')) {
        vol.focus({ preventScroll: true });
      }
    });

    document.addEventListener('pointerdown', function (e) {
      if (!e.target.closest('.tp-vol, .tp-volume')) closeVolume();
    });

    vol.tabIndex = 0;
    renderVolume();

    /* --- Historial --- */
    btnHistory.addEventListener('click', function () {
      var open = root.classList.toggle('is-history-open');
      btnHistory.innerHTML = open ? ICONS.close : ICONS.history;
      btnHistory.setAttribute('aria-label', open ? 'Close' : 'Last played songs');
      q('.tp-history-panel').setAttribute('aria-hidden', String(!open));
      closeVolume();
      if (open) loadHistory();
    });

    function playedTime(item, index) {
      if (item.playedat) {
        var d = new Date(item.playedat * 1000);
        if (!isNaN(d)) return d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
      }
      return '#' + (index + 1);
    }

    function loadHistory() {
      jsonp(o.url + '/played?sid=' + o.sid + '&type=json').then(function (list) {
        historyList.innerHTML = '';
        // El servidor apunta una entrada cada vez que recibe un título: si un jingle suena por encima
        // de una canción, la canción vuelve a apuntarse al terminar el jingle. Se agrupan las entradas
        // seguidas de la misma canción (sin contar los jingles) y se muestra la hora en que empezó.
        var groups = [];
        (list || []).forEach(function (item, idx) {
          if (o.isStation(splitSong(item.title))) return;           // sin las cuñas de la radio
          var key = String(item.title || '').trim().toLowerCase();
          var last = groups[groups.length - 1];
          if (last && last.key === key) {                           // misma canción que la anterior
            last.item = item;                                       // la lista va de más nueva a más antigua
            last.first = Math.min(last.first, idx);
          } else {
            groups.push({ key: key, item: item, first: idx });
          }
        });
        // la primera entrada es la que suena ahora en el servidor; si el oyente aún no las ha oído,
        // también se saltan. Una canción que incluya alguna de esas entradas no ha terminado: fuera.
        var skip = 1 + pending.length;
        var items = groups.filter(function (g) { return g.first >= skip; })
          .map(function (g) { return g.item; })
          .slice(0, o.historySize);
        if (!items.length) {
          historyList.appendChild(el('li', 'tp-history-empty')).textContent = 'No songs yet';
          return;
        }
        var lookups = items.map(function (item, i) {
          var song = splitSong(item.title);
          var li = el('li');
          var thumb = li.appendChild(el('span', 'tp-thumb'));
          var text = li.appendChild(el('span', 'tp-text'));
          var hArtist = text.appendChild(el('span', 'tp-h-artist'));
          var hTitle = text.appendChild(el('span', 'tp-h-title'));
          li.appendChild(el('span', 'tp-h-time')).textContent = playedTime(item, i);
          historyList.appendChild(li);
          marquee([hArtist, hTitle], [song.artist, song.title]);
          return findCover(song.artist, song.title).then(function (src) {
            if (src) {
              thumb.style.backgroundImage = 'url("' + src.replace('600x600', '100x100') + '")';
              thumb.classList.add('has-cover');
            }
            return { key: songKey(item.title), thumb: thumb, cover: src };
          });
        });
        fitHistory();
        Promise.all(lookups).then(labelHistory);
      }).catch(function () {
        historyList.innerHTML = '';
        historyList.appendChild(el('li', 'tp-history-empty')).textContent = 'History not available';
      });
    }

    // En pantallas bajas: se muestran solo las canciones que caben en el panel
    var historyPanel = q('.tp-history-panel');
    var historyTitle = q('.tp-history-title');
    function fitHistory() {
      var rows = historyList.children;
      for (var i = 0; i < rows.length; i++) rows[i].hidden = false;
      var room = historyPanel.clientHeight;
      var titleH = historyTitle.offsetHeight + parseFloat(getComputedStyle(historyTitle).marginBottom);
      for (var n = rows.length - 1; n > 0 && titleH + historyList.offsetHeight > room; n--) rows[n].hidden = true;
    }
    if (window.ResizeObserver) new ResizeObserver(fitHistory).observe(historyPanel);

    /* --- Qué suena ahora --- */
    var current = null;
    var activeCover = -1;

    function showSong(song) {
      var station = o.isStation(song);
      info.classList.add('is-changing');
      setTimeout(function () {
        if (station) {                       // cuña: sin texto (se mantiene el hueco para que nada salte)
          marquee([artistEl, titleEl], ['\u00a0', '\u00a0']);
          return;                            // el texto se queda oculto
        }
        marquee([artistEl, titleEl], [song.artist || o.defaultArtist, song.title || o.defaultTitle]);
        info.classList.remove('is-changing');
      }, 400);
    }

    function showCover(src, isLabel) {
      if (!src) {                            // sin carátula: se ve la galleta de la radio
        covers.forEach(function (c) { c.classList.remove('is-visible'); });
        root.classList.remove('has-cover');
        activeCover = -1;
        return;
      }
      var next = activeCover === 0 ? 1 : 0;
      covers[next].style.backgroundImage = 'url("' + src + '")';
      covers[next].classList.toggle('is-label', !!isLabel);   // las galletas no se oscurecen
      covers[next].classList.add('is-visible');
      root.classList.add('has-cover');           // la galleta de La Tropical se oculta
      if (activeCover >= 0) covers[activeCover].classList.remove('is-visible');
      activeCover = next;
    }

    function updateMediaSession(song, cover) {
      if (!('mediaSession' in navigator) || !window.MediaMetadata) return;
      var station = o.isStation(song);
      navigator.mediaSession.metadata = new MediaMetadata({
        title: station ? 'La Tropical Radio' : (song.title || o.defaultTitle),
        artist: station ? o.defaultTitle : (song.artist || o.defaultArtist),
        album: 'La Tropical Radio',
        artwork: [{ src: cover || new URL('android-chrome-384x384.png', location.href).href, sizes: cover ? '600x600' : '384x384' }]
      });
    }

    /* --- Sincronía título/audio ---
       Lo que se oye va retrasado respecto a lo que emite el servidor: el navegador
       guarda un colchón de audio por delante. Se mide ese colchón y el cambio de
       título y carátula se aplica justo cuando la canción llega a los oídos. */

    var pending = [];                        // cambios detectados que aún no se oyen
    var shown = null;                        // último cambio aplicado

    function audioDelay() {
      if (!isPlaying) return 0;
      // audio que el navegador tiene guardado por delante de lo que suena
      var ahead = audio.buffered.length ? audio.buffered.end(audio.buffered.length - 1) - audio.currentTime : 0;
      // + retraso del servidor (no se puede medir desde aquí)
      // - medio ciclo de consulta, que es lo que se tarda de media en detectar el cambio
      var delay = Math.max(ahead, 0) + o.syncDelay - o.pollEveryPlaying / 2000;
      return Math.min(Math.max(delay, 0), 60);
    }

    var labelTurn = 0;
    var usedLabels = {};                     // canción → galleta que se le mostró en el disco
    function songKey(title) { return String(title || '').trim().toLowerCase(); }

    // Miniaturas del historial sin carátula: la galleta que tuvo en el disco; si sonó antes de
    // abrir la web, se sigue la rotación hacia atrás (… B, C, D, A → canción actual).
    function labelHistory(rows) {
      var n = o.labels.length;
      var prev = 0;                          // el disco empieza la rotación por la A al abrir la web
      rows.forEach(function (r) {
        if (r.cover) return;
        var idx = o.labels.indexOf(usedLabels[r.key]);
        if (idx < 0) idx = (prev - 1 + n) % n;
        prev = idx;
        r.thumb.style.backgroundImage = 'url("' + o.labels[idx] + '")';
      });
    }

    function labelFor(change) {
      if (change.maintenance) return o.maintenanceLabel;
      if (o.isStation(change.song)) return o.labels[0];   // cuñas: siempre la amarilla
      var src = o.labels[labelTurn % o.labels.length];
      labelTurn++;
      return src;
    }
    // las galletas se descargan de antemano para que el cambio sea inmediato
    o.labels.concat(o.maintenanceLabel).forEach(function (src) { preload(src).catch(function () {}); });

    function applySong(change) {
      var i = pending.indexOf(change);
      if (i >= 0) pending.splice(i, 1);
      clearTimeout(change.timer);
      shown = change;
      showSong(change.song);
      change.cover.then(function (src) {
        if (change.stale || shown !== change) return;     // ya ha llegado otra canción
        if (src) showCover(src);
        else {                                             // sin carátula: galleta de La Tropical
          var label = labelFor(change);
          if (change.key && !change.maintenance && !o.isStation(change.song)) usedLabels[change.key] = label;
          showCover(label, true);
        }
        updateMediaSession(change.song, src);
      });
      if (root.classList.contains('is-history-open')) loadHistory();
    }

    function flushPending() {                // al parar: se muestra ya lo que suena en el servidor
      pending.slice().forEach(function (c, idx, all) {
        if (idx < all.length - 1) { c.stale = true; clearTimeout(c.timer); pending.splice(pending.indexOf(c), 1); }
        else applySong(c);
      });
    }

    var failures = 0;
    var MAINTENANCE = '\u0000maintenance';

    function serverDown() {
      failures++;
      if (current === MAINTENANCE) return;
      if (failures < o.maintenanceAfter && current !== null) return;   // un corte puntual no cuenta
      current = MAINTENANCE;
      pending.forEach(function (c) { c.stale = true; clearTimeout(c.timer); });
      pending.length = 0;
      applySong({
        maintenance: true,
        song: { artist: o.maintenanceArtist, title: o.maintenanceTitle },
        cover: Promise.resolve(null)
      });
    }

    function poll() {
      jsonp(o.url + '/stats?sid=' + o.sid + '&json=1').then(function (data) {
        // sin respuesta válida, sin emisión o sin título: el servidor no está operativo
        if (!data || data.streamstatus === 0 || !String(data.songtitle || '').trim()) { serverDown(); return; }
        failures = 0;
        if (data.songtitle === current) return;
        current = data.songtitle;
        var song = splitSong(current);
        var lookup = o.isStation(song) ? Promise.resolve(null) : findCover(song.artist, song.title);
        var change = {
          key: songKey(current),
          song: song,
          // la carátula se busca y precarga ya, para que esté lista al cambiar
          cover: lookup.then(function (src) {
            return src ? preload(src).catch(function () { return null; }) : null;
          })
        };
        pending.push(change);
        var delay = audioDelay();
        if (delay > 0) change.timer = setTimeout(function () { applySong(change); }, delay * 1000);
        else applySong(change);
      }).catch(serverDown);              // el servidor no responde
    }

    var pollTimer = null;
    function pollLoop() {
      clearTimeout(pollTimer);
      poll();
      pollTimer = setTimeout(pollLoop, isPlaying ? o.pollEveryPlaying : o.pollEvery);
    }

    if ('mediaSession' in navigator) {
      navigator.mediaSession.setActionHandler('play', play);
      navigator.mediaSession.setActionHandler('pause', stop);
      try { navigator.mediaSession.setActionHandler('stop', stop); } catch (e) {}
    }

    marquee([artistEl, titleEl], [o.defaultArtist, o.defaultTitle]);
    pollLoop();

    return { play: play, stop: stop };
  };
})();
