/* INFINITY CODE STUDIO - shared language sync for privacy.html and terms.html
   Add this line just before </body> in BOTH pages:
       <script src="legal-lang.js"></script>
   It reads the app language saved by the main app (localStorage key: infinity_app_lang),
   accepts ?lang=xx in the link, shows a small language switcher at the top, and
   translates the page into the chosen language (same Google Translate engine the app uses). */
(function () {
  var KEY = 'infinity_app_lang';
  var LANGS = [["en","English","🇺🇸"],["zh","中文","🇨🇳"],["hi","हिन्दी","🇮🇳"],["ko","한국어","🇰🇷"],["ja","日本語","🇯🇵"],["th","ไทย","🇹🇭"],["fr","Français","🇫🇷"],["de","Deutsch","🇩🇪"],["es","Español","🇪🇸"],["ru","Русский","🇷🇺"],["ar","العربية","🇸🇦"],["it","Italiano","🇮🇹"],["ur","اردو","🇵🇰"],["tr","Türkçe","🇹🇷"],["id","Bahasa Indonesia","🇮🇩"],["vi","Tiếng Việt","🇻🇳"],["nl","Nederlands","🇳🇱"],["bn","বাংলা","🇧🇩"],["pt","Português","🇵🇹"],["gu","ગુજરાતી","🇮🇳"],["kn","ಕನ್ನಡ","🇮🇳"],["ta","தமிழ்","🇮🇳"],["te","తెలుగు","🇮🇳"],["mr","मराठी","🇮🇳"],["pa","ਪੰਜਾਬੀ","🇮🇳"],["ml","മലയാളം","🇮🇳"],["pl","Polski","🇵🇱"],["uk","Українська","🇺🇦"],["fa","فارسی","🇮🇷"],["he","עברית","🇮🇱"],["ms","Bahasa Melayu","🇲🇾"],["sw","Kiswahili","🇰🇪"],["or","ଓଡ଼ିଆ","🇮🇳"],["as","অসমীয়া","🇮🇳"],["ne","नेपाली","🇳🇵"],["si","සිංහල","🇱🇰"],["fil","Filipino","🇵🇭"],["sv","Svenska","🇸🇪"],["no","Norsk","🇳🇴"],["da","Dansk","🇩🇰"],["fi","Suomi","🇫🇮"],["el","Ελληνικά","🇬🇷"],["cs","Čeština","🇨🇿"],["hu","Magyar","🇭🇺"],["ro","Română","🇷🇴"],["bg","Български","🇧🇬"],["hr","Hrvatski","🇭🇷"],["sr","Српски","🇷🇸"],["sk","Slovenčina","🇸🇰"],["ca","Català","🇪🇸"],["af","Afrikaans","🇿🇦"],["zu","isiZulu","🇿🇦"],["am","አማርኛ","🇪🇹"],["my","မြန်မာဘာသာ","🇲🇲"],["km","ភាសាខ្មែរ","🇰🇭"],["lo","ລາວ","🇱🇦"],["uz","Oʻzbekcha","🇺🇿"],["kk","Қазақша","🇰🇿"],["az","Azərbaycan","🇦🇿"],["ka","ქართული","🇬🇪"],["hy","Հայերեն","🇦🇲"],["mn","Монгол","🇲🇳"],["pt-BR","Português (Brasil)","🇧🇷"],["es-MX","Español (México)","🇲🇽"],["en-GB","English (UK)","🇬🇧"],["en-IN","English (India)","🇮🇳"],["zh-TW","繁體中文","🇹🇼"],["bho","भोजपुरी","🇮🇳"],["mai","मैथिली","🇮🇳"],["kok","कोंकणी","🇮🇳"],["doi","डोगरी","🇮🇳"],["sd","سنڌي","🇵🇰"],["ks","کٲشُر","🇮🇳"],["mni","মৈতৈলোন্","🇮🇳"],["sat","ᱥᱟᱱᱛᱟᱲᱤ","🇮🇳"],["sa","संस्कृतम्","🇮🇳"],["ps","پښتو","🇦🇫"],["ku","Kurdî","🇮🇶"],["tg","Тоҷикӣ","🇹🇯"],["ky","Кыргызча","🇰🇬"],["tk","Türkmençe","🇹🇲"],["ug","ئۇيغۇرچە","🇨🇳"],["bo","བོད་སྐད","🇨🇳"],["yue","廣東話 (Cantonese)","🇭🇰"],["jv","Basa Jawa","🇮🇩"],["su","Basa Sunda","🇮🇩"],["ceb","Cebuano","🇵🇭"],["ha","Hausa","🇳🇬"],["yo","Yorùbá","🇳🇬"],["ig","Igbo","🇳🇬"],["so","Soomaali","🇸🇴"],["rw","Kinyarwanda","🇷🇼"],["sn","chiShona","🇿🇼"],["xh","isiXhosa","🇿🇦"],["ny","Chichewa","🇲🇼"],["sq","Shqip","🇦🇱"],["mk","Македонски","🇲🇰"],["sl","Slovenščina","🇸🇮"],["bs","Bosanski","🇧🇦"],["lt","Lietuvių","🇱🇹"],["lv","Latviešu","🇱🇻"],["et","Eesti","🇪🇪"],["is","Íslenska","🇮🇸"],["ga","Gaeilge","🇮🇪"],["cy","Cymraeg","🏴󠁧󠁢󠁷󠁬󠁳󠁿"],["mt","Malti","🇲🇹"],["eu","Euskara","🇪🇸"],["gl","Galego","🇪🇸"],["es-AR","Español (Argentina)","🇦🇷"],["es-CO","Español (Colombia)","🇨🇴"],["fr-CA","Français (Canada)","🇨🇦"],["ar-EG","العربية (مصر)","🇪🇬"],["ar-AE","العربية (الإمارات)","🇦🇪"]];
  var GT_MAP = { zh: 'zh-CN', he: 'iw' };
  var RTL = ['ar', 'ur', 'fa', 'he'];
  function gt(c) { return GT_MAP[c] || c; }
  function valid(c) { return LANGS.some(function (l) { return l[0] === c; }); }
  function stored() { try { return localStorage.getItem(KEY); } catch (e) { return null; } }
  function save(c) { try { localStorage.setItem(KEY, c); } catch (e) {} }
  function setCookie(c) {
    var past = 'googtrans=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT';
    document.cookie = past;
    try { document.cookie = past + '; domain=' + location.hostname; } catch (e) {}
    if (c !== 'en') document.cookie = 'googtrans=/en/' + gt(c) + '; path=/';
  }

  var q = new URLSearchParams(location.search).get('lang');
  var lang = valid(q) ? q : (valid(stored()) ? stored() : 'en');
  if (valid(q)) save(q);

  document.documentElement.lang = lang;
  document.documentElement.dir = RTL.indexOf(lang) >= 0 ? 'rtl' : 'ltr';
  setCookie(lang);

  var css = document.createElement('style');
  css.textContent =
    '.ll-bar{position:sticky;top:0;z-index:99999;display:flex;align-items:center;justify-content:flex-end;gap:8px;padding:8px 14px;background:#0b1220;border-bottom:1px solid #2a3a5e;font:13px system-ui,sans-serif;color:#d6e4ff}' +
    '.ll-bar select{font:inherit;padding:6px 8px;border-radius:8px;border:1px solid #2a3a5e;background:#121b2b;color:#d6e4ff;max-width:60vw}' +
    '.goog-te-banner-frame,.skiptranslate iframe{display:none!important}body{top:0!important}' +
    '#google_translate_element{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}';
  document.head.appendChild(css);

  function build() {
    var bar = document.createElement('div');
    bar.className = 'll-bar notranslate';
    bar.setAttribute('translate', 'no');
    var lab = document.createElement('span'); lab.textContent = '🌐 Language';
    var sel = document.createElement('select');
    sel.setAttribute('aria-label', 'Language');
    LANGS.forEach(function (l) {
      var o = document.createElement('option');
      o.value = l[0]; o.textContent = l[2] + ' ' + l[1];
      if (l[0] === lang) o.selected = true;
      sel.appendChild(o);
    });
    sel.onchange = function () {
      save(sel.value);
      setCookie(sel.value);
      var u = new URL(location.href);
      u.searchParams.set('lang', sel.value);
      location.href = u.toString();
    };
    bar.appendChild(lab); bar.appendChild(sel);
    document.body.insertBefore(bar, document.body.firstChild);
    var holder = document.createElement('div');
    holder.id = 'google_translate_element';
    document.body.appendChild(holder);
  }

  function loadTranslate() {
    if (lang === 'en') return;
    window.llInit = function () {
      try {
        new google.translate.TranslateElement({
          pageLanguage: 'en', autoDisplay: false,
          includedLanguages: LANGS.map(function (l) { return gt(l[0]); }).join(',') + ',en'
        }, 'google_translate_element');
      } catch (e) {}
      var tries = 0;
      (function wait() {
        var combo = document.querySelector('select.goog-te-combo');
        if (!combo) { if (tries++ < 40) setTimeout(wait, 250); return; }
        combo.value = gt(lang);
        combo.dispatchEvent(new Event('change', { bubbles: true }));
      })();
    };
    var sc = document.createElement('script');
    sc.src = 'https://translate.google.com/translate_a/element.js?cb=llInit';
    sc.async = true;
    document.head.appendChild(sc);
  }

  function start() { build(); loadTranslate(); }
  if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
