<p align="center"><img src="assets/banner.png" alt="Int++: programme integrations at Awin, one click at a time. Moonfill, Checklist Autofill, AutoSetup and Internal Review."></p>

<p align="center">
  <a href="#how-to-set-up"><b>Set up</b></a> ·
  <a href="#how-to-use-it"><b>Use it</b></a> ·
  <a href="#if-something-goes-wrong"><b>Get help</b></a> ·
  <a href="FAQ.md"><b>FAQ</b></a> ·
  <a href="CHANGELOG.md"><b>What's new</b></a>
</p>

## What is Int++?

**Four tools for Awin Technical Consultants in one browser extension (Edge or Chrome).** Each one starts with a click on the programme's Salesforce Implementation record.

| Tool | What it does | Where to find it |
|---|---|---|
| **🌙 Moonfill** | Submits the Moonpull form, waits for the scan, posts the result to Chatter and fills the five scan fields | **🌙 Submit Moonpull form** on the record |
| **📋 Checklist Autofill** | Fills 30 of the Technical Checklist's 45 fields with the agreed answers (templates for 13 eCommerce platforms), checks nothing else changed, and saves | **Checklist Autofill** panel or floating button |
| **🚀 AutoSetup** | Sets a new programme up in the Awin UI from the record, page by page, then posts a summary to Chatter | **🚀 New Implementation** on the record |
| **🔎 Internal Review** | Reviews the programme in the Awin UI, fixes what it may, deletes the test transactions, fills blank record fields and reports to Chatter | **🔎 IR** on the record |

Built by **Rodier Sangibala** (Moonfill), **Oscar Coleman** (Checklist Autofill, AutoSetup) and **Kaio Da Mota** (Internal Review). [More about who built what](#who-built-it).

<details>
<summary><b>Why use it</b></summary>
<br>

Before, a TC filled in the Moonpull form and copied its result from Teams, went through the Technical Checklist field by field, opened ten Awin pages to set a programme up, and checked them all again for the Internal Review. Now each of those is one click, and the four work together: Moonfill fills the scan fields the checklist leaves alone, the setup's Chatter note is what the review checks against, and no two of them edit the record at the same time.

- **One click each.** No typing the MID or region, no form to fill in, no copy and paste, no going through the checklist field by field, no opening the Awin pages one by one.
- **Nothing to remember.** The program, MID, country, offer, commission and validation period are read from the Salesforce record (and, for the review, from the setup's Chatter note). The checklist values are the team's agreed answers.
- **Work on something else.** Scans, setups and reviews run in background tabs while you use other tabs and apps.
- **Several scans at once.** Start as many as you like, for the same client or different ones. Each result goes to its own record.
- **Always visible.** The extension's toolbar button shows every scan; the checklist panel says exactly what it filled; the setup and the review show each page's progress and post a summary to Chatter.
- **Safe by design.** Moonfill checks the result belongs to the MID you scanned. The checklist checks nothing else on the record changed before saving. The setup and the review check you're signed in to Awin and work on that one MID only, and the review deletes only that MID's test transactions. If a check fails, nothing is posted or saved.
- **A safety net.** **Force paste** and **Copy result** for scans; **Fill only** for the checklist and the setup; **Retry failed pages** for the setup; **Retry Salesforce + Chatter** for the review.
- **Your way.** One **Settings** page for all four tools: shared settings first (menu style, where the setup and the review open, reading client websites, date format), then one block per tool.

</details>

---

## How to set up

### 1. Check you have what you need

- **Microsoft Edge or Google Chrome.**
- To be **signed in to Salesforce and Microsoft 365** in that browser, and **to the Awin UI** (ui.awin.com) for the setup and the review.
- **For scans: access to the shared Moonpull results folder**, where the scan results are saved. Ask Rodier or Thomas on Teams. The Technical Checklist needs no extra access.

> [!IMPORTANT]
> **Already using an older copy?** That means Moonfill, Moonfill x SF_autofill, SalesforceAutofill, UI_AutoSetup_Prototype or Optimus Internal Review. Let any running scans finish, then remove it from the extensions page before loading Int++. Two copies on the same page get in each other's way. Your scan history and settings don't carry over.

### 2. Install it

Int++ isn't in the browser store, so you load it from a folder.

1. **[Download Int++](https://github.com/OC06330/Int-plus-plus/archive/refs/heads/main.zip)** and unzip it somewhere permanent, such as Documents. Don't delete the folder afterwards: the browser runs Int++ from it.
2. Open the extensions page and turn on **Developer mode**:

   | Browser | Address | Developer mode |
   |---|---|---|
   | **Microsoft Edge** | `edge://extensions` | bottom left |
   | **Google Chrome** | `chrome://extensions` | top right |

3. Click **Load unpacked** and choose the unzipped folder, the one that contains `manifest.json`.
4. Click the puzzle icon in the toolbar and pin **Int++**.
5. **Refresh your Salesforce tabs.**

### 3. Choose your settings

<img src="assets/menu.png" width="230" align="right" alt="The Int++ toolbar menu: the four tools, your scans, your last 3 setups and the Settings button">

Click the Int++ icon, then **Settings**.

- **Allow reading client websites** (recommended). The tools use it to recognise the client's eCommerce platform and find a Shopify store's address.
- **Menu style:** the panel, or a floating button you can drag anywhere.
- **Where the tools open:** in the middle of the page, in the sidebar or in a window.
- **Date format in Salesforce:** match the order your Salesforce uses.

### 4. Check it works

Open an Implementation record. You should see the 🌙, 🔎 and 🚀 buttons on the record and the **Checklist Autofill** panel at the bottom right. Click **Check page** in the panel: it only reads, and lists the fields it found.

### Updating

When a new version is published, the Int++ icon shows **NEW** and you get one notification.

1. Open the Int++ menu, click **Download**, and unzip it.
2. Replace the files in your Int++ folder with the new ones.
3. Open the menu again and click **Reload**. (The **reload** icon on the extensions page does the same.)
4. Refresh your Salesforce tabs.

<br clear="right">

---

## How to use it

### 🌙 Moonpull scan

Click **🌙 Submit Moonpull form** on the record and leave the form on screen for about 25 seconds. The result is posted to Chatter by itself, usually about five minutes later.

<details>
<summary><b>Full guide: scans</b></summary>
<br>

1. Open the program's record in Salesforce and click **🌙 Submit Moonpull form**.
2. A form tab opens, fills itself in, submits and closes. This takes about 25 seconds, then you are back on the record.
3. Moonfill waits for the scan to finish. You don't need to do anything.
4. When the result is ready, Moonfill opens the record in the background, posts the result to its **Chatter** feed, fills the scan fields (see [Fields filled by both](#fields-filled-by-both)) and shows a notification.

**To follow your scans:** click the extension's button in the toolbar (the ++ icon). It lists the four tools, your Moonpull scans (with **History**), your last 3 setups and a **Settings** button.

| What you see | What it means |
|---|---|
| Submitting form… | The form is being filled in and sent |
| In progress (3m 20s) | The scan is running |
| Posting to Salesforce… | The result is ready and is being posted |
| Result ready · waiting for the browser to be in front | The browser window was hidden. The result will be posted as soon as you bring the browser to the front |
| Complete · pasted in Salesforce | Done. The card disappears after one minute and stays in **History** |
| Failed: … | Something went wrong. See "If something goes wrong" below |

The **History** button lists your latest scans with program, MID and status.

</details>

### 📋 Technical Checklist

In the **Checklist Autofill** panel, click **Fill & save**. To look before saving, click **Fill only**.

<details>
<summary><b>Full guide: the checklist and its templates</b></summary>
<br>

Open an Implementation record. The **Checklist Autofill** panel at the bottom right shows a green dot when it can see the Technical Checklist. You don't have to scroll down to the checklist first: Salesforce only draws a section once it has been on screen, so **Fill** opens the **Details** tab, brings the checklist up itself (switching the form to edit mode if that's what it takes) and then fills it. If Moonfill is filling the scan fields on the same record at that moment, the fill waits for it to finish.

**Menu style.** In **Settings → Menu style** you can swap the panel for a **floating button**: a round blue button you can drag anywhere on the page (it stays where you put it, in every Salesforce tab). Hover it for its menu, or click it to keep the menu open. The menu has the same controls as the panel, plus **🌙 Scan**, **🔎 IR** and **🚀 Setup**, which start those processes just like Moonfill's buttons on the record. With the floating button, that row of buttons at the top of the record is hidden, since the menu has the same three. If Moonfill's row isn't on the record (it waits for parts of the record Salesforce may not have drawn yet), **🚀 Setup** and **🔎 IR** start the setup and the review by themselves; only **🌙 Scan** needs Moonfill's button.

| Button | What it does |
|---|---|
| **Check page** | Read-only. Lists which checklist fields it found and whether it found the record's creation date. **Copy report** copies field labels and page structure only, never field values. |
| **Fill only** | Fills the checklist but **doesn't save**. Check the values, then click Salesforce's **Save**, or **Cancel** to discard them. |
| **Fill & save** | Fills the checklist, checks that nothing else changed, clicks Save once and confirms the saved values. |
| **Settings** | Opens the settings page (see below). |

Each run fills **30 of the checklist's 45 fields**:

- **28 fixed answers**, for example Img tag implemented → Yes, Deduplication Parameter → `source`.
- **Pixel Sent**: the date on the **Created.** line of the record's **Implementation History** box. Filled only if empty.
- **Successful Tracking Test**: today's date. Filled only if empty.

The other 15 fields, such as Tech notes, are left untouched. If the Implementation History box or its Created. line can't be found, Pixel Sent is left as it is and the panel says why. Everything else is still filled and saved.

**Platform templates.** Thirteen eCommerce platforms have their own answers for six fields: Deduplication Solution, Other Deduplication Solution, Tag Management Solution, eCommerce platform, Voucher Tracking implemented and Product Level Tracking implemented. The panel's **Template** menu offers:

- **Auto-detect platform** (the default). When you click Fill, Moonfill reads the client's site from the record's **Landing Page URL**, works out the platform from signs in the page, and applies that platform's template. It first downloads the page invisibly. If that's blocked or inconclusive, it opens the site briefly in a background tab, then closes it.
- **A platform by name**, to skip detection: BigCommerce, Lightspeed, Magento, OpenCart, PrestaShop, Salesforce Commerce Cloud, Shopify, Shoplazza, Shopware 5, Shopware 6, Squarespace, Wix, WooCommerce.
- **Default (no template).**
- **Clear checklist.** Empties every field Fill fills, the dates included; dropdowns go back to --None--. Fields Fill leaves alone, such as notes and the scan's fields, stay as they are. **Fill only** clears without saving; **Fill & save** asks before it clears and saves.

Template values only fill **empty** fields, so an answer that's already there is kept. If there's no Landing Page URL, no platform is recognised, or the signs point to two platforms, the default fill is used and the panel says why. Detection needs permission to read websites, which you grant once in Settings (**Allow reading client websites**). Until then, the default fill is used.

**SingleView Setup.** The 🚀 setup sets the record's **SingleView Setup** checklist as it starts, by the record's Platform Offer. **Accelerate** and **Advanced**: SingleView Setup Type → **MasterTag Enabled**, SingleView Integration Status → **New**. **Access**: SingleView Setup Type → **SV not activated**, and Integration Status is left alone. **Run and save** saves it; **Fill only** leaves it unsaved. The result shows under the progress bar, and the end of the run (Implementation Status, Chatter) waits for it. The Technical Checklist fill leaves it alone. It doesn't matter whether that section has been scrolled to, or what the record's layout calls it: the fields are found by their names.

</details>

### 🚀 New Implementation

Click **🚀 New Implementation**, check the values in the box, then click **Run and save**. The pages are filled in background tabs, and a summary is posted to Chatter.

<details>
<summary><b>Full guide: the setup, page by page</b></summary>
<br>

Clicking **🚀 New Implementation** on a record sets up the programme in Awin. Its box opens in the middle of the page, or in the browser's sidebar (Chrome's side panel, as the Internal Review does) if you choose that in **Settings → Where the tools open**. In the sidebar, closing it doesn't stop a run: the small box on the record shows the progress, and clicking it brings the sidebar back. Everything comes from the record:

| Setup value | Taken from |
|---|---|
| Website URL, Landing Page | **Landing Page URL** (Shopify stores: their `https://…myshopify.com` address, with platform detection allowed) |
| Platform Offer | **Platform Offer** (Access, Accelerate or Advanced) |
| Transaction Type, Commission Type | **Commission type** = Percentage → Sale + Percentage. Anything else: the commission group is left for you |
| Publisher Commission | **Commission Amount** |
| Approval of Publishers Joining | always **Manual Approval** |
| Validation Period Days | **Auto validation period**. For Access, a value already on the page is kept; if it's empty or -1, it becomes the period + 7. Otherwise 0 days is set as -1. More than one number ("30-60 days") is left for you |

Before anything starts, the box checks you're signed in to Awin (looking at the page Awin sends back, not just its address), and checks again when you click **Run and save** if the box has been open for more than a minute. If you're not signed in, it says so, with **Open Awin** and **Check again**. It also checks the record has everything listed above. If something is missing, it lists it, with **Enter the details by hand**, which opens a form filled in with whatever the record has. Without a Landing Page URL or Platform Offer, that form is the only way to run it.

You're asked only whether to save: **Run and save**, **Fill only** or **Cancel**. A progress bar then shows the pages being done one at a time. The pages open in a tab group named after the record's **Signed Product** (or "<MID> setup" if it's empty), and so does **Just open the tabs**. The red **✕** stops the setup at once, even partway through a page: that page is marked ⚠ and says whether Save had already been clicked (a Save already clicked can't be undone), and the rest aren't started.

| Page | What the setup does |
|---|---|
| Tracking settings | Website URL, Landing Page, query string append, Awin Click ID (awc), Link Builder and relative URLs ticked, Add to Accepted Domains. Query string: Accelerate/Advanced `source=aw&utm_source=awin&sv1=affiliate&sv_campaign_id=!!!id!!!`. Access: `source=aw` if the client's site runs on one of the 13 supported e-commerce platforms, `utm_source=awin` if none is found, `source=aw` if the site can't be checked (detection not allowed in Settings, or the site doesn't load) |
| Invite user, Fee manager | skipped (they come pre-filled). **Run and save** doesn't open them; **Fill only** and **Just open the tabs** do |
| Commission groups | Add Default Commission Group, then Transaction Type, Commission Type, Publisher Commission in the bottom row (the default group) |
| Plugin store | Not for Access. Otherwise adds **R.O.EYE - Consent - SingleView** with its code line. The page shows no confirmation after saving, so no error counts as saved |
| Tracking tag settings | **Conversion Tag and Image Pixel integrated** (the page is reloaded first) |
| Account details | IP tracking, and stripping the referrer path when it has no valid domain. After saving, the saved settings are checked again in the background, without reloading the tab; if either box didn't stay ticked, it's ticked and saved again, up to 3 tries |
| Mobile tracking | **Tracking is implemented on mobile site** |
| Advertiser settings | Manual Approval, Validation Period Days |
| Pre-join publishers | Publishers 45628 and 111, retried up to 5 times if the page shows an error |

**LATAM programmes (Accelerate and Advanced only).** The setup box has a **LATAM programme** tickbox. It's ticked by itself when the record's **Country of the program** is in Latin America (everything from Mexico downwards: Mexico, Central America and South America; not the Caribbean) and the Platform Offer is **Accelerate** or **Advanced**. You can change it before starting. An **Access** programme is always set up as usual, wherever it is: the box shows no tickbox for it, only a line saying why. When it's ticked, the setup does three extra things:

| Page | LATAM only |
|---|---|
| Commission groups (page 3) | The **Advertiser cost** you type in the setup box goes in the box next to Publisher Commission. Left empty, the page is filled without it and the results say so |
| Account details (page 6) | **Enable Transaction Query Autovalidation** is unticked |
| Advertiser settings (page 9) | **Validation Period Days** is always **-1**. The record's Auto validation period isn't needed |

**Signed out during a run.** If a page lands on Awin's sign-in instead, it's marked ⚠ and the box offers **Sign in to Awin**, which brings that tab to the front so you can sign in there. If Awin has signed you out altogether, the setup stops rather than failing every page after it. Either way, **Retry failed pages** then redoes only the pages that didn't work (and those not started), in their own tabs, after checking you're signed in again.

Each tab is marked ✓ saved, ✎ filled, ⏭ skipped or ⚠ needs a look. **Details** under the progress bar lists each page's result, and **Copy results** copies it. A MID of 0 (advertiser not created in Awin yet) can't be run. **Just open the tabs** opens the pages without filling anything, as before.

**Implementation Status.** When a **Run and save** finishes with at least one page saved, and its summary is posted (see below), the setup does the last step of the procedure for you: on the status path at the top of the record it clicks **Consultation**, then **Mark as Current Implementation Status**. It only does this while the status is **Not Started**, so a record that's further along is never moved back. A cancelled run, a run stopped by an Awin sign-out, and **Fill only** leave the status alone. If the path isn't there, or Salesforce doesn't confirm the change, the box says so and you mark Consultation by hand. The result goes in the Chatter summary.

**Summary in Chatter.** After **Run and save**, if at least one page was saved, a short plain summary is posted to the record's **Chatter**. At the top: the **default commission group** and the **validation period** as they were set (or why not). Then one line of page counts, and only what needs attention: the pages that need a look (and why) and any not started, plus the SingleView Setup and Implementation Status results. It's posted straight away only if every page worked. If a page failed, needs a look or wasn't done, nothing is posted yet (and the status isn't moved): click **Retry failed pages**. Once a retry gets every page working, the summary is posted by itself. If pages still don't work after a retry, click **Post anyway?** to post it as it is. If the record tab isn't in front when the run ends, it's posted as soon as you come back to it. **Fill only** posts nothing. Posting opens the record's Chatter tab.

```
New Implementation setup for MID 123456 (Accelerate)

Default commission group: Sale, Percentage, 5%
Validation period: 30 days

Pages: 8 saved, 2 skipped.
SingleView Setup: MasterTag Enabled, New.
Implementation Status: Consultation (was Not Started).

Posted by Int++ v4.0.0.
```

While the setup runs, the **Awin logo** at the front of the progress bar is a little pixel fire, flickering in the logo's own shape and colours. It stands still when the run ends.

**One setup at a time per Salesforce tab.** To set up several programmes at once, open each record in its own tab. Clicking 🚀 on another record while a setup is running in that tab, or still has its summary to post, shows that setup and asks you to use a new tab.

In the toolbar menu, **Last 3 setups** shows your latest 🚀 setups: the pages' result, whether the summary reached Chatter, and the note itself, with **Copy note** and **Open record**. They're kept in your browser only.

</details>

### 🔎 Internal Review

Click **🔎 IR**, then **Run Internal Review**. It checks the programme, fixes what it may and posts a report that @mentions the integrator.

<details>
<summary><b>Full guide: the review</b></summary>
<br>

**🔎 IR** on an Implementation record opens the **Internal Review** panel (Optimus IR v0.2.24, built by Kaio Da Mota and built into Int++) in the browser's sidebar, docked on the right (or in a small floating window, if you choose that in **Settings → Where the tools open**):

1. The MID comes from the record, and the panel checks you're signed in to Awin (**Sign in to Awin** if not).
2. It reads the record's **marketing checklist** first, the same fields the setup reads: Platform Offer, Commission type and Commission Amount, and Auto validation period. The **setup's own Chatter note** ("New Implementation setup for MID …") is the backup for anything the checklist doesn't say. The note also tells the review which setup pages needed a look, and its validation value stands when it matches the record ("already set, kept" on Access). A post titled **Implementation Checklist** fills what neither says (the contract's publisher approval; otherwise approval is manual, as the setup sets it). The tracking fee is optional. Anything missing gets a small form, and any differences between the sources are shown in the panel. If you know the details aren't there, **Manually add information** opens every field at once, stops the automatic reading and uses only what you type. **Run Internal Review** is never greyed out: clicked early, it says what's missing, or starts by itself as soon as the record has been read.
3. **Run Internal Review** reads 11 Awin UI pages in a collapsed **IR <MID>** tab group (each tab closes as soon as it's done), all at once where it can, runs the checks and fixes what it may: dedup pair in the query string append, awc, accepted domains (Shopify's myshopify domain too), SingleView, mobile tracking, test publishers 111 and 45628, validation period and manual approval. Each fix is saved and read back.
4. It deletes the programme's test transactions, last, once everything else is done. If the report has anything for a person to check (a fix that didn't stick, a **To check**, a page not checked, or a test transaction that isn't in Tracking diagnosis), the review **keeps the test transactions** and waits. The panel lists what to check, with **Carry on and delete test transactions**, **Stop: keep them** and **Open Tracking diagnosis** (to look at the test transactions first). Either way it then updates the record and posts the report, which says whether they were deleted or kept. If everything passes, they're deleted straight away, as before.
5. It fills blank record fields (voucher tracking, custom parameters, eCommerce platform, dedup parameter and channel, Link Builder, MT plugins activated, Successful Tracking Test), and posts a short report to Chatter that @mentions the integrator. The Tech sign-off stays with them.

Shift-click 🔎 IR, or **Just open the IR tabs** in the panel, to only open the 11 IR pages as before. The panel opens in the browser's sidebar, or in a floating window if you choose that in **Settings → Where the tools open**. Its own settings (the review history) are in its own block on the Settings page; its date format and site check are the shared ones. Full detail: [`autofill/review/README.md`](autofill/review/README.md).

</details>

### ⚙️ Settings

One Settings page covers all four tools.

<details>
<summary><b>Full guide: settings</b></summary>
<br>

**Checklist fields.** For every checklist field you can choose:
- **Team default** (the agreed answer)
- **Leave untouched**
- **Fill with…**, a value of your own
- **Record creation date** or **Today's date**, for the two date fields only

These are in the **📋 Checklist Autofill** block of the Settings page, with **Save** and **Reset fields to team defaults** in the bar at the bottom. Your own choices win over templates.

**One Settings page for all four tools.** It opens from the panel's **Settings**, the review window's **Settings**, or the extensions page (the extension → **Details** → **Extension options**). It's split into clearly marked blocks:

| Block | Settings |
|---|---|
| **Shared** | **Menu style** (panel or floating button); **Where the tools open** (the 🚀 setup as a box in the middle or in the browser's sidebar; the 🔎 Internal Review in the browser's sidebar or a floating window); **Reading client websites** (one permission, used by the checklist's platform detection, the setup's Shopify address and Access query string, and the review's platform check); **Date format in Salesforce** (DD/MM/YYYY or MM/DD/YYYY, for the checklist's and the review's dates) |
| **🌙 Moonfill** | none of its own (scans and their history are in the toolbar icon) |
| **📋 Checklist Autofill** | what each of the 45 checklist fields is filled with |
| **🚀 AutoSetup** | none of its own (it uses Reading client websites and Where the tools open) |
| **🔎 Internal Review** | clear the review history (the Region → page path pairs are learned by themselves and no longer shown, since v0.2.24) |

Settings are yours alone. They follow your Edge or Chrome profile and take effect on your next click.

</details>

### Fields filled by both

After a scan, Moonfill fills five Technical Checklist fields from the result. The checklist's team defaults also set three of them:

| Field | Set by the scan | Checklist team default |
|---|---|---|
| Moonpull Status | from the scan | left untouched |
| Consent Signals | from the scan (Yes/No; No when the result has none) | left untouched |
| Transparency & Consent Framework Plugin | from the scan (Yes/No) | always **No** |
| AASAF | from the scan (Yes/No) | always **No** |
| Consent Management Platform | detected CMP, or Other | always **Other** |

So **Fill & save after a scan replaces the scan's values for the last three.** To keep the scan's values, set those three to **Leave untouched** in Settings.

---

## Golden rules

- **Start from the record**, and keep the browser open while a tool is working.
- **Save or cancel your own edits first.** No tool should share the page with unsaved changes.
- **One tool at a time per programme.** Different programmes are fine side by side.

<details>
<summary><b>All the rules, tool by tool</b></summary>
<br>

**Scans**
1. **Start from the record.** Always click **🌙 Submit Moonpull form** on the Salesforce record of the program you want to scan.
2. **Let the form finish.** Don't switch to another app during the first 25 seconds. The form needs to be on screen to fill itself in. When the tab closes, you are free.
3. **Keep the browser open.** You can minimize it, but don't close it until the card says Complete. If you close it by mistake, reopen it within 10 minutes of submitting and Moonfill carries on.
4. **Keep the browser visible when the result arrives, if you can.** If Edge or Chrome is hidden behind other windows, Salesforce can't draw its page, so the result waits. Leaving the browser visible on one of your screens avoids this. Otherwise it is posted as soon as you bring the browser to the front.
5. **Stay signed in.** If your Salesforce or Microsoft 365 session expires, Moonfill can't read the result or open the record. Sign in again and use Force paste if needed.
6. **Don't type in the Chatter box of that record** while its result is being posted.
7. **Don't scan the same MID twice by accident.** Each click is a new scan and gets its own post.
8. **Check the notification.** If you see "scan failed" or "result ready", click the extension's toolbar button.

**Technical Checklist**
1. **Save or cancel your own edits first.** The checklist won't start while the record is in edit mode, because Salesforce's Save would also save your unrelated changes.
2. **Don't fill the checklist while a scan result is being posted to the same record.** Wait until the card says Complete.
3. **New to it, or changed your settings?** Use **Check page** and **Fill only** first, on a record that's easy to put right.

**Setup and Internal Review**
1. **One programme, one tool at a time.** Let the setup finish before you start the review on the same programme. The extension won't let them overlap. It tells you which one is running.
2. **Different programmes are fine side by side.** Each keeps to its own tabs and its own record.

</details>

---

## If something goes wrong

<details>
<summary><b>🌙 Scans: messages and what to do</b></summary>
<br>

| Message | What to do |
|---|---|
| Result ready · waiting for the browser | Bring Edge or Chrome to the front. It posts by itself within a few seconds. Or click **Force paste**. |
| Failed: Chatter tab not found / "Share an update..." box did not appear | Click the extension's toolbar button, then **Force paste**. If it fails again, click **Copy result** and paste it into Chatter yourself. |
| Failed: no result after 10 minutes | The scan may have taken longer or failed. Check the Teams message. |
| Failed: result is for another MID | Nothing was posted. Check the Teams message and tell the project owner. |
| Can't read the result folder | Sign in to Microsoft 365 in this browser and check that you have access to the results folder. |
| The form opens but doesn't fill in | Don't click again. Tell the project owner. The form may have changed. |
| Nothing happens after clicking 🌙 | Reload the page and check that the extension is on in the extensions page. |

</details>

<details>
<summary><b>📋 Technical Checklist: messages and what to do</b></summary>
<br>

| Message | What to do |
|---|---|
| Checklist not found (grey dot) | Open the record's **Details** tab. If the checklist is collapsed, that's fine: it is expanded automatically. |
| The record is already in edit mode | Save or cancel your own edits, then click again. |
| "…" changed unexpectedly, so nothing was saved | Something else changed while filling, such as a dependent field, or a scan filling the record at the same time. Click **Cancel**, wait a moment and try again. |
| Option "…" is not available | That dropdown doesn't have the value. If you set it in Settings, correct it there. Otherwise tell the project owner. Nothing was saved; click **Cancel**. |
| No template: platform detection isn't allowed yet | Open **Settings** and click **Allow reading client websites**, or pick the platform in the **Template** menu. |
| No template: no platform signs found / signs of both… | The site's platform couldn't be told for sure. Pick it in the **Template** menu and click again, or keep the default fill. |
| Pixel Sent left as it is: no "Implementation History" box… | If the history box is on the **Related** tab, open that tab once, go back to Details and click again. |
| Saved, but … don't show the expected value | Check those fields on the record. Salesforce may have changed them on save. |

</details>

<details>
<summary><b>🚀 🔎 Setup and Internal Review: messages and what to do</b></summary>
<br>

| Message | What to do |
|---|---|
| Sign in to Awin | Click it, sign in to the Awin UI, then **Check again** or **Retry failed pages** |
| A setup page says ⚠ needs a look | Open that tab, check the page, then **Retry failed pages** or finish it by hand |
| Nothing happens when you click a button | Make sure only one copy of the extension is on, reload it, then refresh the Salesforce tab |

</details>

When you report a problem, please send a screenshot of the Moonfill card or the checklist panel, the program name and the time. For the checklist, the **Check page** report helps too. For the setup, **Copy results** gives the details.

---

## Good to know

- The result posted in Chatter is the same text as the Teams message, without your name and job title.
- The Teams message is still sent, so you always have a copy.
- Int++ only talks to the Awin UI, Microsoft Forms, SharePoint (the Moonpull results folder and, once set up, the usage list) and Salesforce, using your own logins. It stores the scan list on your computer only. Your checklist settings are kept in your browser profile, and follow it to your other devices if browser sync is on. The checklist works on the page in front of you. Apart from the usage count, its only network request is platform detection: when you click Fill with Auto-detect on, it reads the client's public site (the record's Landing Page URL) without your cookies, and only once you've allowed it in Settings.
- A few times a day the extension asks GitHub for the latest published version. It sends nothing about you, your records or your clients.
- Int++ counts each use (checklist fills, Moonpull scans, New Implementation and IR) by the record's Assigned TC, to measure adoption. No client information is recorded.
- Moonfill is for scans started from a Salesforce record. There is no manual MID box anymore.
- The checklist only changes the **Technical Checklist**. Other checklists and fields on the record are compared before and after, and never saved by it.

---

## Who built it

Int++ is the work of three people.

| Tool | Built by | Code here | Original repository |
|---|---|---|---|
| **🌙 Moonfill** | **Rodier Sangibala** | `manifest.json`, `background.js`, `content.js`, `salesforce.js`, `popup.*` | [OptimusRodier/moonfill](https://github.com/OptimusRodier/moonfill) |
| **📋 Checklist Autofill** | **Oscar Coleman** | `autofill/` | this repository |
| **🚀 AutoSetup** | **Oscar Coleman** | `autofill/setup/` | this repository |
| **🔎 Internal Review** (Optimus IR) | **Kaio Da Mota** | `autofill/review/` | `optimus-internal-review-checker` |

The combined extension, and the work that makes the four tools fit together (the floating button, the shared sign-in check and edit lock, the review reading the setup's note, the one settings page), are by Oscar Coleman.

## Support

Questions, bugs and ideas: contact the tool's author above, or the project owner, **Oscar Coleman**. For Moonfill itself: [GitHub Issues](https://github.com/OptimusRodier/moonfill).

## Licence

See [`LICENSE`](LICENSE) and [`NOTICE`](NOTICE).
- **For Awin staff only.** Neither the extension nor any part of it may be used or shared outside Awin.
- **Checklist Autofill, AutoSetup and the code that joins the four tools** (Oscar Coleman): Awin staff may use, copy and change it for their work for Awin, while they work for Awin (LICENSE, section 1).
- **Moonfill** (Rodier Sangibala) and the **Internal Review** (Kaio Da Mota): each author's own terms. Neither has published a licence yet, so ask the author before reusing their code outside this project.

## For developers

<details>
<summary><b>Code layout, tests and releases</b></summary>
<br>

| Path | What it is |
|---|---|
| `manifest.json`, `background.js`, `content.js`, `salesforce.js`, `popup.*`, `css/`, `assets/` | Moonpull scans, the toolbar popup and the record buttons |
| `autofill/` | The Technical Checklist: panel, fill/save engine, settings page. See [`autofill/README.md`](autofill/README.md) |
| `autofill/setup/` | The New Implementation setup (🚀) |
| `autofill/review/` | The Internal Review (🔎 IR, Optimus IR). See [`autofill/review/README.md`](autofill/review/README.md) |
| `autofill/dev/` | Checklist field specification, mock record pages and tests (`cd autofill/dev && npm ci && npm test`) |

Record page buttons: colours and spacing are in the `injectStyles` block of `salesforce.js`. The steps of each post attempt are logged in the service worker console ("Moonfill post steps").

**To announce a version (maintainers):** publish a GitHub release whose tag is the version, such as `v4.0.0`, matching `manifest.json`. Its description is shown as "What's new". Pushing to `main` alone, drafts and pre-releases announce nothing.

</details>
