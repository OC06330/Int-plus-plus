# Changelog

What changed in each version, newest first. Before 4.0.0, Int++ was called the UI AutoSetup prototype.

**Int++, the first general release (4.0.0, 29 December 2026)**
- **New name and icon.** The four tools work exactly as in 3.0.32. The setup's Chatter summary is now signed "Posted by Int++".
- **New home:** https://github.com/OC06330/Int-plus-plus. Update notices now come from here.
- **Coming from an older copy?** Remove it before loading Int++, so two copies don't run on the same page. Settings, scan history and the last 3 setups start fresh.

**Default commission row, unclear validation periods, Consent Signals (3.0.32, 29 December 2026)**
- **Commission groups (page 3) always fills the bottom row**, which is the default group. Before, on a programme with several groups and no new row, it could pick another one.
- **An Auto validation period with more than one number**, such as "30-60 days", is no longer read as 30. The setup box says what the record has and offers **Enter the details by hand**. If you run it anyway, page 9 is marked ⚠ for you to set. Access programmes that already have a period on the page keep it, and LATAM programmes still get -1.
- **Moonpull scan:** when the result has no consent signals, **Consent Signals** is set to **No** instead of being left as it was.

**Quicker setup, last 3 setups, update notices (3.0.31, 28 December 2026)**
- **Run and save is quicker.** It no longer opens Invite user and Fee manager, which it never fills (Fill only and Just open the tabs still do), and a page that has already loaded in the background isn't waited for again.
- **Last 3 setups** in the toolbar menu: the pages' result, whether the summary reached Chatter, and the note itself, with Copy note and Open record. Kept in your browser only.
- **One setup at a time per Salesforce tab.** Two setups started from the same tab could get mixed up, and one's summary posted on the other's record. Clicking 🚀 on another record now shows the setup still going in that tab and asks you to use a new tab. Setups in separate tabs run side by side as before. A setup box opened on one record won't start once the tab shows another.
- **Update notices.** When a new version is published, the toolbar icon shows NEW, you get one notification, and the menu has what's new, Download, and Reload once the files are replaced. It asks GitHub a few times a day and sends nothing about you or your clients.

**The Internal Review tags the right person (3.0.30, 28 December 2026)**
- The review's Chatter post now tags only the integrator, by their full name. Before, it could tag someone with the same first name or a similar name. If the integrator isn't in Chatter's mention list, their name is left as plain text and nobody is tagged.
- If Chatter ignores the typing, the review now writes its report straight into the box, as Moonfill does. Nobody can be tagged that way.
- In both cases the Chatter step in the panel says who to tag by hand.

**The setup's sidebar is the setup box (3.0.29, 22 December 2026)**
- The setup in the browser's sidebar now shows the box exactly as it is on the record: the same title, text, buttons and shadow. Only its width fits the sidebar; a sidebar wider than the box shows it at its usual width.
- 3.0.28's changes for the sidebar are gone: the buttons no longer stretch across the row, and the version and Settings line under the box was dropped.

**The setup's sidebar looks like the setup box (3.0.28, 22 December 2026)**
- The setup in the browser's sidebar now looks like the box in the middle of the record: the same card, with its **🚀 New Implementation setup** title, on a soft grey background. 3.0.27's blue header is gone.
- The sidebar is narrower than the box, so the buttons share each row's width and **Just open the tabs** has a line of its own, instead of buttons wrapping unevenly.
- The version and a **Settings** link are under the card, as in the Internal Review's panel. When nothing is open, the card shows the mascot and what to do.

**The setup's sidebar looks like the Internal Review's (3.0.27, 22 December 2026)**
- With **Settings → Where the tools open → 🚀 AutoSetup → Sidebar**, the setup in the browser's sidebar now has the Internal Review panel's look: a blue header with **🚀 New Implementation**, the version and a **Settings** link, a light grey background, and the setup as a white card. Before, it was a plain white page.
- When nothing is open, or the record tab was closed, the sidebar shows a small card with the UI AutoSetup mascot and what to do, instead of unstyled text.
- What the setup does, and how it runs, hasn't changed.

**The setup in the browser's sidebar (3.0.26, 15 December 2026)**
- **Settings → Where the tools open → 🚀 AutoSetup → Sidebar** now opens the setup in the browser's own sidebar (Chrome's side panel), the same way the Internal Review opens. Before, it was a box docked on the right of the record page.
- The setup still runs from the record tab. If you close the sidebar during a run, the run carries on: its progress shows in the small box on the record, and clicking that box brings the sidebar back. The Chatter summary and Implementation Status work as before.
- The sidebar shows one tool at a time: opening the Internal Review there replaces the setup (the setup's run carries on, in the small box), and the other way round.
- If the browser won't open its sidebar, the setup box docks on the right of the record instead.
- **LATAM countries:** everything from Mexico downwards (Mexico, Central America and South America), as the setup already had. The Caribbean isn't included.

**Choose where the setup and the review open; Internal Review v0.2.24 (3.0.25, 14 December 2026)**
- **Settings → Where the tools open** (in Shared, under Menu style). Each tool has its own choice, saved as soon as you pick it:
  - **🚀 AutoSetup:** **Box in the middle** (as before, with the page greyed out) or **Sidebar**, docked on the right of the record at full height, so the record stays usable next to it.
  - **🔎 Internal Review:** **Sidebar** (the browser's side panel, the default since v0.2.24) or **Floating window**, a small window of its own that you can move anywhere.
- **Internal Review v0.2.24, by Kaio Da Mota** (merged 11 December 2026): the panel docks in the browser's sidebar; nothing is read until you click 🔎 IR or **Start IR**; **Stop review** (click twice) closes the review's tabs and updates nothing in Salesforce; when Awin asks you to sign in, the review waits up to 5 minutes, tells you, and carries on from the same page; **Manually add information** (was "Enter the details by hand") uses only what you type; the Chatter post lists every check; the region paths are no longer shown in Settings. Full detail: [`autofill/review/README.md`](autofill/review/README.md).

**Setup: page 3's dropdown cells; Internal Review: Open Tracking diagnosis (3.0.24, 9 December 2026)**
- **Commission groups (page 3) no longer fails when a cell needs changing**, for example Commission Type on **Fixed** or Transaction Type on **Lead**. On Awin's table those two cells open only on a double-click, and then show a dropdown, not a box. The setup now double-clicks them, opens the dropdown's list if it isn't showing, and picks **Sale** and **Percentage** from it. It then checks the cell shows them. If the wanted option isn't in the list, the page says which options it has.
- **Internal Review:** when the review waits before deleting the test transactions, its check button is now **Open Tracking diagnosis**, where the test transactions show up. Before, it opened the Test transactions screen, where they are deleted.

**Setup: LATAM steps for Accelerate and Advanced only (3.0.23, 8 December 2026)**
- The LATAM steps are now only for **Accelerate** and **Advanced** programmes:
  - the Advertiser cost on page 3;
  - unticking Enable Transaction Query Autovalidation on page 6;
  - -1 on page 9.
- An **Access** programme in a LATAM country is set up as usual, with its Auto validation period + 7 on page 9. The setup box shows no LATAM tickbox for it, only a line saying why.
- The Internal Review follows the same rule. For an Access programme in a LATAM country it expects the usual + 7, not -1.

**Setup: the Chatter summary waits until every page has worked (3.0.22, 8 December 2026)**
- After **Run and save**, the summary is posted to Chatter straight away only if every page worked.
- If any page failed, needs a look or wasn't done (a cancelled or signed-out run too), nothing is posted yet. Implementation Status isn't moved either. The box says to click **Retry failed pages**.
- If the retry gets every page working, the summary is posted by itself.
- If pages still don't work after a retry, a **Post anyway?** button appears. It posts the summary as it is, listing what still needs a look. You can also retry again first.

**The setup and the Internal Review no longer get in each other's way (3.0.21, 7 December 2026)**
- **One tool per programme at a time.** The setup won't start on a programme while the Internal Review is working on it, or is waiting for you in its panel. The review won't start, or carry on, while the setup is running on it. Each one says why and what to do. Different programmes can still run side by side.
- **Each setup page checks it's on the right programme.** Before filling, and again just before Save, the page makes sure its address is for the setup's MID. If it isn't, nothing is saved, and the page is marked ⚠.
- **Two setups at once keep their own tabs.** Each programme's tab group, Retry failed pages and Sign in use that programme's own tabs only.
- **Chatter posts take turns.** The setup's summary, the review's report and the Moonpull result wait for each other, so two posts are never typed into the Chatter box at once. They also wait while another tool is editing the record.
- **The setup's last steps happen on its own record.** If you've moved the tab to another record, the Implementation Status change and the Chatter summary wait until you go back to the setup's record.
- **The Internal Review knows the LATAM rule.** It reads the record's Country of the program. For a LATAM programme it expects Validation Period Days to be -1, even without the setup's Chatter summary. Before, it would have changed -1 back to the record's period. The setup and the review now use the same LATAM country list (`autofill/config.js`).
- **Usage records show the real version.** They said 0.8.0 whatever the version was. The checklist panel's version is fixed too.
- **One shared lock for the record** (`autofill/lock.js`) instead of five copies, with the same rule for every tool. Before, two Moonfill scans finishing on the same record could let a third tool edit at the same time.
- **Less reading of stored data.** Checks for scans and reviews read only what they need (`autofill/stored.js`), not everything that's stored.

**Setup: LATAM programmes (3.0.20, 7 December 2026)**
- The setup box now has a **LATAM programme** tickbox. It's ticked by itself when the record's **Country of the program** is in Latin America: Mexico, Central or South America (mainland only for now). You can tick or untick it before starting.
- When it's ticked, a box for the **Advertiser cost** appears. It goes into page 3, Commission groups, next to Publisher Commission. If you leave it empty, page 3 is filled without it and the results say so.
- **Account details** (page 6): **Enable Transaction Query Autovalidation** is unticked. The background check after saving makes sure it stayed unticked.
- **Advertiser settings** (page 9): **Validation Period Days** is always **-1**, for every offer, Access included. The record's Auto validation period isn't needed.
- The Chatter summary shows the Advertiser cost, the -1 and the autovalidation box.

**Setup: ✕ stops at once, page 6 checked in the background (3.0.19, 3 December 2026)**
- The red **✕** now stops the setup straight away, even partway through a page, instead of finishing that page first. Nothing more is typed, clicked or opened, and a Save that was about to be clicked isn't.
- The page it stopped on is marked ⚠ and says whether Save had already been clicked. The rest are listed as not started. **Retry failed pages** picks up from there.
- **Account details** (page 6) is now double-checked in the background: the saved settings are read without reloading the tab, so you're no longer pulled back to it. The page is only opened again, behind the scenes, if a box didn't save.

**Setup: page 6 tries again, SingleView for Access, tab group by Signed Product (3.0.18, 1 December 2026)**
- **Account details** (page 6) is checked again on a fresh load after saving. If **Strip path information** (or IP tracking) didn't stay ticked, it's ticked and saved again, up to 3 tries.
- **Access** programmes now get **SingleView Setup Type → SV not activated** on the record (Accelerate and Advanced unchanged). Implementation Status and the Chatter summary wait for it, and the summary includes it.
- The setup's **tab group is named after the record's Signed Product**, for the run and for Just open the tabs. Without one, it's "<MID> setup" as before.

**Setup ticks Awin Click ID (awc) (3.0.17, 26 November 2026)**
- Page 1, Tracking settings, now ticks **Awin Click ID (awc)** ("Automatically append awc to all links") along with Link Builder and relative URLs. A box that's already ticked is left alone, and the save is checked as before. Before this, only the Internal Review switched awc on afterwards.

**The toolbar popup in the extension's own colours (3.0.16, 25 November 2026)**
- The popup now matches the toolbar icon: dark, with the Awin flame's amber, orange and red, and the mascot in the header. It's no longer Salesforce blue on white, so it can't be mistaken for the old Moonfill menu. It stays dark in light mode too. The contents and buttons are unchanged.

**The review keeps the test transactions when something needs a look (3.0.15, 25 November 2026)**
- The Internal Review now deletes the test transactions last. If its report has anything for a person to check (a fix that didn't stick, a **To check**, a page not checked, or a test transaction that isn't in Tracking diagnosis), the review **keeps the test transactions** and waits. The panel lists what to check, with **Carry on and delete test transactions** and **Stop: keep them**. Either way it then updates the record and posts the report, which says whether they were deleted or kept. If everything passes, they're deleted straight away, as before.

**New toolbar popup, FAQ, Awin staff only (3.0.14, 25 November 2026)**
- Clicking the extension's toolbar button now shows **UI AutoSetup**, not the old Moonfill menu: the four tools and the button that starts each on the record, your Moonpull scans as before (Force paste, Copy result, History), a **Settings** button and the credits. It follows the Settings page's look, light or dark.
- **[FAQ](FAQ.md)** for TCs and team leads.
- **Licence: for Awin staff only.** Oscar Coleman's code may be used, copied and changed by Awin staff for their work for Awin, and isn't to be shared outside Awin (LICENSE, section 1). Moonfill and the Internal Review stay under their authors' own terms.

**This repository (3.0.13, 24 November 2026)**
- AutoSetup_Prototype_V2 starts here, with 3.0.13 as its first version.

**Run and save sets Implementation Status to Consultation (3.0.12, 24 November 2026)**
- When **Run and save** finishes, the setup marks **Consultation** as the record's current Implementation Status, as the procedure says, only if it's still **Not Started**. The Chatter summary says what happened.
- **Moonfill waits up to 10 minutes** for a scan result (was 6.5) before it marks the scan as failed.

**Internal Review reads the marketing checklist (3.0.10, 24 November 2026)**
- **Enter the details by hand** in the review panel opens every field at once and stops the Chatter search. **Run Internal Review** is no longer greyed out: it says what's missing, or starts as soon as the record is read. (3.0.11)
- **🔎 IR takes its inputs from the record's marketing checklist first**, as the setup does (Platform Offer, Commission type and Amount, Auto validation period). The setup's Chatter note is now the backup, then the "Implementation Checklist" post, then the form. Where they differ, the record's value is used and the panel says so.

**Internal Review (added 19 November 2026, prototype)**
- **🔎 IR runs the Internal Review** (Optimus IR v0.2.23) from the record, in a small panel window: MID from the record, Awin sign-in checked for you, fixes made and read back, test transactions deleted, record updated, report posted to Chatter. Shift-click for just the tabs.
- The review's Salesforce update shares the record's edit lock with Moonfill and the checklist.
- **The review checks against the setup's Chatter note** (the source of truth), keeps the setup's query string and the myshopify website of Shopify stores, and reads pre-join publishers, mobile tracking, Link Builder and approval the way the setup does.
- **0 days of validation in the contract is set as −1** (not Access), by the setup and the review.
- **The floating button's 🚀 Setup and 🔎 IR always start:** with Moonfill's row hidden (or not drawn yet), they no longer say "isn't on this record yet".
- **LICENSE** and **NOTICE** added.
- **One Settings page for all four tools:** Shared settings, then a block for each tool (the review's own settings page is gone).

**Technical Checklist (added November 2026)**
- One-click fill and save of the Technical Checklist (30 fields), with **Check page** and **Fill only**.
- Pixel Sent from the record's creation date, and Successful Tracking Test from today's date.
- Personal **Settings** for every checklist field.
- **Platform templates** for 13 eCommerce platforms, picked by hand or detected from the client's site.
- Usage counting by Assigned TC, to measure adoption. No client information is recorded.
- **New Implementation setup:** a form on 🚀, then the setup pages are filled and saved one by one.
- **Clear checklist** preset in the Template menu.
- **The checklist needn't have been seen first:** Fill opens the Details tab and brings up the checklist (or SingleView Setup) itself, even if it was never scrolled to (as in Moonfill's own Techfill).
- **Floating button** menu style (Settings), draggable, with 🌙 Scan, 🔎 IR and 🚀 Setup in its menu.
- **Setup sign-in:** a sign-in page shown in a setup tab gets **Sign in to Awin**; a sign-out stops the run; **Retry failed pages** redoes only what didn't work.
- **Simpler Chatter summary**, with the commission group and validation period first.
- Moonfill's scan-field fill and the checklist fill never write to the record at the same time (a shared lock, from Moonfill upstream).

**v2.1**
- **Fills Salesforce fields from the result**, silently, right after the result is pasted: Moonpull Status, Consent Signals, Transparency & Consent Framework Plugin, AASAF and Consent Management Platform are set (existing values replaced) and saved. No setting; the notification only mentions fields that need a look.
- **Record page buttons:** Submit Moonpull form (left), IR (middle), New Implementation (right). One **IR button** on the Case page.
- **Temporary window** is tried after any retryable failure.
