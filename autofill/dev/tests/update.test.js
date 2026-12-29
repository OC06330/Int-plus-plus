// Update notices (autofill/update.js): the latest published release against the version running.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const code = readFileSync(new URL('../../update.js', import.meta.url), 'utf8');
const tick = () => new Promise(r => setTimeout(r, 10));

async function worker({store = {}, release, status = 200, folder = '3.0.30', busy = false} = {}) {
  const w = {store, notified: [], opened: [], alarms: [], asked: [], badge: 0, reloads: 0, release, status, folder};
  const messages = [], clicks = [];
  const context = vm.createContext({
    refreshBadge: async () => { w.badge++; },
    TCABusy: {any: () => busy},
    TCAStored: async prefix => Object.fromEntries(Object.entries(store).filter(([k]) => k.startsWith(prefix))),
    fetch: async (url, options) => {
      if (url === 'ext:manifest.json') return {json: async () => ({version: w.folder})};
      w.asked.push([url, options]);
      if (w.status === 'offline') throw new Error('offline');
      return {ok: w.status === 200, status: w.status, json: async () => w.release};
    },
    chrome: {
      runtime: {getManifest: () => ({version: '3.0.30'}), getURL: p => `ext:${p}`, reload: () => { w.reloads++; }, onMessage: {addListener: l => messages.push(l)}},
      storage: {local: {get: async k => ({[k]: store[k]}), set: async o => { Object.assign(store, o); }, remove: async k => { delete store[k]; }}},
      notifications: {create: (id, o) => w.notified.push([id, o]), clear: () => {}, onClicked: {addListener: l => clicks.push(l)}},
      tabs: {create: o => w.opened.push(o.url)},
      alarms: {get: async () => undefined, create: (...a) => w.alarms.push(a), onAlarm: {addListener: l => { w.alarm = l; }}}
    }
  });
  vm.runInContext(code, context);
  await tick();
  w.update = context.TCAUpdate;
  w.ask = action => new Promise(resolve => messages[0]({action}, {}, resolve));
  w.click = id => clicks[0](id);
  return w;
}

test('update: a newer release is notified once, marks the badge, and offers its own page and zip', async () => {
  const w = await worker({release: {tag_name: 'v3.0.31', body: 'Faster setup', html_url: 'https://elsewhere.example'}});
  assert.deepEqual(w.alarms.map(a => a[0]), ['tcaUpdateCheck']);
  w.alarm({name: 'other'});
  await tick();
  assert.equal(w.asked.length, 0);
  w.alarm({name: 'tcaUpdateCheck'});
  await tick();
  assert.equal(w.asked[0][1].credentials, 'omit');
  assert.equal(w.update.available, true);
  await w.update.checkAndShow();
  assert.equal(w.notified.length, 1, 'once per version');
  const {available, ready} = await w.ask('tcaUpdateState');
  assert.equal(ready, null);
  assert.equal(available.notes, 'Faster setup');
  assert.equal(available.zip, 'https://github.com/OC06330/Int-plus-plus/archive/refs/tags/v3.0.31.zip');
  await w.click(w.notified[0][0]);
  assert.deepEqual(w.opened, ['https://github.com/OC06330/Int-plus-plus/releases/tag/v3.0.31']);
  w.release = {tag_name: 'v3.1', body: ''};
  await w.update.checkAndShow();
  assert.equal(w.notified.length, 2, 'the next version is notified too');
});

test('update: the same or an older release, an odd tag, no release, or no connection says nothing', async () => {
  for (const [release, status] of [[{tag_name: 'v3.0.30'}, 200], [{tag_name: 'v3.0.9'}, 200], [{tag_name: '../../evil'}, 200], [null, 404], [null, 403], [null, 'offline']]) {
    const w = await worker({release, status});
    await w.update.checkAndShow();
    assert.deepEqual([w.notified.length, w.update.available], [0, false], JSON.stringify([release, status]));
  }
  const gone = await worker({store: {tcaUpdate: {version: '3.0.31', notified: true}}, status: 404});
  assert.equal(gone.update.available, true);
  await gone.update.checkAndShow();
  assert.equal(gone.update.available, false, 'a release taken down is forgotten');
});

test('update: Reload is offered once the folder has newer files, and refused while a tool is working', async () => {
  let w = await worker({folder: '3.0.31'});
  assert.equal((await w.ask('tcaUpdateState')).ready, '3.0.31');
  assert.equal((await w.ask('tcaUpdateReload')).ok, true);
  assert.equal(w.reloads, 1);
  for (const o of [{busy: true}, {store: {moonfillJob_1: {state: 'waiting'}}}, {store: {oirRun_1: {state: 'held'}}}]) {
    w = await worker(o);
    assert.match((await w.ask('tcaUpdateReload')).error, /still going/);
    assert.equal(w.reloads, 0);
  }
});
