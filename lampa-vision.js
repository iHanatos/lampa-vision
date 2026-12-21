/*! Lampa Vision 1.0.0 — сборка 2026-12-21 | CSS встроен: 43.4 КБ */
/*!
 * Lampa Vision 1.0.0
 * Премиальная дизайн-система для медиаплеера Lampa (https://github.com/yumata/lampa-source)
 *
 * Три темы: Dark Glass / Light Glass / OLED Pure Black.
 * Полная панель настроек, кинематографичный hero-баннер, плавные анимации.
 *
 * Совместимость: Lampa 3.x (проверено на 3.5.3), ES5 — работает на старых webview TV.
 * Авторские права: код распространяется как есть, без гарантий.
 */

(function () {
    'use strict';

    /* Защита от двойной загрузки: Lampa не умеет выгружать плагины, поэтому
       весь доступ к API идёт через один запуск. */
    if (window.lampa_vision_ready) return;

    window.lampa_vision_ready = true;

    var VERSION = '1.0.0';
    var PREFIX = 'lampa_vision_';
    var STYLE_ID = 'lampa-vision-styles';
    var THEME_CLASSES = ['lv-theme--dark-glass', 'lv-theme--light-glass', 'lv-theme--oled-black'];
    var SELF_URL = (document.currentScript && document.currentScript.src) ? document.currentScript.src : '';
    var EMBEDDED_CSS = "body.lv-theme--dark-glass,body.lv-theme--light-glass,body.lv-theme--oled-black{--lv-glass-alpha:.62;--lv-blur:1.2em;--lv-shadow:1;--lv-radius:.9em;--lv-radius-sm:.5em;--lv-radius-lg:1.4em;--lv-poster-w:12.75em;--lv-text-scale:1;--lv-density:1;--lv-anim-dur:.24s;--lv-anim-intensity:1;--lv-hero-h:22em;--lv-t:calc(var(--lv-anim-dur) * var(--lv-anim-scale,1));--lv-gap:calc(1em * var(--lv-density) * var(--lv-space-scale,1));--lv-ease:cubic-bezier(.22,.61,.36,1);--lv-ease-out:cubic-bezier(.16,1,.3,1);--lv-accent-soft:rgba(120,170,255,.18);--lv-on-accent:#06121f}body.lv-theme--dark-glass{--lv-bg:#0a0e15;--lv-bg-2:#0d1420;--lv-surface:rgba(21,27,38,.78);--lv-surface-2:rgba(33,41,56,.84);--lv-surface-3:rgba(255,255,255,.06);--lv-text:#eef2f9;--lv-text-2:rgba(219,227,240,.74);--lv-text-3:rgba(186,199,219,.5);--lv-border:rgba(255,255,255,.1);--lv-border-soft:rgba(255,255,255,.055);--lv-glass:rgba(18,24,34,var(--lv-glass-alpha));--lv-glass-strong:rgba(11,16,24,calc(var(--lv-glass-alpha)+.3));--lv-glass-opaque:rgba(14,19,28,.97);--lv-accent:#4ea3ff;--lv-accent-text:#05121f;--lv-on-accent:#05121f;--lv-glow:rgba(78,163,255,.45);--lv-shadow-1:0 .08em .32em rgba(0,0,0,calc(.3 * var(--lv-shadow)));--lv-shadow-2:0 .5em 1.4em rgba(0,0,0,calc(.42 * var(--lv-shadow)));--lv-shadow-3:0 1.3em 3.2em rgba(0,0,0,calc(.52 * var(--lv-shadow)));--lv-focus-ring:0 0 0 .14em var(--lv-accent),0 0 1.1em var(--lv-glow);--lv-backdrop-filter:blur(var(--lv-blur)) saturate(1.35) brightness(1.06)}body.lv-theme--light-glass{--lv-glass-alpha:.78;--lv-bg:#e9edf4;--lv-bg-2:#f3f6fb;--lv-surface:rgba(255,255,255,.74);--lv-surface-2:rgba(255,255,255,.9);--lv-surface-3:rgba(14,22,38,.06);--lv-text:#0f141d;--lv-text-2:rgba(15,20,29,.7);--lv-text-3:rgba(15,20,29,.46);--lv-border:rgba(12,20,36,.12);--lv-border-soft:rgba(12,20,36,.07);--lv-glass:rgba(255,255,255,var(--lv-glass-alpha));--lv-glass-strong:rgba(255,255,255,calc(var(--lv-glass-alpha)+.2));--lv-glass-opaque:rgba(255,255,255,.97);--lv-accent:#0a6cff;--lv-accent-text:#ffffff;--lv-on-accent:#ffffff;--lv-glow:rgba(10,108,255,.28);--lv-shadow-1:0 .06em .3em rgba(18,28,48,calc(.1 * var(--lv-shadow)));--lv-shadow-2:0 .4em 1.2em rgba(18,28,48,calc(.16 * var(--lv-shadow)));--lv-shadow-3:0 1.1em 2.8em rgba(18,28,48,calc(.2 * var(--lv-shadow)));--lv-focus-ring:0 0 0 .14em var(--lv-accent),0 0 .9em var(--lv-glow);--lv-backdrop-filter:blur(var(--lv-blur)) saturate(1.5) brightness(1.02)}body.lv-theme--oled-black{--lv-glass-alpha:.5;--lv-bg:#000000;--lv-bg-2:#050506;--lv-surface:rgba(16,16,18,.76);--lv-surface-2:rgba(26,26,30,.84);--lv-surface-3:rgba(255,255,255,.045);--lv-text:#f0f1f3;--lv-text-2:rgba(226,228,232,.68);--lv-text-3:rgba(200,203,209,.44);--lv-border:rgba(255,255,255,.085);--lv-border-soft:rgba(255,255,255,.045);--lv-glass:rgba(9,9,11,calc(var(--lv-glass-alpha) * .85));--lv-glass-strong:rgba(5,5,7,calc(var(--lv-glass-alpha)+.22));--lv-glass-opaque:rgba(6,6,8,.98);--lv-accent:#7fb6ff;--lv-accent-text:#061018;--lv-on-accent:#061018;--lv-glow:rgba(127,182,255,.26);--lv-shadow-1:0 .08em .3em rgba(0,0,0,calc(.5 * var(--lv-shadow)));--lv-shadow-2:0 .5em 1.4em rgba(0,0,0,calc(.6 * var(--lv-shadow)));--lv-shadow-3:0 1.2em 3em rgba(0,0,0,calc(.7 * var(--lv-shadow)));--lv-focus-ring:0 0 0 .12em var(--lv-accent),0 0 .8em var(--lv-glow);--lv-backdrop-filter:none}body[class*=\"lv-theme--\"]{--lv-accent-soft:color-mix(in srgb,var(--lv-accent) 20%,transparent)}body[class*=\"lv-theme--\"].lv-glass-off{--lv-glass:var(--lv-glass-opaque);--lv-glass-strong:var(--lv-glass-opaque);--lv-backdrop-filter:none}body[class*=\"lv-theme--\"].lv-compact{--lv-space-scale:.78}body[class*=\"lv-theme--\"].lv-spacious{--lv-space-scale:1.28}body[class*=\"lv-theme--\"].lv-no-animation,body[class*=\"lv-theme--\"].no--animation{--lv-anim-scale:0}body.lv-theme--dark-glass{background-color:var(--lv-bg);background-image:radial-gradient(120% 78% at 10% -6%,rgba(78,163,255,.16) 0%,rgba(78,163,255,0) 56%),radial-gradient(90% 70% at 102% 104%,rgba(124,92,255,.12) 0%,rgba(124,92,255,0) 62%);color:var(--lv-text)}body.lv-theme--light-glass{background-color:var(--lv-bg);background-image:radial-gradient(120% 78% at 10% -6%,rgba(10,108,255,.1) 0%,rgba(10,108,255,0) 56%),radial-gradient(90% 70% at 102% 104%,rgba(150,110,255,.08) 0%,rgba(150,110,255,0) 62%);color:var(--lv-text)}body.lv-theme--oled-black{background-color:var(--lv-bg);background-image:none;color:var(--lv-text)}body[class*=\"lv-theme--\"] .background{background-color:var(--lv-bg-2)}body[class*=\"lv-theme--\"] .background::after{content:\"\";position:absolute;top:0;left:0;right:0;bottom:0;pointer-events:none;background:radial-gradient(132% 100% at 50% 0%,rgba(4,7,12,0) 38%,rgba(4,7,12,.72) 100%)}body.lv-theme--light-glass .background::after{background:radial-gradient(132% 100% at 50% 0%,rgba(232,237,245,0) 40%,rgba(214,222,234,.7) 100%)}body.lv-theme--light-glass .background__one,body.lv-theme--light-glass .background__two,body.lv-theme--light-glass .background__fade{opacity:.12}body.lv-theme--oled-black .background::after{background:radial-gradient(132% 100% at 50% 0%,rgba(0,0,0,0) 45%,rgba(0,0,0,.8) 100%)}body[class*=\"lv-theme--\"] .head{color:var(--lv-text)}body[class*=\"lv-theme--\"] .head__body{margin:calc(.35 * var(--lv-gap)) .75em 0;padding:.5em calc(1.2 * var(--lv-gap));border:1px solid var(--lv-border-soft);border-bottom-color:var(--lv-border);border-radius:var(--lv-radius-lg);background:var(--lv-glass);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);box-shadow:var(--lv-shadow-1);transition:var(--lv-t) var(--lv-ease)}body.lv-theme--oled-black .head__body{box-shadow:none}body[class*=\"lv-theme--\"] .head__logo-icon{opacity:.95}body[class*=\"lv-theme--\"] .head__title{font-size:calc(1.7em * var(--lv-text-scale));font-weight:400;letter-spacing:.01em;color:var(--lv-text)}body[class*=\"lv-theme--\"] .head__actions{gap:calc(.5 * var(--lv-gap))}body[class*=\"lv-theme--\"] .head__menu-icon{border-radius:50%;color:var(--lv-text);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .head__menu-icon:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .head__time{display:flex;align-items:center;gap:calc(.6 * var(--lv-gap))}body[class*=\"lv-theme--\"] .head__time-now{font-size:calc(2em * var(--lv-text-scale));font-weight:500;font-variant-numeric:tabular-nums;color:var(--lv-text)}body[class*=\"lv-theme--\"] .head__time-date,body[class*=\"lv-theme--\"] .head__time-week{color:var(--lv-text-3);font-size:calc(.9em * var(--lv-text-scale))}body[class*=\"lv-theme--\"] .head__markers{margin:0 calc(1 * var(--lv-gap))}body[class*=\"lv-theme--\"] .head__markers-item{border-radius:100%;box-shadow:0 0 .5em currentColor}body[class*=\"lv-theme--\"] .head__action{border-radius:50%;color:var(--lv-text);background:transparent;transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .head__action:hover{background:var(--lv-accent-soft);color:var(--lv-text)}body[class*=\"lv-theme--\"] .head__action.focus,body[class*=\"lv-theme--\"] .head__action.hover{background:var(--lv-accent);color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .head__split{opacity:.35}body[class*=\"lv-theme--\"] .menu__item{border-radius:var(--lv-radius-sm);color:var(--lv-text);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .menu__text{font-size:calc(1.4em * var(--lv-text-scale));font-weight:400;letter-spacing:.005em}body[class*=\"lv-theme--\"] .menu__case{margin-bottom:calc(.6 * var(--lv-gap))}body[class*=\"lv-theme--\"] .menu__list{margin:0;padding-left:calc(.6 * var(--lv-gap))}body[class*=\"lv-theme--\"] .menu__ico{opacity:.82;transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .menu__item:hover .menu__ico{opacity:1}body[class*=\"lv-theme--\"] .menu__item:hover{background:var(--lv-accent-soft);color:var(--lv-text)}body[class*=\"lv-theme--\"] .menu__item.focus,body[class*=\"lv-theme--\"] .menu__item.traverse,body[class*=\"lv-theme--\"] .menu__item.hover{background:var(--lv-accent);color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .menu__item.focus .menu__ico,body[class*=\"lv-theme--\"] .menu__item.traverse .menu__ico,body[class*=\"lv-theme--\"] .menu__item.hover .menu__ico{opacity:1}body[class*=\"lv-theme--\"] .menu__split{opacity:.28}body[class*=\"lv-theme--\"] .items-line__title{font-size:calc(1.6em * var(--lv-text-scale));font-weight:500;letter-spacing:.005em;color:var(--lv-text)}body[class*=\"lv-theme--\"] .items-line{padding-bottom:calc(3 * var(--lv-gap))}body[class*=\"lv-theme--\"] .items-line__head{padding:0 calc(1.5 * var(--lv-gap));margin-bottom:calc(1.2 * var(--lv-gap))}body[class*=\"lv-theme--\"] .items-line__body{color:var(--lv-text-2)}body[class*=\"lv-theme--\"] .items-line__more{background:var(--lv-glass);border:1px solid var(--lv-border-soft);border-radius:2em;padding:.45em 1.1em;color:var(--lv-text-2);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .items-line__more:hover{background:var(--lv-accent-soft);color:var(--lv-text)}body[class*=\"lv-theme--\"] .items-line__more.focus{background:var(--lv-accent);border-color:transparent;color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .card:not(.card--wide):not(.card--collection):not(.card--category):not(.card--explorer){width:var(--lv-poster-w,12.75em)}body[class*=\"lv-theme--\"] .card{transition:transform var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .card__img{border-radius:var(--lv-radius);background-color:var(--lv-surface-2);box-shadow:inset 0 0 0 1px rgba(255,255,255,.06)}body.lv-theme--light-glass .card__img{box-shadow:inset 0 0 0 1px rgba(12,20,36,.08),var(--lv-shadow-1)}body[class*=\"lv-theme--\"] .card__title{font-size:calc(1.3em * var(--lv-text-scale));font-weight:400;color:var(--lv-text)}body[class*=\"lv-theme--\"] .card__age{font-size:calc(.9em * var(--lv-text-scale));color:var(--lv-text-3);margin-top:calc(.5 * var(--lv-gap))}body[class*=\"lv-theme--\"] .card__icons{opacity:.9;transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .card.focus .card__icons,body[class*=\"lv-theme--\"] .card.hover .card__icons{opacity:1}body[class*=\"lv-theme--\"] .card__icons-inner{background:var(--lv-glass-strong);border:1px solid var(--lv-border-soft);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);box-shadow:var(--lv-shadow-1)}body[class*=\"lv-theme--\"] .card__icon{background-color:var(--lv-surface-3);box-shadow:var(--lv-shadow-1)}body[class*=\"lv-theme--\"] .card__vote{background:var(--lv-glass-strong);border:1px solid var(--lv-border-soft);border-radius:var(--lv-radius-sm);color:var(--lv-text);font-size:calc(1.05em * var(--lv-text-scale));-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none)}body[class*=\"lv-theme--\"] .card__quality{border-radius:var(--lv-radius-sm);box-shadow:var(--lv-shadow-1)}body[class*=\"lv-theme--\"] .card__type{border-radius:var(--lv-radius-sm);background:var(--lv-glass-strong);color:var(--lv-text);border:1px solid var(--lv-border-soft);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none)}body[class*=\"lv-theme--\"] .card__marker{background:var(--lv-glass-strong);border:1px solid var(--lv-border-soft);border-radius:var(--lv-radius-sm);color:var(--lv-text);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none)}body[class*=\"lv-theme--\"] .card-watched{background:var(--lv-glass-strong);border:1px solid var(--lv-border-soft);border-radius:var(--lv-radius);color:var(--lv-text);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);box-shadow:var(--lv-shadow-2)}body[class*=\"lv-theme--\"] .card__history{background:var(--lv-glass-strong);border:1px solid var(--lv-border-soft);border-radius:var(--lv-radius-sm);color:var(--lv-text);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none)}body[class*=\"lv-theme--\"] .card--collection .card__view{border-radius:var(--lv-radius)}body[class*=\"lv-theme--\"] .card--loaded .card__img{background-color:transparent}body[class*=\"lv-theme--\"] .card__promo{background:linear-gradient(to top,rgba(4,7,12,.92) 0%,rgba(4,7,12,.58) 42%,rgba(4,7,12,0) 100%);border-bottom-left-radius:var(--lv-radius);border-bottom-right-radius:var(--lv-radius);color:#fff}body[class*=\"lv-theme--\"] .card__promo-title{font-size:calc(1.6em * var(--lv-text-scale));font-weight:500}body[class*=\"lv-theme--\"] .card__promo-text{font-size:calc(1.15em * var(--lv-text-scale));color:rgba(255,255,255,.76)}body[class*=\"lv-theme--\"] .card.focus .card__view::after{border:.12em solid var(--lv-accent);border-radius:var(--lv-radius-lg);box-shadow:0 0 1.3em var(--lv-glow)}body[class*=\"lv-theme--\"] .card.hover .card__view::after{border:.1em solid var(--lv-accent-soft);box-shadow:none}body[class*=\"lv-theme--\"] .card.focus,body[class*=\"lv-theme--\"] .card.hover{transform:scale(calc(1+.04 * var(--lv-anim-intensity,1)));z-index:2}body[class*=\"lv-theme--\"] .full-episode__img{border-radius:var(--lv-radius);background-color:var(--lv-surface-2);overflow:hidden}body[class*=\"lv-theme--\"] .full-episode__num{font-size:calc(2em * var(--lv-text-scale));font-weight:500;color:var(--lv-text)}body[class*=\"lv-theme--\"] .full-episode__name{font-size:calc(1.3em * var(--lv-text-scale));color:var(--lv-text)}body[class*=\"lv-theme--\"] .full-episode.focus::after{border-color:var(--lv-accent);box-shadow:0 0 1.2em var(--lv-glow)}body[class*=\"lv-theme--\"] .card-episode .full-episode__img{border-radius:var(--lv-radius)}body[class*=\"lv-theme--\"] .card-episode.focus .full-episode::after{border-color:var(--lv-accent);box-shadow:0 0 1.2em var(--lv-glow)}body[class*=\"lv-theme--\"] .lv-hero{position:relative;display:block;width:100%;min-height:var(--lv-hero-h,24em);margin-bottom:calc(1.5 * var(--lv-gap))}body[class*=\"lv-theme--\"] .lv-hero .card--wide{width:100%}body[class*=\"lv-theme--\"] .card--wide{width:calc(var(--lv-hero-h,24em) * 1.7778)}body[class*=\"lv-theme--\"] .card--wide .card__view{height:var(--lv-hero-h,24em);padding-bottom:0;border-radius:var(--lv-radius-lg)}body[class*=\"lv-theme--\"] .card--wide .card__view::before{content:\"\";position:absolute;top:0;left:0;right:0;bottom:0;z-index:1;pointer-events:none;background:linear-gradient(to top,rgba(3,6,11,.94) 0%,rgba(3,6,11,.7) 24%,rgba(3,6,11,.26) 52%,rgba(3,6,11,0) 78%),linear-gradient(to right,rgba(3,6,11,.8) 0%,rgba(3,6,11,.42) 36%,rgba(3,6,11,0) 74%)}body.lv-theme--light-glass .card--wide .card__view::before{background:linear-gradient(to top,rgba(6,10,18,.88) 0%,rgba(6,10,18,.58) 26%,rgba(6,10,18,.18) 54%,rgba(6,10,18,0) 80%),linear-gradient(to right,rgba(6,10,18,.74) 0%,rgba(6,10,18,.36) 38%,rgba(6,10,18,0) 76%)}body.lv-theme--oled-black .card--wide .card__view::before{background:linear-gradient(to top,rgba(0,0,0,.94) 0%,rgba(0,0,0,.6) 26%,rgba(0,0,0,0) 72%)}body[class*=\"lv-theme--\"] .card--wide .card__img{border-radius:var(--lv-radius-lg);object-fit:cover;box-shadow:none}body[class*=\"lv-theme--\"] .card--wide .card__promo{z-index:2;background:none;padding:4em calc(2.4 * var(--lv-gap)) calc(1.8 * var(--lv-gap));border-bottom-left-radius:var(--lv-radius-lg);border-bottom-right-radius:var(--lv-radius-lg)}body[class*=\"lv-theme--\"] .card--wide .card__promo-title{font-size:calc(2.6em * var(--lv-text-scale));line-height:1.12;font-weight:600;letter-spacing:-.015em;color:#fff;text-shadow:0 .08em .5em rgba(0,0,0,.65)}body[class*=\"lv-theme--\"] .card--wide .card__promo-text{font-size:calc(1.25em * var(--lv-text-scale));line-height:1.4;font-weight:300;margin-top:calc(.6 * var(--lv-gap));max-width:48em;color:rgba(255,255,255,.78);text-shadow:0 .06em .4em rgba(0,0,0,.6)}body[class*=\"lv-theme--\"] .card--wide.focus .card__view::after{border:.14em solid var(--lv-accent);border-radius:var(--lv-radius-lg);box-shadow:0 0 1.8em var(--lv-glow)}body[class*=\"lv-theme--\"] .card--wide.focus,body[class*=\"lv-theme--\"] .card--wide.hover{transform:scale(calc(1+.03 * var(--lv-anim-intensity,1)));z-index:2}body[class*=\"lv-theme--\"] .settings{color:var(--lv-text)}body[class*=\"lv-theme--\"] .settings__layer{background:rgba(4,7,12,.6)}body.lv-theme--light-glass .settings__layer{background:rgba(24,34,52,.34)}body.lv-theme--oled-black .settings__layer{background:rgba(0,0,0,.72)}body[class*=\"lv-theme--\"] .settings__content{background:var(--lv-glass-strong);border-left:1px solid var(--lv-border);border-top-left-radius:var(--lv-radius-lg);border-bottom-left-radius:var(--lv-radius-lg);color:var(--lv-text);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);box-shadow:var(--lv-shadow-3)}body[class*=\"lv-theme--\"] .settings__head{border-bottom:1px solid var(--lv-border-soft);padding:calc(1.2 * var(--lv-gap)) calc(2 * var(--lv-gap))}body[class*=\"lv-theme--\"] .settings__title{font-size:calc(2.2em * var(--lv-text-scale));font-weight:400;letter-spacing:-.01em;color:var(--lv-text)}body[class*=\"lv-theme--\"] .settings-folder{border-radius:var(--lv-radius);margin:calc(.3 * var(--lv-gap)) calc(1 * var(--lv-gap));padding:calc(1.2 * var(--lv-gap)) calc(1.2 * var(--lv-gap));color:var(--lv-text);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .settings-folder:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .settings-folder.focus,body[class*=\"lv-theme--\"] .settings-folder.hover{background:var(--lv-accent);color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .settings__body{padding:calc(1 * var(--lv-gap)) 0}body[class*=\"lv-theme--\"] .settings-folder__icon{opacity:.85}body[class*=\"lv-theme--\"] .settings-folder__name{font-size:calc(1.4em * var(--lv-text-scale));font-weight:500}body[class*=\"lv-theme--\"] .settings-param{border-radius:var(--lv-radius);margin:calc(.25 * var(--lv-gap)) calc(1 * var(--lv-gap));padding:calc(1.1 * var(--lv-gap)) calc(1.2 * var(--lv-gap));color:var(--lv-text);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .settings-param:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .settings-param.focus,body[class*=\"lv-theme--\"] .settings-param.hover{background:var(--lv-accent);color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .settings-param__name{font-size:calc(1.3em * var(--lv-text-scale));font-weight:500}body[class*=\"lv-theme--\"] .settings-param__value{font-size:calc(1.1em * var(--lv-text-scale));color:var(--lv-text-2)}body[class*=\"lv-theme--\"] .settings-param.focus .settings-param__value{color:var(--lv-on-accent,var(--lv-accent-text))}body[class*=\"lv-theme--\"] .settings-param__descr{opacity:1;color:var(--lv-text-3);font-size:calc(1em * var(--lv-text-scale));margin-top:calc(.6 * var(--lv-gap));line-height:1.45}body[class*=\"lv-theme--\"] .settings-param__label{background-color:var(--lv-surface-3) !important;color:var(--lv-text-2) !important;border-radius:var(--lv-radius-sm);padding:.25em .6em}body[class*=\"lv-theme--\"] .settings-param-title{padding:calc(1.4 * var(--lv-gap)) calc(2 * var(--lv-gap)) calc(.5 * var(--lv-gap))}body[class*=\"lv-theme--\"] .settings-param-title>span{font-size:calc(1.05em * var(--lv-text-scale));font-weight:600;letter-spacing:.08em;text-transform:uppercase;color:var(--lv-text-3)}body[class*=\"lv-theme--\"] .settings-param--button .settings-param__name{font-weight:500}body[class*=\"lv-theme--\"] .selectbox{color:var(--lv-text)}body[class*=\"lv-theme--\"] .selectbox__layer{background:rgba(4,7,12,.6)}body.lv-theme--light-glass .selectbox__layer{background:rgba(24,34,52,.34)}body.lv-theme--oled-black .selectbox__layer{background:rgba(0,0,0,.72)}body[class*=\"lv-theme--\"] .selectbox__content{background:var(--lv-glass-strong);border-left:1px solid var(--lv-border);border-top-left-radius:var(--lv-radius-lg);border-bottom-left-radius:var(--lv-radius-lg);color:var(--lv-text);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);box-shadow:var(--lv-shadow-3)}body[class*=\"lv-theme--\"] .selectbox__body{padding:calc(1 * var(--lv-gap)) 0}body[class*=\"lv-theme--\"] .selectbox__head{border-bottom:1px solid var(--lv-border-soft);padding:calc(1.2 * var(--lv-gap)) calc(2 * var(--lv-gap))}body[class*=\"lv-theme--\"] .selectbox__title{font-size:calc(2.2em * var(--lv-text-scale));font-weight:400;letter-spacing:-.01em;color:var(--lv-text)}body[class*=\"lv-theme--\"] .selectbox-item{border-radius:var(--lv-radius);margin:calc(.25 * var(--lv-gap)) calc(1 * var(--lv-gap));padding:calc(1.1 * var(--lv-gap)) calc(1.2 * var(--lv-gap));color:var(--lv-text);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .selectbox-item:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .selectbox-item.focus,body[class*=\"lv-theme--\"] .selectbox-item.hover{background:var(--lv-accent);color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .selectbox-item__title{font-size:calc(1.3em * var(--lv-text-scale));font-weight:400}body[class*=\"lv-theme--\"] .selectbox-item__subtitle{font-size:calc(1.05em * var(--lv-text-scale));color:var(--lv-text-3)}body[class*=\"lv-theme--\"] .selectbox-item.focus .selectbox-item__subtitle{color:var(--lv-on-accent,var(--lv-accent-text));opacity:.8}body[class*=\"lv-theme--\"] .selectbox-item__checkbox{border-color:var(--lv-text-3);border-radius:var(--lv-radius-sm);background:var(--lv-surface-3)}body[class*=\"lv-theme--\"] .selectbox-item--checked .selectbox-item__checkbox{border-color:var(--lv-accent);background:var(--lv-accent)}body[class*=\"lv-theme--\"] .modal{color:var(--lv-text)}body[class*=\"lv-theme--\"] .modal__head{margin-bottom:calc(1.6 * var(--lv-gap))}body[class*=\"lv-theme--\"] .modal__content{background:var(--lv-glass-strong);border:1px solid var(--lv-border-soft);border-radius:var(--lv-radius-lg);color:var(--lv-text);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);box-shadow:var(--lv-shadow-3)}body[class*=\"lv-theme--\"] .modal__title{font-size:calc(2.2em * var(--lv-text-scale));font-weight:400;letter-spacing:-.01em;color:var(--lv-text)}body[class*=\"lv-theme--\"] .modal__body{color:var(--lv-text-2)}body[class*=\"lv-theme--\"] .modal__button{border-radius:var(--lv-radius);background:var(--lv-surface-2);border:1px solid var(--lv-border-soft);color:var(--lv-text);padding:calc(1 * var(--lv-gap)) calc(1.3 * var(--lv-gap));transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .modal__button:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .modal__button.focus,body[class*=\"lv-theme--\"] .modal__button.hover{background:var(--lv-accent);border-color:transparent;color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .noty{color:var(--lv-text)}body[class*=\"lv-theme--\"] .noty--style--glass{background:var(--lv-glass-strong);border:1px solid var(--lv-border-soft);border-radius:var(--lv-radius-lg);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);box-shadow:var(--lv-shadow-2)}body[class*=\"lv-theme--\"] .noty__text{font-size:calc(1.2em * var(--lv-text-scale))}body[class*=\"lv-theme--\"] .simple-button{border-radius:var(--lv-radius);background:var(--lv-surface-2);border:1px solid var(--lv-border-soft);color:var(--lv-text);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .simple-button:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .simple-button.focus,body[class*=\"lv-theme--\"] .simple-button.hover{background:var(--lv-accent);border-color:transparent;color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .full-start__button{border-radius:2em;background:var(--lv-glass-strong);border:1px solid var(--lv-border-soft);color:var(--lv-text);padding:calc(.9 * var(--lv-gap)) calc(1.6 * var(--lv-gap));-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);box-shadow:var(--lv-shadow-1);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .full-start__button:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .full-start__button.focus,body[class*=\"lv-theme--\"] .full-start__button.hover{background:var(--lv-accent);border-color:transparent;color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .full-start__title{font-size:calc(3.2em * var(--lv-text-scale));font-weight:400;letter-spacing:-.02em;color:var(--lv-text)}body[class*=\"lv-theme--\"] .full-start__descr{font-size:calc(1.3em * var(--lv-text-scale));line-height:1.5;color:var(--lv-text-2)}body[class*=\"lv-theme--\"] .full-start__pg{border-color:var(--lv-border);color:var(--lv-text-2);border-radius:var(--lv-radius-sm)}body[class*=\"lv-theme--\"] .full-start__rate{background:var(--lv-surface-2);border:1px solid var(--lv-border-soft);border-radius:var(--lv-radius);color:var(--lv-text)}body[class*=\"lv-theme--\"] .full-start-new__title{font-size:calc(2.8em * var(--lv-text-scale));font-weight:500;letter-spacing:-.02em;color:var(--lv-text)}body[class*=\"lv-theme--\"] .full-start-new__tagline{color:var(--lv-text-2);font-size:calc(1.2em * var(--lv-text-scale))}body[class*=\"lv-theme--\"] .full-start-new__descr{color:var(--lv-text-2);font-size:calc(1.15em * var(--lv-text-scale));line-height:1.55}body[class*=\"lv-theme--\"] .full-start-new__details{color:var(--lv-text-3);font-size:calc(1em * var(--lv-text-scale))}body[class*=\"lv-theme--\"] .full-start-new__poster{border-radius:var(--lv-radius-lg);box-shadow:var(--lv-shadow-3)}body[class*=\"lv-theme--\"] .full-start-new__buttons{gap:calc(.6 * var(--lv-gap))}body[class*=\"lv-theme--\"] .full-start__background{border-radius:var(--lv-radius-lg)}body[class*=\"lv-theme--\"] .lv-panel{position:relative;display:flex;flex-direction:column;width:100%;max-width:48em;margin:0 auto;border:1px solid var(--lv-border);border-radius:var(--lv-radius-lg);background:var(--lv-glass-strong);color:var(--lv-text);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);box-shadow:var(--lv-shadow-3);overflow:hidden;animation:lv-fade-up var(--lv-t) var(--lv-ease-out) both}body[class*=\"lv-theme--\"] .lv-panel__head{display:flex;align-items:center;gap:calc(1 * var(--lv-gap));flex-shrink:0;padding:1.1em 1.6em;border-bottom:1px solid var(--lv-border-soft);background:var(--lv-surface)}body[class*=\"lv-theme--\"] .lv-panel__title{flex-grow:1;font-size:calc(1.8em * var(--lv-text-scale));font-weight:500;letter-spacing:-.01em;color:var(--lv-text)}body[class*=\"lv-theme--\"] .lv-panel__back{display:flex;align-items:center;gap:calc(.5 * var(--lv-gap));min-height:2.8em;flex-shrink:0;padding:0 calc(1.1 * var(--lv-gap));border:1px solid var(--lv-border-soft);border-radius:2em;background:var(--lv-surface-2);color:var(--lv-text);font-size:calc(1.05em * var(--lv-text-scale));cursor:pointer;transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-panel__back-ico{font-size:1.3em;line-height:1}body[class*=\"lv-theme--\"] .lv-panel__back-text{white-space:nowrap}body[class*=\"lv-theme--\"] .lv-panel__back:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .lv-panel__back.focus,body[class*=\"lv-theme--\"] .lv-panel__back.hover{background:var(--lv-accent);border-color:transparent;color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .lv-panel__body{flex-grow:1;min-height:0;overflow:visible;padding:.6em 1.2em 1.2em}body[class*=\"lv-theme--\"] .lv-panel__scroll>.lv-panel__body{border:1px solid var(--lv-border-soft);border-radius:var(--lv-radius-lg);background:var(--lv-glass-strong);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);box-shadow:var(--lv-shadow-3)}body[class*=\"lv-theme--\"] .lv-panel__group{margin:calc(1.6 * var(--lv-gap)) 0 calc(.5 * var(--lv-gap));padding-bottom:calc(.4 * var(--lv-gap));border-bottom:1px solid var(--lv-border-soft);font-size:calc(1em * var(--lv-text-scale));font-weight:600;letter-spacing:.09em;text-transform:uppercase;color:var(--lv-text-3)}body[class*=\"lv-theme--\"] .lv-panel__group:first-child{margin-top:0}body[class*=\"lv-theme--\"] .lv-panel__row{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:calc(.2 * var(--lv-gap)) calc(1 * var(--lv-gap));min-height:3.2em;padding:calc(.6 * var(--lv-gap)) calc(.8 * var(--lv-gap));border:1px solid transparent;border-radius:var(--lv-radius);color:var(--lv-text);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-panel__row:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .lv-panel__row.focus,body[class*=\"lv-theme--\"] .lv-panel__row.hover{background:var(--lv-accent-soft);border-color:var(--lv-accent);box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .lv-panel__label{order:1;font-size:calc(1.15em * var(--lv-text-scale));color:var(--lv-text)}body[class*=\"lv-theme--\"] .lv-panel__value{order:2;display:flex;align-items:center;gap:calc(.5 * var(--lv-gap));font-size:calc(1.1em * var(--lv-text-scale));color:var(--lv-text-2);text-align:right}body[class*=\"lv-theme--\"] .lv-panel__hint{order:4;width:100%;font-size:calc(.95em * var(--lv-text-scale));line-height:1.45;color:var(--lv-text-3)}body[class*=\"lv-theme--\"] .lv-slider{display:block;min-height:3.2em;padding:calc(.6 * var(--lv-gap)) calc(.8 * var(--lv-gap));border:1px solid transparent;border-radius:var(--lv-radius);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-slider:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .lv-slider.focus,body[class*=\"lv-theme--\"] .lv-slider.hover{background:var(--lv-accent-soft);border-color:var(--lv-accent);box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .lv-slider__label{font-size:calc(1.15em * var(--lv-text-scale));color:var(--lv-text)}body[class*=\"lv-theme--\"] .lv-slider__value{order:2;font-size:calc(1.05em * var(--lv-text-scale));color:var(--lv-text-2);font-variant-numeric:tabular-nums}body[class*=\"lv-theme--\"] .lv-slider__track{position:relative;order:3;width:100%;height:.5em;margin-top:calc(.7 * var(--lv-gap));border-radius:1em;background:var(--lv-surface-3);box-shadow:inset 0 0 0 1px var(--lv-border-soft)}body[class*=\"lv-theme--\"] .lv-slider__fill{position:absolute;top:0;left:0;bottom:0;width:0;border-radius:1em;background:var(--lv-accent);box-shadow:0 0 .8em var(--lv-glow);transition:width var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-slider__fill::after{content:\"\";position:absolute;top:50%;right:0;width:1.4em;height:1.4em;margin-top:-.7em;margin-right:-.7em;border-radius:50%;background:var(--lv-text);box-shadow:0 .1em .5em rgba(0,0,0,calc(.4 * var(--lv-shadow)));transition:box-shadow var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-panel__row.focus .lv-slider__fill::after,body[class*=\"lv-theme--\"] .lv-panel__row.hover .lv-slider__fill::after{box-shadow:0 0 0 .12em var(--lv-accent),0 .1em .6em rgba(0,0,0,calc(.45 * var(--lv-shadow)))}body[class*=\"lv-theme--\"] .lv-switch{display:flex;align-items:center;gap:calc(.8 * var(--lv-gap));min-height:3.2em;padding:calc(.4 * var(--lv-gap)) calc(.8 * var(--lv-gap));border:1px solid transparent;border-radius:var(--lv-radius);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-switch:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .lv-switch.focus,body[class*=\"lv-theme--\"] .lv-switch.hover{background:var(--lv-accent-soft);border-color:var(--lv-accent);box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .lv-switch__track{position:relative;order:2;width:3.4em;height:1.9em;flex-shrink:0;margin-left:auto;border-radius:1em;background:var(--lv-surface-3);box-shadow:inset 0 0 0 1px var(--lv-border);transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-switch__knob{position:absolute;top:50%;left:.25em;width:1.4em;height:1.4em;margin-top:-.7em;border-radius:50%;background:var(--lv-text);box-shadow:0 .08em .35em rgba(0,0,0,calc(.4 * var(--lv-shadow)));transition:transform var(--lv-t) var(--lv-ease),background-color var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-switch--on .lv-switch__track,body[class*=\"lv-theme--\"] .lv-switch--active .lv-switch__track,body[class*=\"lv-theme--\"] .lv-switch[aria-checked=\"true\"] .lv-switch__track{background:var(--lv-accent);box-shadow:inset 0 0 0 1px var(--lv-accent)}body[class*=\"lv-theme--\"] .lv-switch--on .lv-switch__knob,body[class*=\"lv-theme--\"] .lv-switch--active .lv-switch__knob,body[class*=\"lv-theme--\"] .lv-switch[aria-checked=\"true\"] .lv-switch__knob{transform:translateX(1.5em);background:var(--lv-on-accent,var(--lv-accent-text))}body[class*=\"lv-theme--\"] .lv-chip{display:inline-flex;align-items:center;gap:calc(.6 * var(--lv-gap));min-height:2.8em;padding:calc(.35 * var(--lv-gap)) calc(1 * var(--lv-gap));border:1px solid var(--lv-border);border-radius:2em;background:var(--lv-surface-2);color:var(--lv-text);font-size:calc(1.05em * var(--lv-text-scale));cursor:pointer;transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-chip:hover{background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .lv-chip.focus,body[class*=\"lv-theme--\"] .lv-chip.hover{background:var(--lv-accent-soft);border-color:var(--lv-accent);box-shadow:var(--lv-focus-ring)}body[class*=\"lv-theme--\"] .lv-chip--active{background:var(--lv-accent);border-color:transparent;color:var(--lv-on-accent,var(--lv-accent-text))}body[class*=\"lv-theme--\"] .lv-chip__dot{width:1.2em;height:1.2em;flex-shrink:0;border-radius:50%;background:var(--lv-chip-color,var(--lv-accent));box-shadow:0 0 0 1px var(--lv-border-soft)}body[class*=\"lv-theme--\"] .lv-segmented{display:inline-flex;align-items:center;gap:.25em;padding:.3em;border:1px solid var(--lv-border-soft);border-radius:var(--lv-radius);background:var(--lv-surface-2)}body[class*=\"lv-theme--\"] .lv-segmented__item{display:flex;align-items:center;justify-content:center;min-height:2.9em;padding:0 calc(1.1 * var(--lv-gap));border-radius:var(--lv-radius-sm);color:var(--lv-text-2);font-size:calc(1.05em * var(--lv-text-scale));white-space:nowrap;cursor:pointer;transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-segmented__item:hover{color:var(--lv-text);background:var(--lv-accent-soft)}body[class*=\"lv-theme--\"] .lv-segmented__item.focus,body[class*=\"lv-theme--\"] .lv-segmented__item.hover{color:var(--lv-text);box-shadow:inset 0 0 0 .12em var(--lv-accent)}body[class*=\"lv-theme--\"] .lv-segmented__item--active{background:var(--lv-accent);color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:none}body[class*=\"lv-theme--\"] .lv-badge{display:inline-flex;align-items:center;min-height:1.6em;padding:0 .6em;border:1px solid var(--lv-border-soft);border-radius:1em;background:var(--lv-surface-3);color:var(--lv-text-3);font-size:calc(.85em * var(--lv-text-scale));font-weight:600;letter-spacing:.06em;text-transform:uppercase}@keyframes lv-fade-up{from{opacity:0;transform:translate3d(0,calc(1.2em * var(--lv-anim-intensity,1)),0)}to{opacity:1;transform:translate3d(0,0,0)}}@keyframes lv-scale-in{from{opacity:0;transform:scale(calc(1 - .04 * var(--lv-anim-intensity,1)))}to{opacity:1;transform:scale(1)}}@keyframes lv-more-drop{from{opacity:0;transform:translate3d(0,calc(-1.4em * var(--lv-anim-intensity,1)),0)}to{opacity:1;transform:translate3d(0,0,0)}}@media (prefers-reduced-motion:reduce){body[class*=\"lv-theme--\"]{--lv-anim-scale:0}}body[class*=\"lv-theme--\"].lv-no-decor{background-image:none}body[class*=\"lv-theme--\"].lv-no-decor .background::after{content:none}body[class*=\"lv-theme--\"].lv-no-decor .card--wide .card__view::before{background:linear-gradient(to top,rgba(3,6,11,.84) 0%,rgba(3,6,11,0) 62%)}body[class*=\"lv-theme--\"].lv-no-decor .card.focus .card__view::after,body[class*=\"lv-theme--\"].lv-no-decor .card--wide.focus .card__view::after{box-shadow:none}body[class*=\"lv-theme--\"].lv-no-decor .lv-slider__fill{box-shadow:none}body[class*=\"lv-theme--\"].lv-no-decor .lv-chip__dot{box-shadow:none}body[class*=\"lv-theme--\"].lv-no-decor .head__markers-item{box-shadow:none}@media screen and (max-width:480px){body[class*=\"lv-theme--\"] .settings__content,body[class*=\"lv-theme--\"] .selectbox__content{border-left:none;border-top:1px solid var(--lv-border);border-radius:var(--lv-radius-lg) var(--lv-radius-lg) 0 0}}body[class*=\"lv-theme--\"] .lv-nav{display:flex;align-items:center;min-width:0;flex:1 1 auto}body[class*=\"lv-theme--\"] .lv-nav__list{position:relative;display:flex;align-items:center;gap:.2em;flex:1 1 auto;min-width:0;overflow-x:auto;overflow-y:hidden;scrollbar-width:none;-ms-overflow-style:none}body[class*=\"lv-theme--\"] .lv-nav__list::-webkit-scrollbar{display:none}body[class*=\"lv-theme--\"] .lv-nav__item{position:relative;display:flex;align-items:center;flex:0 0 auto;white-space:nowrap;padding:.5em 1em;border-radius:999px;font-size:1.25em;font-weight:400;color:var(--lv-text-2);cursor:pointer;transition:color var(--lv-t) var(--lv-ease),background-color var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-nav__item::after{content:\"\";position:absolute;left:1em;right:1em;bottom:.22em;height:.16em;border-radius:1em;background:var(--lv-accent);opacity:0;transform:scaleX(.35);transition:opacity var(--lv-t) var(--lv-ease),transform var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-nav__item.focus,body[class*=\"lv-theme--\"] .lv-nav__item.hover{color:var(--lv-text);background:var(--lv-surface-3)}body[class*=\"lv-theme--\"] .lv-nav__item.focus::after,body[class*=\"lv-theme--\"] .lv-nav__item.hover::after{opacity:1;transform:scaleX(1)}body[class*=\"lv-theme--\"] .lv-nav__item--active{color:var(--lv-text);font-weight:500}body[class*=\"lv-theme--\"] .lv-nav__item--active::after{opacity:1;transform:scaleX(1)}body[class*=\"lv-theme--\"] .lv-nav__label{line-height:1.1}body.lv-nav--glass .head__body{background:var(--lv-glass);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);border-color:var(--lv-border-soft)}body.lv-nav--solid .head__body{background:var(--lv-glass-opaque);-webkit-backdrop-filter:none;backdrop-filter:none;border-color:var(--lv-border)}body.lv-nav--minimal .head__body{background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none;border-color:transparent;box-shadow:none}body.lv-topnav .wrap__left{display:none}body.lv-topnav .wrap__content{transform:none}body.lv-topnav .head__body{gap:.6em}body.lv-topnav .lv-nav{flex:0 1 auto;min-width:0}body.lv-topnav .head__title{display:none}body.lv-topnav .head__action{width:2.2em;height:2.2em;margin-left:.8em;padding:.4em}body.lv-topnav .head__title{font-size:1.35em;color:var(--lv-text-3)}@media screen and (max-width:767px){body.lv-topnav .head__title,body.lv-topnav .head__time{display:none}}body.lv-topnav .head__action{border-radius:50%;background:transparent;color:var(--lv-text);transition:var(--lv-t) var(--lv-ease)}body.lv-topnav .head__action.focus,body.lv-topnav .head__action.hover{background:var(--lv-accent);color:var(--lv-on-accent,var(--lv-accent-text));box-shadow:var(--lv-focus-ring)}body.lv-topnav .head__action svg{stroke:currentColor}body[class*=\"lv-theme--\"] .lv-more{position:fixed;inset:0;z-index:30;display:flex;justify-content:center;align-items:flex-start;background:rgba(0,0,0,.42);opacity:0;visibility:hidden;pointer-events:none;transition:opacity var(--lv-t) var(--lv-ease),visibility var(--lv-t) var(--lv-ease)}body.lv-theme--oled-black .lv-more{background:rgba(0,0,0,.55)}body.lv-more--open .lv-more{opacity:1;visibility:visible;pointer-events:auto}body[class*=\"lv-theme--\"] .lv-more__panel{width:100%;max-width:62em;margin:1.4em auto 0;border:1px solid var(--lv-border);border-radius:var(--lv-radius-lg);background:var(--lv-glass-strong);color:var(--lv-text);box-shadow:var(--lv-shadow-3);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);overflow:hidden}body.lv-more--open .lv-more__panel{animation:lv-more-drop var(--lv-t) var(--lv-ease-out) both}body[class*=\"lv-theme--\"] .lv-more__head{display:flex;align-items:center;justify-content:space-between;padding:1.1em 1.6em .8em}body[class*=\"lv-theme--\"] .lv-more__title{font-size:1.45em;font-weight:500;color:var(--lv-text)}body[class*=\"lv-theme--\"] .lv-more__close{display:flex;align-items:center;justify-content:center;width:2.6em;height:2.6em;flex-shrink:0;border-radius:100%;color:var(--lv-text-2);font-size:1.1em;line-height:1;cursor:pointer;transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-more__close.focus,body[class*=\"lv-theme--\"] .lv-more__close.hover{background:var(--lv-accent);color:var(--lv-on-accent,var(--lv-accent-text))}body[class*=\"lv-theme--\"] .lv-more__grid{display:flex;flex-wrap:wrap;gap:.7em;padding:0 1.6em 1.6em;max-height:58vh;overflow-y:auto;scrollbar-width:none;-ms-overflow-style:none}body[class*=\"lv-theme--\"] .lv-more__grid::-webkit-scrollbar{display:none}body[class*=\"lv-theme--\"] .lv-more__item{padding:.6em 1.25em;border:1px solid var(--lv-border-soft);border-radius:999px;background:var(--lv-surface-3);color:var(--lv-text-2);font-size:1.15em;white-space:nowrap;cursor:pointer;transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-more__item.focus,body[class*=\"lv-theme--\"] .lv-more__item.hover{background:var(--lv-accent-soft);border-color:var(--lv-accent);color:var(--lv-text)}body[class*=\"lv-theme--\"] .lv-more__label{line-height:1.1}body[class*=\"lv-theme--\"] .lv-card-meta{margin-top:.45em;font-size:.95em;font-weight:400;letter-spacing:.04em;color:var(--lv-text-3);text-shadow:0 .1em .4em rgba(0,0,0,.6)}body.lv-theme--light-glass .lv-card-meta{color:rgba(255,255,255,.62);text-shadow:0 .08em .3em rgba(0,0,0,.35)}body[class*=\"lv-theme--\"] .lv-nav__donate{flex:0 0 auto;display:flex;align-items:center;justify-content:center;width:2.6em;height:2.6em;margin-left:.8em;border-radius:100%;color:var(--lv-text-2);cursor:pointer;transition:color var(--lv-t) var(--lv-ease),background-color var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-nav__donate-ico{display:flex;align-items:center;justify-content:center}body[class*=\"lv-theme--\"] .lv-nav__donate-ico svg{width:1.35em;height:1.35em}body[class*=\"lv-theme--\"] .lv-nav__donate.focus,body[class*=\"lv-theme--\"] .lv-nav__donate.hover{color:var(--lv-text);background:var(--lv-surface-3)}body[class*=\"lv-theme--\"] .lv-donate{position:fixed;inset:0;z-index:31;display:flex;justify-content:center;align-items:flex-start;background:rgba(0,0,0,.42);opacity:0;visibility:hidden;pointer-events:none;transition:opacity var(--lv-t) var(--lv-ease),visibility var(--lv-t) var(--lv-ease)}body.lv-theme--oled-black .lv-donate{background:rgba(0,0,0,.55)}body.lv-donate--open .lv-donate{opacity:1;visibility:visible;pointer-events:auto}body[class*=\"lv-theme--\"] .lv-donate__panel{width:100%;max-width:34em;margin:6em auto 0;padding:1.2em 1.4em 1.5em;border:1px solid var(--lv-border);border-radius:var(--lv-radius-lg);background:var(--lv-glass-strong);box-shadow:var(--lv-shadow-3);-webkit-backdrop-filter:var(--lv-backdrop-filter,none);backdrop-filter:var(--lv-backdrop-filter,none);animation:lv-more-drop var(--lv-t) var(--lv-ease-out) both}body[class*=\"lv-theme--\"] .lv-donate__head{display:flex;align-items:center;justify-content:space-between}body[class*=\"lv-theme--\"] .lv-donate__title{font-size:1.4em;font-weight:500;color:var(--lv-text)}body[class*=\"lv-theme--\"] .lv-donate__close{display:flex;align-items:center;justify-content:center;width:2.6em;height:2.6em;flex-shrink:0;border-radius:100%;color:var(--lv-text-2);font-size:1.1em;line-height:1;cursor:pointer;transition:var(--lv-t) var(--lv-ease)}body[class*=\"lv-theme--\"] .lv-donate__close.focus,body[class*=\"lv-theme--\"] .lv-donate__close.hover{background:var(--lv-accent);color:var(--lv-on-accent,var(--lv-accent-text))}body[class*=\"lv-theme--\"] .lv-donate__body{display:flex;align-items:center;gap:1.3em;margin-top:1.1em}body[class*=\"lv-theme--\"] .lv-donate__qr{width:9.5em;height:9.5em;flex:0 0 auto;padding:.5em;border-radius:.8em;background:#fff;box-shadow:var(--lv-shadow-1)}body[class*=\"lv-theme--\"] .lv-donate__qr img{display:block;width:100%;height:100%}body[class*=\"lv-theme--\"] .lv-donate__text{color:var(--lv-text-2);font-size:1em;line-height:1.5}body[class*=\"lv-theme--\"] .lv-donate__link{margin-top:.7em;color:var(--lv-accent);font-size:.95em;word-break:break-all}";

    /* Поддержка автора — страница и QR-код. */
    var DONATE_URL = 'https://www.donationalerts.com/r/hanatos';
    var DONATE_QR = 'https://files.donationalerts.com/uploads/qr/8814263/qr_dd68d9b9710c318188cf427215bebda4.png';

    /* Иконка плагина: «зрение» — глаз. В меню Lampa — белая, в настройках — цветная. */
    var ICON_EYE = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.7"/></svg>';

    /* Значок доната в шапке — чашка. */
    var ICON_COFFEE = '<svg viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 8.5h11v6.2a4.8 4.8 0 0 1-4.8 4.8H9.3a4.8 4.8 0 0 1-4.8-4.8V8.5Z"/><path d="M15.5 9.8h1.4a2.4 2.4 0 0 1 0 4.8h-1.4"/><path d="M8.5 3.2v2.2M12 3.2v2.2"/></svg>';

    /* =======================================================================
     * Utils
     * ===================================================================== */

    function log() {
        if (window.console && console.log) console.log.apply(console, ['Lampa Vision'].concat(Array.prototype.slice.call(arguments)));
    }

    function warn() {
        if (window.console && console.warn) console.warn.apply(console, ['Lampa Vision'].concat(Array.prototype.slice.call(arguments)));
    }

    function clamp(value, min, max) {
        value = parseFloat(value);

        if (isNaN(value)) value = min;

        return value < min ? min : (value > max ? max : value);
    }

    function toggleClass(el, name, state) {
        if (!el) return;

        if (state) el.classList.add(name);
        else el.classList.remove(name);
    }

    function el(tag, cls, text) {
        var node = document.createElement(tag);

        if (cls) node.className = cls;
        if (text !== undefined && text !== null) node.textContent = text;

        return node;
    }

    function isHex(value) {
        return /^#?([0-9a-f]{3}|[0-9a-f]{6})$/i.test(String(value || '').trim());
    }

    function hexToRgb(hex) {
        var value = String(hex || '').replace('#', '').trim();

        if (value.length === 3) value = value[0] + value[0] + value[1] + value[1] + value[2] + value[2];

        var num = parseInt(value, 16);

        if (isNaN(num)) num = 0;

        return { r: (num >> 16) & 255, g: (num >> 8) & 255, b: num & 255 };
    }

    function rgba(hex, alpha) {
        var c = hexToRgb(hex);

        return 'rgba(' + c.r + ',' + c.g + ',' + c.b + ',' + alpha + ')';
    }

    function prefersReducedMotion() {
        return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    }

    /* =======================================================================
     * Settings — модель настроек и хранилище
     * ===================================================================== */

    var DEFAULTS = {
        enabled: true,
        theme: 'dark-glass',
        glass: true,
        glass_alpha: 55,
        blur: 18,
        shadow: 100,
        radius: 0.9,
        accent: '#4c8dff',
        nav_style: 'glass',
        nav_mode: 'top',
        poster_w: 12.75,
        text_scale: 100,
        density: 100,
        density_mode: 'auto',
        decor: true,
        hero: true,
        hero_h: 24,
        animations: true,
        anim_speed: 100,
        anim_intensity: 100,
        oled_pure: true,
        oled_dim: true,
        oled_glow: 60
    };

    var settingsListeners = [];

    var Settings = {
        get: function (key) {
            if (!Lampa.Storage) return DEFAULTS[key];

            var raw = Lampa.Storage.get(PREFIX + key, '');

            if (raw === '' || raw === null || raw === undefined) return DEFAULTS[key];

            return raw;
        },

        set: function (key, value) {
            if (!Lampa.Storage) return;

            Lampa.Storage.set(PREFIX + key, value);

            Settings.emit(key, value);
        },

        bool: function (key) {
            var value = Settings.get(key);

            return value === true || value === 'true' || value === 1 || value === '1';
        },

        num: function (key) {
            var value = Settings.get(key);

            return typeof value === 'number' ? value : parseFloat(value);
        },

        onChange: function (callback) {
            settingsListeners.push(callback);
        },

        emit: function (key, value) {
            for (var i = 0; i < settingsListeners.length; i++) {
                try {
                    settingsListeners[i](key, value);
                } catch (e) {
                    warn('listener error', e);
                }
            }
        },

        reset: function () {
            for (var key in DEFAULTS) {
                if (!Object.prototype.hasOwnProperty.call(DEFAULTS, key)) continue;

                if (Lampa.Storage) Lampa.Storage.set(PREFIX + key, DEFAULTS[key]);
            }

            Settings.emit('*', null);
        }
    };

    /* =======================================================================
     * Theme — применяет тему, классы body и CSS-переменные
     * ===================================================================== */

    var THEMES = [
        { id: 'dark-glass', title: 'Тёмное стекло' },
        { id: 'light-glass', title: 'Светлое стекло' },
        { id: 'oled-black', title: 'OLED Pure Black' }
    ];

    var ACCENTS = [
        { id: '#4c8dff', title: 'Синий' },
        { id: '#8b5cf6', title: 'Фиолетовый' },
        { id: '#2dd4bf', title: 'Бирюзовый' },
        { id: '#22c55e', title: 'Зелёный' },
        { id: '#f59e0b', title: 'Янтарный' },
        { id: '#f43f5e', title: 'Розовый' },
        { id: '#e2e8f0', title: 'Серебристый' }
    ];

    var Theme = {
        list: function () {
            return THEMES;
        },

        title: function (id) {
            for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return THEMES[i].title;

            return THEMES[0].title;
        },

        apply: function () {
            var body = document.body;

            if (!body) return;

            var enabled = Settings.bool('enabled');
            var theme = String(Settings.get('theme'));

            for (var i = 0; i < THEME_CLASSES.length; i++) body.classList.remove(THEME_CLASSES[i]);

            if (enabled && THEME_CLASSES.indexOf('lv-theme--' + theme) >= 0) {
                body.classList.add('lv-theme--' + theme);
            }

            toggleClass(body, 'lv-glass-off', enabled && !Settings.bool('glass'));
            toggleClass(body, 'lv-no-animation', enabled && (!Settings.bool('animations') || prefersReducedMotion()));
            toggleClass(body, 'lv-no-decor', enabled && !Settings.bool('decor'));

            var densityMode = String(Settings.get('density_mode'));

            toggleClass(body, 'lv-compact', enabled && densityMode === 'compact');
            toggleClass(body, 'lv-spacious', enabled && densityMode === 'spacious');

            /* Режим навигации: «top» — верхняя панель вместо бокового меню Lampa. */
            var navMode = String(Settings.get('nav_mode'));
            var navStyle = String(Settings.get('nav_style'));

            toggleClass(body, 'lv-topnav', enabled && navMode === 'top');
            toggleClass(body, 'lv-nav--glass', enabled && navStyle === 'glass');
            toggleClass(body, 'lv-nav--solid', enabled && navStyle === 'solid');
            toggleClass(body, 'lv-nav--minimal', enabled && navStyle === 'minimal');

            Theme.vars();
        },

        vars: function () {
            var body = document.body;

            if (!body) return;

            var style = body.style;
            var accent = Settings.get('accent');

            if (!isHex(accent)) accent = DEFAULTS.accent;

            var radius = clamp(Settings.num('radius'), 0, 2);
            var speed = clamp(Settings.num('anim_speed'), 20, 400);

            style.setProperty('--lv-glass-alpha', (clamp(Settings.num('glass_alpha'), 0, 100) / 100).toFixed(3));
            style.setProperty('--lv-blur', clamp(Settings.num('blur'), 0, 60) + 'px');
            style.setProperty('--lv-shadow', (clamp(Settings.num('shadow'), 0, 300) / 100).toFixed(3));
            style.setProperty('--lv-radius', radius.toFixed(2) + 'em');
            style.setProperty('--lv-radius-sm', (radius * 0.5).toFixed(2) + 'em');
            style.setProperty('--lv-radius-lg', (radius * 1.8).toFixed(2) + 'em');
            style.setProperty('--lv-poster-w', clamp(Settings.num('poster_w'), 8, 20).toFixed(2) + 'em');
            style.setProperty('--lv-text-scale', (clamp(Settings.num('text_scale'), 70, 160) / 100).toFixed(3));
            style.setProperty('--lv-density', (clamp(Settings.num('density'), 60, 160) / 100).toFixed(3));
            style.setProperty('--lv-anim-dur', (0.24 * speed / 100).toFixed(3) + 's');
            style.setProperty('--lv-anim-intensity', (clamp(Settings.num('anim_intensity'), 0, 200) / 100).toFixed(3));
            style.setProperty('--lv-hero-h', clamp(Settings.num('hero_h'), 12, 40).toFixed(1) + 'em');
            style.setProperty('--lv-accent', accent);
            style.setProperty('--lv-accent-soft', rgba(accent, 0.22));
            style.setProperty('--lv-accent-text', '#ffffff');
            style.setProperty('--lv-glow', rgba(accent, (clamp(Settings.num('oled_glow'), 0, 200) / 100).toFixed(3)));
        }
    };

    /* =======================================================================
     * Styles — внедрение дизайн-системы
     * ===================================================================== */

    var Styles = {
        inject: function () {
            if (document.getElementById(STYLE_ID)) return;

            var style = document.createElement('style');

            style.id = STYLE_ID;
            style.type = 'text/css';

            if (EMBEDDED_CSS) {
                style.appendChild(document.createTextNode(EMBEDDED_CSS));
                document.body.appendChild(style);

                return;
            }

            /* Запасной путь: CSS лежит рядом с плагином (сборка не выполнялась). */
            var base = SELF_URL ? SELF_URL.substring(0, SELF_URL.lastIndexOf('/') + 1) : '';

            if (base && Lampa.Utils && typeof Lampa.Utils.putStyle === 'function') {
                Lampa.Utils.putStyle([base + 'lampa-vision.css'], function () {}, function () {
                    warn('не удалось загрузить lampa-vision.css');
                });

                return;
            }

            warn('нет встроенного CSS и не найден lampa-vision.css');
        }
    };

    /* =======================================================================
     * Featured — кинематографичный hero-баннер на главном экране
     *
     * Использует штатный механизм Lampa (ContentRows + card style "wide"),
     * поэтому навигация пультом, контекстное меню и открытие карточки
     * продолжают работать без единого перехвата.
     * ===================================================================== */

    var Featured = {
        row: null,
        items: [],
        waiters: [],
        added: false,
        loading: false,
        failed: false,
        debug: { resolved: 0, ready: 0, failed: 0, flushed: 0 },

        title: function () {
            return Lampa.Lang && Lampa.Lang.translate ? Lampa.Lang.translate('lampa_vision_featured') : 'Lampa Vision';
        },

        start: function () {
            if (!Settings.bool('enabled') || !Settings.bool('hero')) return;

            if (!this.added) this.register();

            if (!this.loading && !this.failed && !this.items.length) this.load();
        },

        /* Строка регистрируется сразу — до того, как главный экран соберётся.
           Так её подхватывает штатный ContentRows.call('main') и она гарантированно
           оказывается в нужном месте, а не «всплывает» позже. */
        register: function () {
            if (this.row) return;

            var self = this;

            this.row = {
                name: 'lampa_vision_featured',
                title: this.title(),
                index: 0,
                screen: ['main'],
                call: function () {
                    return function (call) {
                        self.resolve(call);
                    };
                }
            };

            Lampa.ContentRows.add(this.row);

            this.added = true;
        },

        /* Строка ждёт данные, но не дольше 4 секунд: главный экран не должен
           висеть из-за декоративной строки. */
        resolve: function (call) {
            var self = this;

            this.debug.resolved++;

            if (this.items.length) {
                this.debug.ready++;
                call({ results: this.items, title: this.title() });

                return;
            }

            if (this.failed) {
                this.debug.failed++;

                call({ results: [], title: this.title() });

                return;
            }

            var done = false;

            var finish = function () {
                if (done) return;

                done = true;

                call({ results: self.items, title: self.title() });
            };

            var timer = setTimeout(finish, 4000);

            this.waiters.push(function () {
                clearTimeout(timer);

                finish();
            });
        },

        flush: function () {
            var waiters = this.waiters;

            this.waiters = [];

            for (var i = 0; i < waiters.length; i++) {
                try {
                    waiters[i]();
                } catch (e) {
                    warn('featured waiter error', e);
                }
            }
        },

        load: function () {
            var self = this;

            if (!Lampa.Api || !Lampa.Api.sources || !Lampa.Api.sources.tmdb) {
                this.failed = true;

                this.flush();

                return;
            }

            this.loading = true;

            var done = false;

            var finish = function (items) {
                if (done) return;

                done = true;
                self.loading = false;

                if (!items || !items.length) {
                    self.failed = true;
                } else {
                    self.items = items;
                }

                self.flush();
            };

            var methods = ['trending/movie/week', 'movie/popular', 'trending/tv/week'];

            var attempt = function (index) {
                if (index >= methods.length) {
                    finish([]);

                    return;
                }

                try {
                    Lampa.Api.sources.tmdb.get(methods[index], {}, function (json) {
                        var items = self.prepare(json && json.results ? json.results : []);

                        if (!items.length) {
                            attempt(index + 1);

                            return;
                        }

                        finish(items);
                    }, function () {
                        attempt(index + 1);
                    });
                } catch (e) {
                    warn('featured load error', e);

                    attempt(index + 1);
                }
            };

            attempt(0);
        },

        prepare: function (results) {
            var items = [];

            for (var i = 0; i < results.length && items.length < 12; i++) {
                var item = results[i];

                if (!item || !item.backdrop_path) continue;

                var title = item.title || item.name || item.original_title || item.original_name;

                if (!title) continue;

                var copy = {
                    id: item.id,
                    title: title,
                    name: item.name || item.title,
                    original_name: item.original_name,
                    original_title: item.original_title,
                    overview: item.overview || '',
                    release_date: item.release_date || item.first_air_date || '',
                    first_air_date: item.first_air_date || '',
                    vote_average: item.vote_average,
                    media_type: item.media_type || (item.original_name ? 'tv' : 'movie'),
                    genre_ids: item.genre_ids || [],
                    backdrop_path: item.backdrop_path,
                    poster_path: item.poster_path,
                    cover: '',
                    params: {
                        style: { name: 'wide' },
                        on: { visible: function (card, element) { Featured.decorate(card, element); } }
                    }
                };

                try {
                    if (Lampa.Api && typeof Lampa.Api.img === 'function') {
                        copy.cover = Lampa.Api.img(item.backdrop_path, 'w1280');
                    }
                } catch (e) {}

                copy.lv_high = copy.cover;
                copy.lv_year = Featured.year(copy);
                copy.lv_rating = item.vote_average ? String(Math.round(item.vote_average * 10) / 10) : '';
                copy.lv_type = copy.media_type === 'tv' ? 'Сериал' : 'Фильм';

                items.push(copy);
            }

            return items;
        },

        year: function (item) {
            var date = item.release_date || item.first_air_date || '';

            return date ? String(date).slice(0, 4) : '';
        },

        /* Дополняет широкую карточку мета-данными и обновляет разрешение фона. */
        decorate: function (card, element) {
            try {
                var dom = card && card.render ? card.render(true) : null;

                if (!dom || !dom.querySelector) return;

                var img = dom.querySelector('img.card__img');

                if (img && element.lv_high && img.getAttribute('src') !== element.lv_high) {
                    img.setAttribute('src', element.lv_high);
                }

                var promo = dom.querySelector('.card__promo');

                if (!promo) return;

                var meta = promo.querySelector('.lv-card-meta');

                if (!meta) {
                    meta = el('div', 'lv-card-meta');
                    promo.appendChild(meta);
                }

                var parts = [];

                if (element.lv_type) parts.push(element.lv_type);
                if (element.lv_year) parts.push(element.lv_year);
                if (element.lv_rating) parts.push('★ ' + element.lv_rating);

                meta.textContent = parts.join('  ·  ');
            } catch (e) {
                /* оформление не критично для работы карточки */
            }
        },

        add: function () {
            if (this.added || !this.items.length) return;

            var self = this;

            this.row = {
                name: 'lampa_vision_featured',
                title: this.title(),
                index: 0,
                screen: ['main'],
                call: function () {
                    return {
                        results: self.items,
                        title: self.title()
                    };
                }
            };

            Lampa.ContentRows.add(this.row);

            this.added = true;
        },

        remove: function () {
            if (!this.added || !this.row) return;

            Lampa.ContentRows.remove(this.row);

            this.row = null;
            this.added = false;
        },

        /* Включает или выключает строку и пересобирает главный экран,
           чтобы изменение было видно сразу. */
        refresh: function () {
            var enabled = Settings.bool('enabled') && Settings.bool('hero');

            if (enabled) {
                if (!this.added) this.register();

                if (!this.items.length && !this.loading && !this.failed) this.load();
            } else {
                this.remove();
            }

            try {
                var active = Lampa.Activity.active();

                if (active && active.component === 'main') Lampa.Activity.refresh();
            } catch (e) {
                warn('featured refresh error', e);
            }
        }
    };

    /* =======================================================================
     * Panel — собственный экран настроек Lampa Vision
     * ===================================================================== */

    var Panel = {
        schema: [
            { group: 'lampa_vision_group_look' },

            {
                type: 'select', key: 'theme', label: 'lampa_vision_theme',
                options: function () {
                    var list = [];

                    for (var i = 0; i < THEMES.length; i++) list.push({ value: THEMES[i].id, title: THEMES[i].title });

                    return list;
                }
            },
            { type: 'switch', key: 'glass', label: 'lampa_vision_glass', hint: 'lampa_vision_glass_hint' },
            { type: 'slider', key: 'glass_alpha', label: 'lampa_vision_glass_alpha', min: 0, max: 100, step: 5, unit: '%' },
            { type: 'slider', key: 'blur', label: 'lampa_vision_blur', min: 0, max: 40, step: 2, unit: 'px' },
            { type: 'slider', key: 'shadow', label: 'lampa_vision_shadow', min: 0, max: 200, step: 10, unit: '%' },
            { type: 'slider', key: 'radius', label: 'lampa_vision_radius', min: 0, max: 2, step: 0.1, unit: 'em' },
            { type: 'color', key: 'accent', label: 'lampa_vision_accent' },

            { group: 'lampa_vision_group_ui' },

            {
                type: 'select', key: 'nav_style', label: 'lampa_vision_nav_style',
                options: function () {
                    return [
                        { value: 'glass', title: Panel.translate('lampa_vision_nav_style_glass') },
                        { value: 'solid', title: Panel.translate('lampa_vision_nav_style_solid') },
                        { value: 'minimal', title: Panel.translate('lampa_vision_nav_style_minimal') }
                    ];
                }
            },
            {
                type: 'select', key: 'nav_mode', label: 'lampa_vision_nav_mode',
                options: function () {
                    return [
                        { value: 'top', title: Panel.translate('lampa_vision_nav_mode_top') },
                        { value: 'side', title: Panel.translate('lampa_vision_nav_mode_side') },
                        { value: 'both', title: Panel.translate('lampa_vision_nav_mode_both') }
                    ];
                }
            },
            { type: 'slider', key: 'poster_w', label: 'lampa_vision_poster_w', min: 9, max: 18, step: 0.25, unit: 'em' },
            { type: 'slider', key: 'text_scale', label: 'lampa_vision_text_scale', min: 80, max: 130, step: 5, unit: '%' },
            { type: 'slider', key: 'density', label: 'lampa_vision_density', min: 70, max: 140, step: 5, unit: '%' },
            {
                type: 'select', key: 'density_mode', label: 'lampa_vision_density_mode',
                options: [
                    { value: 'auto', title: 'Как в Lampa' },
                    { value: 'compact', title: 'Компактно' },
                    { value: 'spacious', title: 'Просторно' }
                ]
            },
            { type: 'switch', key: 'decor', label: 'lampa_vision_decor', hint: 'lampa_vision_decor_hint' },
            { type: 'switch', key: 'hero', label: 'lampa_vision_hero', hint: 'lampa_vision_hero_hint' },

            { group: 'lampa_vision_group_anim' },

            { type: 'switch', key: 'animations', label: 'lampa_vision_animations', hint: 'lampa_vision_animations_hint' },
            { type: 'slider', key: 'anim_speed', label: 'lampa_vision_anim_speed', min: 50, max: 250, step: 10, unit: '%' },
            { type: 'slider', key: 'anim_intensity', label: 'lampa_vision_anim_intensity', min: 0, max: 150, step: 10, unit: '%' },

            { group: 'lampa_vision_group_oled' },

            { type: 'switch', key: 'oled_pure', label: 'lampa_vision_oled_pure', hint: 'lampa_vision_oled_hint' },
            { type: 'switch', key: 'oled_dim', label: 'lampa_vision_oled_dim', hint: 'lampa_vision_oled_dim_hint' },
            { type: 'slider', key: 'oled_glow', label: 'lampa_vision_oled_glow', min: 0, max: 150, step: 10, unit: '%' },

            { group: 'lampa_vision_group_other' },

            { type: 'switch', key: 'enabled', label: 'lampa_vision_enabled' },
            { type: 'action', label: 'lampa_vision_donate', action: 'donate' },
            { type: 'action', label: 'lampa_vision_reset', action: 'reset' },
            { type: 'action', label: 'lampa_vision_native', action: 'native' }
        ],

        translate: function (key) {
            if (Lampa.Lang && typeof Lampa.Lang.translate === 'function') return Lampa.Lang.translate(key);

            return key;
        },

        build: function () {
            var root = el('div', 'lv-panel');

            var head = el('div', 'lv-panel__head');
            var back = el('div', 'lv-panel__back selector');

            back.appendChild(el('span', 'lv-panel__back-ico', '‹'));
            back.appendChild(el('span', 'lv-panel__back-text', this.translate('lampa_vision_back')));

            /* События Lampa (hover:*) не всплывают — привязываемся напрямую. */
            back.addEventListener('hover:enter', function () {
                Lampa.Activity.backward();
            });

            back.addEventListener('hover:focus', function () {
                Panel.focused = back;
            });

            head.appendChild(back);
            head.appendChild(el('div', 'lv-panel__title', this.translate('lampa_vision_title')));

            root.appendChild(head);

            var body = el('div', 'lv-panel__body');

            root.appendChild(body);

            this.fill(root, body);

            return root;
        },

        fill: function (root, body) {
            var self = this;
            var schema = this.schema;

            for (var i = 0; i < schema.length; i++) {
                var item = schema[i];

                if (item.group) {
                    body.appendChild(el('div', 'lv-panel__group', this.translate(item.group)));

                    continue;
                }

                var row = this.row(item);

                row.addEventListener('hover:enter', function (e) {
                    self.activate(e.target);
                });

                row.addEventListener('hover:focus', function (e) {
                    self.focused = e.target;
                });

                body.appendChild(row);
            }
        },

        row: function (item) {
            var typeClass = '';

            if (item.type === 'slider') typeClass = ' lv-slider';
            else if (item.type === 'switch') typeClass = ' lv-switch';
            else if (item.type === 'select') typeClass = ' lv-select';
            else if (item.type === 'color') typeClass = ' lv-color';
            else if (item.type === 'action') typeClass = ' lv-action';

            var row = el('div', 'lv-panel__row' + typeClass + ' selector');

            row.setAttribute('data-lv-type', item.type);

            if (item.key) row.setAttribute('data-lv-key', item.key);

            if (item.action) row.setAttribute('data-lv-action', item.action);

            var label = el('div', 'lv-panel__label', this.translate(item.label));

            row.appendChild(label);

            if (item.type === 'switch') {
                var track = el('div', 'lv-switch__track');
                var knob = el('div', 'lv-switch__knob');

                track.appendChild(knob);
                row.appendChild(track);
            } else if (item.type === 'slider') {
                row.appendChild(el('div', 'lv-slider__value'));

                var track = el('div', 'lv-slider__track');

                track.appendChild(el('div', 'lv-slider__fill'));
                row.appendChild(track);
            } else if (item.type === 'select' || item.type === 'color') {
                row.appendChild(el('div', 'lv-panel__value'));
            }

            if (item.hint) row.appendChild(el('div', 'lv-panel__hint', this.translate(item.hint)));

            this.update(row, item);

            return row;
        },

        update: function (row, item) {
            if (!row || !item || !item.key) return;

            var value = Settings.get(item.key);

            if (item.type === 'switch') {
                toggleClass(row, 'lv-switch--on', Settings.bool(item.key));
            } else if (item.type === 'slider') {
                var min = item.min, max = item.max;
                var num = clamp(Settings.num(item.key), min, max);
                var percent = max === min ? 0 : (num - min) / (max - min) * 100;

                var fill = row.querySelector('.lv-slider__fill');

                if (fill) fill.style.width = percent.toFixed(1) + '%';

                var valueNode = row.querySelector('.lv-slider__value');

                if (valueNode) {
                    var shown = (item.step < 1 ? num.toFixed(2) : String(Math.round(num)));

                    valueNode.textContent = shown + (item.unit ? ' ' + item.unit : '');
                }
            } else if (item.type === 'select') {
                var options = typeof item.options === 'function' ? item.options() : item.options;
                var title = '';

                for (var i = 0; i < options.length; i++) {
                    if (options[i].value === value) {
                        title = options[i].title;

                        break;
                    }
                }

                var valueNode2 = row.querySelector('.lv-panel__value');

                if (valueNode2) valueNode2.textContent = title;
            } else if (item.type === 'color') {
                var valueNode3 = row.querySelector('.lv-panel__value');

                if (valueNode3) {
                    var dot = el('span', 'lv-chip__dot');

                    dot.style.background = isHex(value) ? value : DEFAULTS.accent;
                    valueNode3.appendChild(dot);
                    valueNode3.appendChild(document.createTextNode(String(value).toUpperCase()));
                }
            }
        },

        updateAll: function (root) {
            var self = this;

            if (!root) return;

            var rows = root.querySelectorAll('.lv-panel__row');

            for (var i = 0; i < rows.length; i++) {
                var key = rows[i].getAttribute('data-lv-key');

                if (!key) continue;

                for (var j = 0; j < this.schema.length; j++) {
                    if (this.schema[j].key === key) {
                        self.update(rows[i], this.schema[j]);

                        break;
                    }
                }
            }
        },

        activate: function (row) {
            var type = row.getAttribute('data-lv-type');
            var key = row.getAttribute('data-lv-key');

            if (type === 'switch') {
                Settings.set(key, !Settings.bool(key));

                this.update(row, this.schemaByKey(key));

                return;
            }

            if (type === 'slider') {
                this.step(row, 1);

                return;
            }

            if (type === 'select') {
                this.openSelect(row, this.schemaByKey(key));

                return;
            }

            if (type === 'color') {
                this.openColor(row);

                return;
            }

            if (type === 'action') {
                var action = row.getAttribute('data-lv-action');

                if (action === 'donate') {
                    Donate.open();

                    return;
                }

                if (action === 'reset') {
                    Settings.reset();
                    Theme.apply();
                    Featured.refresh();
                    this.updateAll(row.parentNode);
                    this.notify(this.translate('lampa_vision_reset_done'));
                } else if (action === 'native') {
                    /* Открыть стандартные настройки Lampa поверх панели. */
                    var item = document.querySelector('.menu__item[data-action="settings"]');

                    if (item) {
                        Lampa.Utils.trigger(item, 'hover:enter');
                    } else {
                        Lampa.Activity.backward();
                    }
                }

                return;
            }
        },

        schemaByKey: function (key) {
            for (var i = 0; i < this.schema.length; i++) if (this.schema[i].key === key) return this.schema[i];

            return null;
        },

        step: function (row, direction) {
            var item = this.schemaByKey(row.getAttribute('data-lv-key'));

            if (!item) return;

            var step = item.step || 1;
            var value = clamp(Settings.num(item.key) + step * direction, item.min, item.max);

            Settings.set(item.key, value);

            this.update(row, item);
        },

        openSelect: function (row, item) {
            if (!item) return;

            var self = this;
            var options = typeof item.options === 'function' ? item.options() : item.options;
            var current = Settings.get(item.key);
            var items = [];

            for (var i = 0; i < options.length; i++) {
                items.push({
                    title: options[i].title,
                    value: options[i].value,
                    selected: options[i].value === current
                });
            }

            Lampa.Select.show({
                title: this.translate(item.label),
                items: items,
                onSelect: function (choice) {
                    Settings.set(item.key, choice.value);

                    self.update(row, item);
                },
                /* Lampa не возвращает фокус на закрывшийся селект сам — это делает вызывающий код. */
                onBack: function () {
                    Lampa.Controller.toggle('lampa_vision_panel');
                }
            });
        },

        openColor: function (row) {
            var self = this;
            var items = [];

            for (var i = 0; i < ACCENTS.length; i++) {
                items.push({ title: ACCENTS[i].title, value: ACCENTS[i].id, selected: ACCENTS[i].id === Settings.get('accent') });
            }

            items.push({ title: this.translate('lampa_vision_accent_custom'), value: '__custom__' });

            Lampa.Select.show({
                title: this.translate('lampa_vision_accent'),
                items: items,
                onSelect: function (choice) {
                    if (choice.value === '__custom__') {
                        self.openColorInput(row);

                        return;
                    }

                    Settings.set('accent', choice.value);

                    self.update(row, self.schemaByKey('accent'));
                },
                onBack: function () {
                    Lampa.Controller.toggle('lampa_vision_panel');
                }
            });
        },

        openColorInput: function (row) {
            var self = this;

            if (!Lampa.Input || typeof Lampa.Input.edit !== 'function') {
                this.notify(this.translate('lampa_vision_accent_manual'));

                return;
            }

            Lampa.Input.edit({
                title: this.translate('lampa_vision_accent'),
                value: Settings.get('accent'),
                free: true,
                nosave: true,
                nomic: true,
                confirmOnly: true
            }, function (value) {
                if (!isHex(value)) return;

                Settings.set('accent', String(value).trim());

                self.update(row, self.schemaByKey('accent'));
            });
        },

        notify: function (text) {
            if (Lampa.Noty && typeof Lampa.Noty.show === 'function') Lampa.Noty.show(text, { time: 2200 });
        }
    };

    /* =======================================================================
     * PanelScreen — компонент экрана панели
     * ===================================================================== */

    function PanelScreen(object) {
        var scroll = null;
        var root = null;
        var last = null;

        this.create = function () {
            root = Panel.build();

            scroll = new Lampa.Scroll({ mask: true, over: true, step: 200 });

            var body = root.querySelector('.lv-panel__body');
            var nodes = Array.prototype.slice.call(body.childNodes);

            for (var i = 0; i < nodes.length; i++) scroll.append(nodes[i]);

            var scrollDom = scroll.render(true);

            scrollDom.querySelector('.scroll__content').classList.add('lv-panel__scroll');
            scrollDom.querySelector('.scroll__content').setAttribute('data-mheight', '');

            body.appendChild(scrollDom);

            var rows = root.querySelectorAll('.lv-panel__row');

            for (var i = 0; i < rows.length; i++) {
                rows[i].addEventListener('hover:focus', function (e) {
                    last = e.target;

                    if (scroll) {
                        try {
                            scroll.update(e.target, false);
                        } catch (err) {}
                    }
                });
            }

            this.html = root;

            return this.render();
        },

        this.render = function () {
            return root;
        },

        this.start = function () {
            var self = this;

            Lampa.Controller.add('lampa_vision_panel', {
                toggle: function () {
                    Lampa.Controller.collectionSet(root);
                    Lampa.Controller.collectionFocus(last || root.querySelector('.selector'), root);
                },
                up: function () {
                    self.move(-1);
                },
                down: function () {
                    self.move(1);
                },
                left: function () {
                    self.adjust(-1);
                },
                right: function () {
                    self.adjust(1);
                },
                back: function () {
                    Lampa.Activity.backward();
                }
            });

            Lampa.Controller.toggle('lampa_vision_panel');

            setTimeout(function () {
                Lampa.Controller.collectionSet(root);
                Lampa.Controller.collectionFocus(last || root.querySelector('.selector'), root);
            }, 60);
        },

        this.stop = function () {},

        this.destroy = function () {
            if (scroll) {
                scroll.destroy();
                scroll = null;
            }

            if (root) {
                root.remove();
                root = null;
            }
        },

        this.move = function (direction) {
            var list = Array.prototype.slice.call(root.querySelectorAll('.selector'));
            var index = list.indexOf(Panel.focused);

            if (index < 0) index = direction > 0 ? -1 : list.length;

            index += direction;

            if (index < 0) index = 0;
            if (index >= list.length) index = list.length - 1;

            var target = list[index];

            if (!target) return;

            last = target;

            Lampa.Controller.collectionFocus(target, root);
        },

        this.adjust = function (direction) {
            var focused = Panel.focused;

            if (!focused || focused.getAttribute('data-lv-type') !== 'slider') return;

            Panel.step(focused, direction);
        }
    }

    /* =======================================================================
     * Native settings — раздел в стандартных настройках Lampa
     * ===================================================================== */

    var Native = {
        registered: false,

        register: function () {
            if (this.registered) return;

            this.registered = true;

            Lampa.SettingsApi.addComponent({
                component: 'lampa_vision',
                name: 'Lampa Vision',
                icon: ICON_EYE
            });

            var self = this;

            Lampa.SettingsApi.addParam({
                component: 'lampa_vision',
                param: { type: 'title' },
                field: { name: 'Lampa Vision ' + VERSION }
            });

            Lampa.SettingsApi.addParam({
                component: 'lampa_vision',
                param: { name: PREFIX + 'enabled', type: 'trigger', default: true },
                field: { name: 'Плагин включён', description: 'Отключение полностью возвращает оформление Lampa' },
                onChange: function () { self.changed('enabled'); }
            });

            Lampa.SettingsApi.addParam({
                component: 'lampa_vision',
                param: {
                    name: PREFIX + 'theme',
                    type: 'select',
                    values: {
                        'dark-glass': 'Тёмное стекло',
                        'light-glass': 'Светлое стекло',
                        'oled-black': 'OLED Pure Black'
                    },
                    default: 'dark-glass'
                },
                field: { name: 'Тема оформления' },
                onChange: function () { self.changed('theme'); }
            });

            Lampa.SettingsApi.addParam({
                component: 'lampa_vision',
                param: { name: PREFIX + 'glass', type: 'trigger', default: true },
                field: { name: 'Стеклянный эффект' },
                onChange: function () { self.changed('glass'); }
            });

            Lampa.SettingsApi.addParam({
                component: 'lampa_vision',
                param: { name: PREFIX + 'animations', type: 'trigger', default: true },
                field: { name: 'Анимации' },
                onChange: function () { self.changed('animations'); }
            });

            Lampa.SettingsApi.addParam({
                component: 'lampa_vision',
                param: { name: PREFIX + 'hero', type: 'trigger', default: true },
                field: { name: 'Hero-баннер на главном экране' },
                onChange: function () { self.changed('hero'); }
            });

            Lampa.SettingsApi.addParam({
                component: 'lampa_vision',
                param: { type: 'button' },
                field: { name: 'Открыть панель Lampa Vision' },
                onChange: function () { self.openPanel(); }
            });
        },

        changed: function () {
            Theme.apply();
        },

        openPanel: function () {
            Lampa.Activity.push({
                url: '',
                title: 'Lampa Vision',
                component: 'lampa_vision_panel',
                page: 1
            });
        }
    };

    /* =======================================================================
     * Donate — окно поддержки автора
     * ===================================================================== */

    var Donate = {
        root: null,
        focused: null,

        translate: function (key) {
            if (Lampa.Lang && typeof Lampa.Lang.translate === 'function') {
                var value = Lampa.Lang.translate(key);

                if (value && value !== key) return value;
            }

            return key;
        },

        open: function () {
            if (this.root) return;

            var self = this;
            var root = el('div', 'lv-donate');
            var panel = el('div', 'lv-donate__panel');
            var head = el('div', 'lv-donate__head');
            var title = el('div', 'lv-donate__title', this.translate('lampa_vision_donate_title'));
            var close = el('div', 'lv-donate__close selector', '✕');
            var body = el('div', 'lv-donate__body');
            var qr = el('div', 'lv-donate__qr');
            var side = el('div', 'lv-donate__side');
            var img = document.createElement('img');

            img.setAttribute('src', DONATE_QR);
            img.setAttribute('alt', 'QR');
            img.setAttribute('loading', 'lazy');

            qr.appendChild(img);

            side.appendChild(el('div', 'lv-donate__text', this.translate('lampa_vision_donate_text')));
            side.appendChild(el('div', 'lv-donate__link', DONATE_URL));

            body.appendChild(qr);
            body.appendChild(side);

            close.addEventListener('hover:enter', function () { self.close(true); });
            close.addEventListener('hover:focus', function () { self.focused = close; });

            head.appendChild(title);
            head.appendChild(close);

            panel.appendChild(head);
            panel.appendChild(body);

            root.appendChild(panel);

            document.body.appendChild(root);

            this.root = root;
            this.focused = close;

            toggleClass(document.body, 'lv-donate--open', true);

            Lampa.Controller.add('lampa_vision_donate', {
                toggle: function () {
                    Lampa.Controller.collectionSet(self.root);
                    Lampa.Controller.collectionFocus(self.focused || self.root.querySelector('.selector'), self.root);
                },
                back: function () { self.close(true); },
                gone: function () { self.close(false); }
            });

            Lampa.Controller.toggle('lampa_vision_donate');
        },

        close: function (restore) {
            if (!this.root) return;

            var root = this.root;

            this.root = null;
            this.focused = null;

            toggleClass(document.body, 'lv-donate--open', false);

            if (root.parentNode) root.parentNode.removeChild(root);

            if (restore) Lampa.Controller.toggle('head');
        }
    };

    /* =======================================================================
     * TopNav — горизонтальная навигация в шапке (стиль главной страницы Apple TV)
     *
     * Штатное боковое меню Lampa в режиме «top» скрывается: его пункты
     * доступны из горизонтальной полосы в шапке и из выпадающего листа «Ещё».
     * Логика действий не дублируется — команда отдаётся штатному пункту меню
     * (hover:enter), поэтому Router, ParentalControl, Select и редактор меню
     * остаются родными.
     * ===================================================================== */

    var TopNav = {
        root: null,
        list: null,
        moreTab: null,
        sheet: null,
        sheetFocus: null,
        headButton: null,
        togglePatched: false,
        MORE: '__more__',
        PRIMARY: ['main', 'movie', 'tv', 'anime', 'cartoon', 'catalog', 'favorite', 'history'],

        translate: function (key, fallback) {
            if (Lampa.Lang && typeof Lampa.Lang.translate === 'function') {
                var value = Lampa.Lang.translate(key);

                if (value && value !== key) return value;
            }

            return fallback || key;
        },

        mode: function () {
            return String(Settings.get('nav_mode'));
        },

        enabled: function () {
            if (!Settings.bool('enabled')) return false;

            return this.mode() !== 'side';
        },

        /* ------------------------------------------------------------------
         * Штатные пункты меню Lampa
         * ---------------------------------------------------------------- */

        natives: function () {
            var list = [];

            if (!Lampa.Menu || typeof Lampa.Menu.render !== 'function') return list;

            var menu = Lampa.Menu.render();

            if (!menu || !menu.length) return list;

            var nodes = menu.find('.menu__item');

            for (var i = 0; i < nodes.length; i++) {
                var node = nodes[i];
                var text = node.querySelector('.menu__text');
                var label = text ? String(text.textContent || '').trim() : '';

                if (!label) continue;

                list.push({
                    action: node.getAttribute('data-action') || '',
                    label: label,
                    node: node,
                    hidden: node.classList.contains('hidden'),
                    own: node.classList.contains('lv-menu-item')
                });
            }

            return list;
        },

        findNative: function (action) {
            var list = this.natives();

            for (var i = 0; i < list.length; i++) {
                if (list[i].action === action && !list[i].hidden) return list[i];
            }

            return null;
        },

        /* ------------------------------------------------------------------
         * Полоса навигации в шапке
         * ---------------------------------------------------------------- */

        apply: function () {
            if (this.enabled()) {
                if (!this.root) this.build();
            } else {
                this.destroy();
            }
        },

        build: function () {
            this.destroy();

            if (!this.enabled()) return;

            if (!Lampa.Head || typeof Lampa.Head.render !== 'function') return;

            var head = Lampa.Head.render();

            if (!head || !head.length) return;

            var body = head.find('.head__body');

            if (!body.length) return;

            var root = el('div', 'lv-nav');
            var list = el('div', 'lv-nav__list');
            var natives = this.natives();

            root.appendChild(list);

            for (var i = 0; i < natives.length; i++) {
                var item = natives[i];

                if (item.hidden || !item.action) continue;
                if (this.PRIMARY.indexOf(item.action) < 0) continue;

                list.appendChild(this.tab(item.action, item.label));
            }

            this.moreTab = this.tab(this.MORE, this.translate('lampa_vision_more', 'Ещё'));

            list.appendChild(this.moreTab);

            /* Кнопка поддержки автора — вне ленты, всегда на виду. */
            var donate = el('div', 'lv-nav__donate selector');

            donate.setAttribute('data-lv-action', '__donate__');
            donate.setAttribute('title', this.translate('lampa_vision_donate'));

            var ico = el('span', 'lv-nav__donate-ico');

            ico.innerHTML = ICON_COFFEE;

            donate.appendChild(ico);

            donate.addEventListener('hover:enter', function () { Donate.open(); });

            root.appendChild(donate);

            var anchor = body.find('.head__menu-icon');

            if (!anchor.length) anchor = body.find('.head__logo-icon');

            if (anchor.length) body[0].insertBefore(root, anchor[0].nextSibling);
            else body[0].insertBefore(root, body[0].firstChild);

            this.root = root;
            this.list = list;

            this.addHeadButton();
        },

        destroy: function () {
            this.closeSheet(false);

            if (this.root && this.root.parentNode) this.root.parentNode.removeChild(this.root);

            if (this.headButton) {
                this.headButton.remove();
                this.headButton = null;
            }

            this.root = null;
            this.list = null;
            this.moreTab = null;
        },

        tab: function (action, label) {
            var self = this;
            var node = el('div', 'lv-nav__item selector');

            node.setAttribute('data-lv-action', action);
            node.appendChild(el('span', 'lv-nav__label', label));

            /* События Lampa (hover:*) не всплывают — привязываемся напрямую. */
            node.addEventListener('hover:enter', function () { self.activate(node); });
            node.addEventListener('hover:focus', function () { self.reveal(node); });

            return node;
        },

        /* Иконка настроек плагина в правой части шапки. */
        addHeadButton: function () {
            if (this.headButton) return;
            if (!Lampa.Head || typeof Lampa.Head.addIcon !== 'function') return;

            this.headButton = Lampa.Head.addIcon('<svg><use xlink:href="#sprite-settings"></use></svg>', function () {
                Native.openPanel();
            });
        },

        activate: function (node) {
            var action = node.getAttribute('data-lv-action');

            if (action === this.MORE) {
                this.openSheet();

                return;
            }

            var native = this.findNative(action);

            if (!native) {
                /* Пункт скрыт в редакторе меню Lampa — перестраиваем полосу. */
                this.build();

                return;
            }

            this.setActive(action);

            Lampa.Utils.trigger(native.node, 'hover:enter');
        },

        /* Доскроллить ленту до сфокусированной вкладки. */
        reveal: function (node) {
            var list = this.list;

            if (!list) return;

            var width = list.clientWidth;

            if (!width) return;

            var left = node.offsetLeft;
            var right = left + node.offsetWidth;
            var pad = 20;

            if (left - pad < list.scrollLeft) this.scrollTo(left - pad);
            else if (right > list.scrollLeft + width) this.scrollTo(right - width + pad);
        },

        scrollTo: function (left) {
            var list = this.list;

            if (!list) return;

            if (typeof list.scrollTo === 'function' && 'scrollBehavior' in document.documentElement.style) {
                try {
                    list.scrollTo({ left: left, behavior: 'smooth' });

                    return;
                } catch (e) {}
            }

            list.scrollLeft = left;
        },

        setActive: function (action) {
            if (!this.root) return;

            var items = this.root.querySelectorAll('.lv-nav__item');

            for (var i = 0; i < items.length; i++) {
                toggleClass(items[i], 'lv-nav__item--active', items[i].getAttribute('data-lv-action') === action);
            }
        },

        /* ------------------------------------------------------------------
         * Лист разделов (выпадающая панель сверху)
         * ---------------------------------------------------------------- */

        openSheet: function () {
            if (this.sheet) {
                this.focusSheet();

                return;
            }

            var self = this;
            var root = el('div', 'lv-more');
            var panel = el('div', 'lv-more__panel');
            var head = el('div', 'lv-more__head');
            var title = el('div', 'lv-more__title', this.translate('lampa_vision_all_sections', 'Все разделы'));
            var close = el('div', 'lv-more__close selector', '✕');
            var grid = el('div', 'lv-more__grid');
            var natives = this.natives();

            close.addEventListener('hover:enter', function () { self.closeSheet(true); });
            close.addEventListener('hover:focus', function () { self.sheetFocus = close; });

            head.appendChild(title);
            head.appendChild(close);

            for (var i = 0; i < natives.length; i++) {
                if (natives[i].hidden) continue;

                grid.appendChild(this.sheetItem(natives[i]));
            }

            panel.appendChild(head);
            panel.appendChild(grid);

            root.appendChild(panel);

            document.body.appendChild(root);

            this.sheet = root;

            toggleClass(document.body, 'lv-more--open', true);

            Lampa.Controller.toggle('lampa_vision_more');

            setTimeout(function () { self.focusSheet(); }, 40);
        },

        closeSheet: function (restore) {
            if (!this.sheet) return;

            var root = this.sheet;

            this.sheet = null;
            this.sheetFocus = null;

            toggleClass(document.body, 'lv-more--open', false);

            if (root.parentNode) root.parentNode.removeChild(root);

            if (!restore) return;

            var self = this;

            Lampa.Controller.toggle('head');

            setTimeout(function () { self.focusMore(); }, 40);
        },

        sheetItem: function (item) {
            var self = this;
            var node = el('div', 'lv-more__item selector');

            node.appendChild(el('span', 'lv-more__label', item.label));

            node.addEventListener('hover:enter', function () { self.activateSheetItem(item); });
            node.addEventListener('hover:focus', function () { self.sheetFocus = node; });

            return node;
        },

        activateSheetItem: function (item) {
            this.closeSheet(false);

            if (!item.action) {
                /* Наш собственный пункт «Lampa Vision» — открываем панель. */
                if (item.own) Native.openPanel();

                return;
            }

            Lampa.Utils.trigger(item.node, 'hover:enter');
        },

        focusSheet: function () {
            if (!this.sheet) return;

            var target = this.sheetFocus || this.sheet.querySelector('.lv-more__item') || this.sheet.querySelector('.selector');

            if (!target) return;

            Lampa.Controller.collectionFocus(target, this.sheet);
        },

        focusMore: function () {
            if (!this.moreTab || !this.root) return;

            Lampa.Controller.collectionFocus(this.moreTab, this.root);
        },

        /* ------------------------------------------------------------------
         * Регион управления и перехват штатного меню
         * ---------------------------------------------------------------- */

        register: function () {
            var self = this;

            Lampa.Controller.add('lampa_vision_more', {
                toggle: function () {
                    if (!self.sheet) return;

                    Lampa.Controller.collectionSet(self.sheet);
                    Lampa.Controller.collectionFocus(self.sheetFocus || self.sheet.querySelector('.lv-more__item') || self.sheet.querySelector('.selector'), self.sheet);
                },
                left: function () { self.step('left'); },
                right: function () { self.step('right'); },
                up: function () { self.step('up'); },
                down: function () { self.step('down'); },                back: function () { self.closeSheet(true); },
                gone: function () { self.closeSheet(false); }
            });

            this.patchToggle();
        },

        /* Навигация по сетке листа: строки считаются по позиции элементов,
           потому что штатный Navigator не понимает перенос строк. */
        step: function (direction) {
            if (!this.sheet) return;

            var items = Array.prototype.slice.call(this.sheet.querySelectorAll('.lv-more__item'));

            if (!items.length) {
                this.closeSheet(true);

                return;
            }

            var index = items.indexOf(this.sheetFocus);
            var columns = this.columns(items);
            var next = index;

            if (index < 0) {
                /* Фокус на кнопке закрытия или где-то ещё. */
                if (direction === 'right' || direction === 'down') {
                    Lampa.Controller.collectionFocus(items[0], this.sheet);

                    return;
                }

                this.closeSheet(true);

                return;
            }

            if (direction === 'left') next = index - 1;
            else if (direction === 'right') next = index + 1;
            else if (direction === 'up') next = index - columns;
            else next = index + columns;

            if (next < 0) {
                if (direction === 'up') {
                    var close = this.sheet.querySelector('.lv-more__close');

                    if (close) {
                        Lampa.Controller.collectionFocus(close, this.sheet);

                        return;
                    }
                }

                this.closeSheet(true);

                return;
            }

            if (next >= items.length) {
                this.closeSheet(true);

                return;
            }

            Lampa.Controller.collectionFocus(items[next], this.sheet);
        },

        /* Сколько элементов в одной строке сетки. */
        columns: function (items) {
            var top = items[0].offsetTop;
            var count = 0;

            for (var i = 0; i < items.length; i++) {
                if (items[i].offsetTop !== top) break;

                count++;
            }

            return count > 0 ? count : 1;
        },

        /* В режиме «top» боковое меню не открывается — вместо него лист разделов. */
        patchToggle: function () {
            if (this.togglePatched) return;

            var self = this;
            var original = Lampa.Controller.toggle;

            this.togglePatched = true;

            Lampa.Controller.toggle = function (name, force) {
                if (name === 'menu' && self.enabled() && self.mode() === 'top') {
                    if (self.sheet) self.closeSheet(true);
                    else self.openSheet();

                    return;
                }

                return original.apply(Lampa.Controller, arguments);
            };
        },

        /* Активная вкладка следует за текущим экраном. */
        followActivity: function () {
            var self = this;

            Lampa.Listener.follow('activity', function (event) {
                if (!event || event.type !== 'start') return;

                self.setActive(self.actionOf(event.object));
            });
        },

        actionOf: function (object) {
            if (!object) return '';

            var comp = object.component;

            if (comp === 'main') return 'main';
            if (comp === 'category') {
                if (object.url === 'tv') return 'tv';
                if (object.url === 'anime') return 'anime';
                if (object.url === 'movie') return object.genres ? 'cartoon' : 'movie';

                return 'movie';
            }
            if (comp === 'category_full') return 'catalog';
            if (comp === 'bookmarks') return 'favorite';
            if (comp === 'watch_history' || comp === 'favorite') return 'history';
            if (comp === 'settings') return 'settings';

            return '';
        }
    };

    /* =======================================================================
     * Menu — пункт «Lampa Vision» в боковом меню
     * ===================================================================== */

    var Menu = {
        button: null,

        add: function () {
            if (this.button) return;

            this.button = Lampa.Menu.addButton(ICON_EYE, 'Lampa Vision', function () {
                Native.openPanel();
            });

            /* Метка нужна, чтобы отличить наш пункт в листе разделов. */
            this.button.addClass('lv-menu-item');
        },

        remove: function () {
            if (!this.button) return;

            this.button.remove();
            this.button = null;
        }
    };

    /* =======================================================================
     * Boot
     * ===================================================================== */

    function applyAll() {
        Theme.apply();

        if (Settings.bool('enabled')) {
            Menu.add();
        } else {
            Menu.remove();
        }

        TopNav.apply();
    }

    function init() {
        if (!window.Lampa || !Lampa.Storage) {
            warn('Lampa API недоступен');

            return;
        }

        /* Регистрация переводов — нужна до отрисовки любых шаблонов. */
        if (Lampa.Lang && typeof Lampa.Lang.add === 'function') {
            Lampa.Lang.add({
                lampa_vision_title: { ru: 'Lampa Vision', en: 'Lampa Vision' },
                lampa_vision_back: { ru: 'Назад', en: 'Back' },
                lampa_vision_featured: { ru: 'Главное', en: 'Featured' },
                lampa_vision_group_look: { ru: 'Оформление', en: 'Appearance' },
                lampa_vision_group_ui: { ru: 'Интерфейс', en: 'Interface' },
                lampa_vision_group_anim: { ru: 'Анимации', en: 'Animations' },
                lampa_vision_group_oled: { ru: 'OLED', en: 'OLED' },
                lampa_vision_group_other: { ru: 'Прочее', en: 'Other' },
                lampa_vision_theme: { ru: 'Тема оформления', en: 'Theme' },
                lampa_vision_glass: { ru: 'Стеклянный эффект', en: 'Glass effect' },
                lampa_vision_glass_hint: { ru: 'Полупрозрачные панели с размытием', en: 'Translucent panels with blur' },
                lampa_vision_glass_alpha: { ru: 'Прозрачность панелей', en: 'Panel transparency' },
                lampa_vision_blur: { ru: 'Размытие', en: 'Blur' },
                lampa_vision_shadow: { ru: 'Интенсивность теней', en: 'Shadow intensity' },
                lampa_vision_radius: { ru: 'Скругление элементов', en: 'Corner radius' },
                lampa_vision_accent: { ru: 'Акцентный цвет', en: 'Accent colour' },
                lampa_vision_accent_custom: { ru: 'Свой цвет…', en: 'Custom colour…' },
                lampa_vision_accent_manual: { ru: 'Введите цвет в настройках', en: 'Enter a colour in settings' },
                lampa_vision_nav_style: { ru: 'Оформление верхней панели', en: 'Top bar style' },
                lampa_vision_nav_style_glass: { ru: 'Стекло', en: 'Glass' },
                lampa_vision_nav_style_solid: { ru: 'Плотный', en: 'Solid' },
                lampa_vision_nav_style_minimal: { ru: 'Минимализм', en: 'Minimal' },
                lampa_vision_nav_mode: { ru: 'Режим навигации', en: 'Navigation mode' },
                lampa_vision_nav_mode_top: { ru: 'Верхняя панель', en: 'Top bar' },
                lampa_vision_nav_mode_side: { ru: 'Боковое меню Lampa', en: 'Lampa side menu' },
                lampa_vision_nav_mode_both: { ru: 'Панель и боковое меню', en: 'Top bar and side menu' },
                lampa_vision_more: { ru: 'Ещё', en: 'More' },
                lampa_vision_all_sections: { ru: 'Все разделы', en: 'All sections' },
                lampa_vision_donate: { ru: 'Поддержать автора', en: 'Support the author' },
                lampa_vision_donate_title: { ru: 'Поддержать автора', en: 'Support the author' },
                lampa_vision_donate_text: { ru: 'Поддержка добровольная: плагин бесплатный и полностью рабочий без неё.', en: 'Support is voluntary: the plugin stays free and fully working without it.' },
                lampa_vision_poster_w: { ru: 'Размер постеров', en: 'Poster size' },
                lampa_vision_text_scale: { ru: 'Размер текста', en: 'Text size' },
                lampa_vision_density: { ru: 'Плотность интерфейса', en: 'Interface density' },
                lampa_vision_density_mode: { ru: 'Режим плотности', en: 'Density mode' },
                lampa_vision_decor: { ru: 'Декоративные элементы', en: 'Decorative elements' },
                lampa_vision_decor_hint: { ru: 'Свечения, градиенты и подложки', en: 'Glows, gradients and backdrops' },
                lampa_vision_hero: { ru: 'Hero-баннер на главном экране', en: 'Hero banner on home screen' },
                lampa_vision_hero_hint: { ru: 'Кинематографичная строка вверху главного экрана', en: 'Cinematic row on top of the home screen' },
                lampa_vision_animations: { ru: 'Анимации', en: 'Animations' },
                lampa_vision_animations_hint: { ru: 'Учитывается prefers-reduced-motion', en: 'Respects prefers-reduced-motion' },
                lampa_vision_anim_speed: { ru: 'Плавность переходов', en: 'Transition smoothness' },
                lampa_vision_anim_intensity: { ru: 'Интенсивность эффектов', en: 'Effect intensity' },
                lampa_vision_oled_pure: { ru: 'Абсолютно чёрный фон', en: 'Pure black background' },
                lampa_vision_oled_dim: { ru: 'Приглушение статичных элементов', en: 'Dim static elements' },
                lampa_vision_oled_glow: { ru: 'Яркость световых акцентов', en: 'Light accent brightness' },
                lampa_vision_oled_hint: { ru: 'Применяется в теме OLED Pure Black', en: 'Applies in OLED Pure Black theme' },
                lampa_vision_oled_dim_hint: { ru: 'Меньше светящихся областей на экране', en: 'Fewer glowing areas on screen' },
                lampa_vision_enabled: { ru: 'Плагин включён', en: 'Plugin enabled' },
                lampa_vision_reset: { ru: 'Сбросить настройки', en: 'Reset settings' },
                lampa_vision_reset_done: { ru: 'Настройки Lampa Vision сброшены', en: 'Lampa Vision settings reset' },
                lampa_vision_native: { ru: 'Стандартные настройки Lampa', en: 'Lampa settings' }
            });
        }

        Styles.inject();

        /* Значения по умолчанию — чтобы Storage.field отдавал корректные значения. */
        if (Lampa.Params) {
            Lampa.Params.select(PREFIX + 'theme', {
                'dark-glass': 'Тёмное стекло',
                'light-glass': 'Светлое стекло',
                'oled-black': 'OLED Pure Black'
            }, 'dark-glass');
            Lampa.Params.trigger(PREFIX + 'enabled', true);
            Lampa.Params.trigger(PREFIX + 'glass', true);
            Lampa.Params.trigger(PREFIX + 'animations', true);
            Lampa.Params.trigger(PREFIX + 'hero', true);
        }

        Lampa.Component.add('lampa_vision_panel', PanelScreen);

        Native.register();

        TopNav.register();
        TopNav.followActivity();

        applyAll();

        Settings.onChange(function (key) {
            Theme.apply();

            if (key === 'enabled' || key === 'hero') {
                if (Settings.bool('enabled')) Menu.add();
                else Menu.remove();

                Featured.refresh();
            }

            if (key === 'enabled' || key === 'nav_mode') TopNav.apply();
        });

        if (Lampa.Storage && Lampa.Storage.listener) {
            Lampa.Storage.listener.follow('change', function (event) {
                if (event && event.name && event.name.indexOf(PREFIX) === 0) {
                    Settings.emit(event.name.substring(PREFIX.length), event.value);
                }
            });
        }

        Featured.start();

        /* Публичный доступ к модулям плагина — удобно для отладки и расширений. */
        window.LampaVision = {
            version: VERSION,
            settings: Settings,
            theme: Theme,
            panel: Panel,
            featured: Featured,
            topnav: TopNav,
            apply: applyAll,
            openPanel: function () { Native.openPanel(); }
        };

        log('инициализирован, версия ' + VERSION);
    }

    if (window.appready) {
        init();
    } else if (window.Lampa && Lampa.Listener) {
        Lampa.Listener.follow('app', function (event) {
            if (event && event.type === 'ready') init();
        });
    } else {
        var wait = setInterval(function () {
            if (!window.Lampa) return;

            clearInterval(wait);

            if (window.appready) init();
            else Lampa.Listener.follow('app', function (event) {
                if (event && event.type === 'ready') init();
            });
        }, 100);
    }
})();
