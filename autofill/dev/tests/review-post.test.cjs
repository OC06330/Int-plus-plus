// The Internal Review's Chatter post (../../review/content/salesforce.js): who it tags, and what it does when
// Chatter ignores the typing.
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("fs");
const path = require("path");
const { JSDOM } = require("jsdom");

const review = path.join(__dirname, "..", "..", "review");
const REC = "a0CTr0000E880fGMQQ";
const NOTE = "Internal Review done.";

// A record page whose Chatter box takes typing and lists `people` (HTML, one per option) after "@"
async function post(people, { typing = true } = {}) {
  const dom = new JSDOM(`<html><body><div class="oneContent active">
    <div class="forceChatterMessageBodyInputRichTextEditor"><div class="ql-editor" contenteditable="true"></div></div>
    <button class="cuf-publisherShareButton qe-textPostDesktop">Share</button></div><ul></ul></body></html>`,
  { runScripts: "outside-only", pretendToBeVisual: true, url: `https://awin.lightning.force.com/lightning/r/TSE__c/${REC}/view` });
  const w = dom.window, d = w.document, box = d.querySelector(".ql-editor"), list = d.querySelector("ul");
  w.eval("HTMLElement.prototype.getClientRects = function(){return [1]};");
  d.execCommand = (cmd, _ui, value) => {
    if (!typing) return false;
    if (cmd === "insertParagraph") box.append("\n");
    if (cmd === "delete") { box.normalize(); box.lastChild.data = box.lastChild.data.slice(0, -1); list.innerHTML = ""; }
    if (cmd === "insertText") {
      box.append(value);
      const query = value.startsWith("@") ? value.slice(1).toLowerCase() : null;
      list.innerHTML = "";
      for (const html of query ? people : []) {
        const li = d.createElement("li");
        li.setAttribute("role", "option");
        li.innerHTML = html;
        if (!li.textContent.toLowerCase().includes(query)) continue;
        li.addEventListener("click", () => {
          box.normalize();
          box.lastChild.data = box.lastChild.data.slice(0, -value.length);
          box.insertAdjacentHTML("beforeend", `<span class="ql-mention">[${li.textContent}]</span>`);
          list.innerHTML = "";
        });
        list.append(li);
      }
    }
    return true;
  };
  let posted = null;
  d.querySelector("button").addEventListener("click", () => {
    posted = Array.from(box.querySelectorAll("p")).map((p) => p.textContent).join("\n") || box.textContent;
    box.innerHTML = "";
  });
  const listeners = [];
  w.chrome = { runtime: { onMessage: { addListener: (f) => listeners.push(f) } }, storage: { local: { get: async () => ({}) } } };
  w.eval(fs.readFileSync(path.join(review, "..", "lock.js"), "utf8"));
  for (const f of ["lib/log.js", "lib/fields.js", "lib/checks.js", "content/salesforce.js"]) w.eval(fs.readFileSync(path.join(review, f), "utf8"));
  w.console.info = w.console.warn = w.console.error = () => {};
  const res = await new Promise((r) => listeners.forEach((f) => f({
    action: "oirPostChatter", recordId: REC, text: "Report <1>\nLine 2", mention: { name: "Dan Smith", note: NOTE }
  }, {}, r)));
  w.close();
  return { res, posted };
}

test("IR post: tags the integrator, not someone listed before them with a similar name", async () => {
  const { res, posted } = await post(["<span>Dan Smithson</span>", "<span>Dan Smith</span><span>Consultant</span>"]);
  assert.equal(res.ok, true, JSON.stringify(res));
  assert.equal(res.mentioned, true);
  assert.equal(posted, `Report <1>\nLine 2\n[Dan SmithConsultant] ${NOTE}`);
});

test("IR post: integrator not in the list: nobody is tagged, their full name is left as text", async () => {
  const { res, posted } = await post(["<span>Dan Jones</span>", "<span>Dan Smithson</span>"]);
  assert.equal(res.ok, true, JSON.stringify(res));
  assert.equal(res.mentioned, false);
  assert.equal(posted, `Report <1>\nLine 2\nDan Smith ${NOTE}`);
});

test("IR post: Chatter ignores the typing: the report is written straight into the box", async () => {
  const { res, posted } = await post([], { typing: false });
  assert.equal(res.ok, true, JSON.stringify(res));
  assert.equal(res.mentioned, false);
  assert.equal(posted, `Report <1>\nLine 2\nDan Smith ${NOTE}`);
});
