// Update notices. The extension is installed from a folder, so the browser doesn't update it: a few times a
// day this looks up the repo's latest published release (drafts and pre-releases don't count) and, if it's
// newer, puts NEW on the toolbar icon, notifies once per version, and shows it in the popup (popup.js).
// Nothing is downloaded or run by itself, and nothing about the user or their records is sent.
//   { action: 'tcaUpdateState' }   →  { available: { version, notes, page, zip } | null, ready: version | null }
//        ready: the files in the folder are already newer than the version running, so a reload finishes it
//   { action: 'tcaUpdateReload' }  →  reloads the extension, or { ok: false, error } while a tool is working
// Loaded in the service worker by autofill/background.js. The badge itself is Moonfill's (refreshBadge).
(function () {
  const REPO = 'OC06330/Int-plus-plus';
  const ALARM = 'tcaUpdateCheck';
  const EVERY = 360;   // minutes
  const running = () => chrome.runtime.getManifest().version;

  // Is version a newer than b? ("3.0.31", "3.0.9")
  function newer(a, b) {
    const [x, y] = [a, b].map(v => String(v || '').split('.').map(Number));
    for (let i = 0; i < Math.max(x.length, y.length); i++) if ((x[i] || 0) !== (y[i] || 0)) return (x[i] || 0) > (y[i] || 0);
    return false;
  }
  async function found() {
    const { tcaUpdate } = await chrome.storage.local.get('tcaUpdate');
    return tcaUpdate && newer(tcaUpdate.version, running()) ? tcaUpdate : null;
  }

  async function check() {
    const res = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { credentials: 'omit', cache: 'no-store' });
    if (res.status === 404) await chrome.storage.local.remove('tcaUpdate');   // no release published (any more)
    if (!res.ok) return;
    const release = await res.json();
    const [tag, version] = /^v?(\d+(?:\.\d+){1,3})$/.exec(release.tag_name) || [];
    if (!version) return;
    const { tcaUpdate: before } = await chrome.storage.local.get('tcaUpdate');
    await chrome.storage.local.set({ tcaUpdate: {
      version, notes: String(release.body || '').slice(0, 4000), notified: !!before && before.version === version && before.notified,
      page: `https://github.com/${REPO}/releases/tag/${tag}`, zip: `https://github.com/${REPO}/archive/refs/tags/${tag}.zip`
    } });
  }

  async function show() {
    const update = await found();
    api.available = !!update;
    if (globalThis.refreshBadge) await globalThis.refreshBadge();
    if (!update || update.notified) return;
    await chrome.storage.local.set({ tcaUpdate: { ...update, notified: true } });
    chrome.notifications.create(`tcaUpdate|${update.version}`, {
      type: 'basic', iconUrl: 'assets/intpp128.png', title: `Int++ ${update.version} is out`,
      message: `You have ${running()}. Click to see what's new, or open the extension's menu to download it.`
    });
  }
  // Offline or GitHub not answering: try again next time.
  const checkAndShow = () => check().catch(() => {}).then(show);

  async function reload() {
    const stored = async (prefix, states) => Object.values(await globalThis.TCAStored(prefix)).some(x => x && states.includes(x.state));
    const working = globalThis.TCABusy && globalThis.TCABusy.any() || await stored('moonfillJob_', ['submitting', 'waiting', 'posting']) || await stored('oirRun_', ['running', 'applying', 'held']);
    if (working) return { ok: false, error: 'A scan, setup or review is still going. Let it finish, then reload.' };
    chrome.runtime.reload();
    return { ok: true };
  }
  async function state() {
    let ready = null;
    try {
      const { version } = await (await fetch(chrome.runtime.getURL('manifest.json'), { cache: 'no-store' })).json();
      if (newer(version, running())) ready = version;
    } catch { /* being replaced right now */ }
    return { available: await found(), ready };
  }

  chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    const answer = message && { tcaUpdateState: state, tcaUpdateReload: reload }[message.action];
    if (!answer) return undefined;
    answer().then(sendResponse, error => sendResponse({ ok: false, error: String(error.message || error) }));
    return true;
  });
  chrome.notifications.onClicked.addListener(async id => {
    if (!id.startsWith('tcaUpdate|')) return;
    chrome.notifications.clear(id);
    const update = await found();
    if (update) chrome.tabs.create({ url: update.page });
  });
  chrome.alarms.onAlarm.addListener(alarm => { if (alarm.name === ALARM) checkAndShow(); });
  // Only created if it isn't there: creating it again each time the service worker wakes would restart it.
  chrome.alarms.get(ALARM).then(alarm => { if (!alarm) chrome.alarms.create(ALARM, { delayInMinutes: 1, periodInMinutes: EVERY }); });

  const api = globalThis.TCAUpdate = { available: false, newer, checkAndShow };
  show();
})();
