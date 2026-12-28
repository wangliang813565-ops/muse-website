// node --test tests/analytics-consent.test.cjs
// Execute the actual consent controller with no browser, network or Google tag.
const {test} = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const source = fs.readFileSync(require.resolve('../assets/analytics-consent.js'), 'utf8');
const id = 'G-LOCALQA123';
const key = 'muse-toys-analytics-consent-v1';

function element(dataset = {}) {
  const listeners = {};
  return {
    dataset, hidden: true, focus() {}, setAttribute() {},
    addEventListener(type, fn) { (listeners[type] ||= []).push(fn); },
    fire(type, props = {}) { for (const fn of listeners[type] || []) fn({type, ...props}); }
  };
}

function simulate({origin = 'https://toys.aimuse.ae', path = '/ar/custom/', search = '',
                   measurementId = id, saved, blocked = false} = {}) {
  const scripts = [], cookies = [];
  const panel = element({measurementId, whatsapp: '123456789'});
  const settings = element(), window = element(), document = element();
  const deny = element({analyticsChoice: 'denied'}), allow = element({analyticsChoice: 'granted'});
  panel.querySelectorAll = () => [deny, allow];
  document.getElementById = name => name === 'analytics-notice' ? panel : settings;
  document.querySelector = selector => {
    assert.equal(selector, 'link[rel="canonical"]');
    return {href: origin + path};
  };
  document.createElement = () => ({});
  document.head = {appendChild: script => scripts.push(script)};
  document.referrer = 'https://example.org/private?token=secret#private';
  Object.defineProperty(document, 'cookie', {set: value => cookies.push(value)});
  const localStorage = {
    getItem(k) { assert.equal(k, key); if (blocked) throw Error(); return saved; },
    setItem(k, v) { assert.equal(k, key); if (blocked) throw Error(); saved = v; },
    removeItem() { saved = null; }
  };
  const context = vm.createContext({window, document, localStorage, URL,
    location: {origin, search, hash: '#private', pathname: path},
    setTimeout() {}, clearTimeout() {}});
  const run = () => vm.runInContext(source, context);
  run();
  function click({type = 'click', button = 0, selector, href = 'https://wa.me/123456789?text=secret', ...options} = {}) {
    const link = new URL(href);
    link.matches = link.closest = s => s === selector;
    const target = {closest: s => s === 'a[href]' ? link : null};
    document.fire(type, {isTrusted: true, button, target, ...options});
    assert.equal(link.href, href);
  }
  const commands = name => Array.from(window.dataLayer || []).filter(c => c[0] === name);
  return {panel, settings, allow, deny, window, scripts, cookies, localStorage, run, click, commands,
    events: () => commands('event').map(cmd => cmd[1]), config: () => commands('config')[0][2]};
}

test('unconfigured or preview hosts never activate', () => {
  for (const options of [{origin: 'https://gifts.aimuse.ae'}, {origin: 'http://localhost'}, {measurementId: ''}]) {
    const page = simulate(options);
    assert.ok(page.settings.hidden && page.panel.hidden);
    page.allow.fire('click');
    assert.equal(page.scripts.length, 0);
  }
});

test('no tag, storage cookies or event before opt-in, on denial or for invalid choices', () => {
  for (const saved of [undefined, '{', 'null', JSON.stringify({value: 'granted', at: 1}),
    JSON.stringify({value: 'granted', at: Date.now() + 100000}), JSON.stringify({value: 'analytics_and_ads', at: Date.now()})]) {
    const p = simulate({saved});
    assert.equal(p.panel.hidden, false);
    p.click();
    p.deny.fire('click');
    assert.ok(p.panel.hidden);
    assert.ok(simulate({saved: p.localStorage.getItem(key)}).panel.hidden);
    p.click();
    assert.deepEqual([p.scripts.length, p.cookies.length, p.window.dataLayer], [0, 0, undefined]);
  }
});

test('one page_view and one event per real click, only static labels and URLs in the queue', () => {
  for (const path of ['/ar/custom/', '/custom/']) {
    const p = simulate({path, search: '?utm_source=private&phone=123456789'});
    p.run();
    p.allow.fire('click');
    p.settings.fire('click');
    p.allow.fire('click');
    p.window.fire('pageshow', {persisted: true});
    assert.equal(p.scripts.length, 1);
    assert.equal(p.scripts[0].src, 'https://www.googletagmanager.com/gtag/js?id=' + id);
    assert.equal(p.scripts[0].referrerPolicy, 'no-referrer');
    const cfg = p.config();
    assert.equal(p.commands('config').length, 1);
    assert.equal(p.commands('set').length, 1);
    assert.equal(p.commands('config')[0][2].send_page_view, undefined);
    assert.equal(cfg.allow_google_signals, false);
    assert.equal(cfg.allow_ad_personalization_signals, false);
    assert.equal(cfg.page_location, 'https://toys.aimuse.ae' + path);
    assert.equal(cfg.page_referrer, 'https://example.org/');
    assert.equal(p.commands('consent')[0][2].ad_storage, 'denied');
    assert.equal(p.commands('consent')[1][2].analytics_storage, 'granted');
    for (const option of [{defaultPrevented: true}, {button: 2}, {isTrusted: false},
      {type: 'auxclick', button: 2}, {href: 'https://wa.me.evil.test/123456789'}, {href: 'https://wa.me/456'}]) p.click(option);
    assert.deepEqual(p.events(), []);
    p.click({selector: '[data-chat], [data-basic]'});
    p.click({selector: '[data-ask]'});
    p.click({selector: 'footer', type: 'auxclick', button: 1});
    assert.deepEqual(p.events(), ['whatsapp_click', 'whatsapp_click', 'whatsapp_click']);
    assert.deepEqual(p.commands('event').map(cmd => cmd[2].cta_placement), ['custom', 'wishlist', 'footer']);
    assert.doesNotMatch(JSON.stringify(p.window.dataLayer), /secret|private|123456789|wa\.me|utm_source|text=/);
  }
});

test('withdrawal, cross-tab changes and bfcache restore stop clicks without losing drafts', () => {
  const p = simulate({saved: JSON.stringify({value: 'granted', at: Date.now()})});
  p.settings.fire('click');
  assert.equal(p.panel.hidden, false);
  p.deny.fire('click');
  p.click();
  assert.equal(p.window['ga-disable-' + id], true);
  assert.deepEqual(p.cookies.map(cookie => cookie.split('=')[0]), ['_ga', '_ga_' + id.slice(2)]);
  p.allow.fire('click');
  p.click();
  p.localStorage.removeItem(key);
  p.window.fire('storage', {key});
  p.click();
  p.allow.fire('click');
  p.localStorage.removeItem(key);
  p.window.fire('pageshow', {persisted: true});
  p.click();
  assert.deepEqual(p.events(), ['whatsapp_click']);
  assert.equal(p.scripts.length, 1);
});

test('storage failure and blocked tags leave enquiries usable', () => {
  const p = simulate({blocked: true});
  p.click();
  assert.deepEqual(p.events(), []);
  p.allow.fire('click');
  p.window.gtag = () => { throw Error('tag blocked'); };
  assert.doesNotThrow(() => p.click());
  assert.doesNotThrow(() => p.deny.fire('click'));
  assert.equal(p.cookies.length, 2);
});

test('only the exact QA query sets the fixed campaign and debug fields', () => {
  for (const search of ['?muse_qa=access-check', '?muse_qa=access-check&extra=1', '?muse_qa=access%2Dcheck', '']) {
    const p = simulate({search});
    p.allow.fire('click');
    const expected = {debug_mode: true, traffic_type: 'muse_qa', campaign_source: 'muse_qa',
      campaign_medium: 'qa', campaign_name: 'access_check', page_title: 'MUSE QA | Toys'};
    for (const [k, v] of Object.entries(expected)) {
      assert.equal(p.config()[k], search === '?muse_qa=access-check' ? v : undefined);
    }
    assert.deepEqual(p.events(), []);
  }
});
