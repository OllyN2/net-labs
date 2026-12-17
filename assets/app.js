/* The Case of the Stolen Nice List: lab site logic.
   Answers are checked in the browser against salted SHA-256 hashes, so the
   correct answers never appear in this repository. Progress is saved in this
   browser only (localStorage). */
(function () {
  "use strict";
  var CFG = window.SITE_CONFIG || {};
  var LABS = window.LABS || [];
  var KEY = "np-forensics-v1";

  // ---------- storage ----------
  function load() {
    try { return JSON.parse(localStorage.getItem(KEY)) || { name: "", labs: {} }; }
    catch (e) { return { name: "", labs: {} }; }
  }
  var state = load();
  function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* private mode */ } }
  function rec(labId, qId) {
    state.labs[labId] = state.labs[labId] || {};
    state.labs[labId][qId] = state.labs[labId][qId] || { ok: false, tries: 0 };
    return state.labs[labId][qId];
  }
  function solvedCount(lab) {
    var r = state.labs[lab.id] || {};
    return lab.questions.filter(function (q) { return r[q.id] && r[q.id].ok; }).length;
  }

  // ---------- SHA-256 (pure JS so it also works from file://) ----------
  var K = [0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2];
  function rotr(x, n) { return (x >>> n) | (x << (32 - n)); }
  function sha256(str) {
    var bytes = new TextEncoder().encode(str);
    var l = bytes.length, padLen = ((l + 9 + 63) >> 6) << 6;
    var buf = new Uint8Array(padLen); buf.set(bytes); buf[l] = 0x80;
    var dv = new DataView(buf.buffer);
    dv.setUint32(padLen - 4, (l * 8) >>> 0); dv.setUint32(padLen - 8, Math.floor(l / 0x20000000));
    var H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
    var W = new Uint32Array(64);
    for (var i = 0; i < padLen; i += 64) {
      for (var t = 0; t < 16; t++) W[t] = dv.getUint32(i + t * 4);
      for (t = 16; t < 64; t++) {
        var s0 = rotr(W[t-15], 7) ^ rotr(W[t-15], 18) ^ (W[t-15] >>> 3);
        var s1 = rotr(W[t-2], 17) ^ rotr(W[t-2], 19) ^ (W[t-2] >>> 10);
        W[t] = (W[t-16] + s0 + W[t-7] + s1) | 0;
      }
      var a = H[0], b = H[1], c = H[2], d = H[3], e = H[4], f = H[5], g = H[6], h = H[7];
      for (t = 0; t < 64; t++) {
        var S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
        var ch = (e & f) ^ (~e & g);
        var t1 = (h + S1 + ch + K[t] + W[t]) | 0;
        var S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
        var maj = (a & b) ^ (a & c) ^ (b & c);
        var t2 = (S0 + maj) | 0;
        h = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
      }
      H = [(H[0]+a)|0, (H[1]+b)|0, (H[2]+c)|0, (H[3]+d)|0, (H[4]+e)|0, (H[5]+f)|0, (H[6]+g)|0, (H[7]+h)|0];
    }
    return H.map(function (x) { return (x >>> 0).toString(16).padStart(8, "0"); }).join("");
  }

  // ---------- answer normalisation (mirrors build_site.py) ----------
  function norm(s, type) {
    s = String(s).trim().toLowerCase().replace(/^["'`]+|["'`]+$/g, "").replace(/\s+/g, " ");
    if (type === "number") {
      var m = s.replace(/,/g, "").match(/-?\d+(\.\d+)?/);
      return m ? String(parseFloat(m[0])) : s;
    }
    if (type === "set") {
      var toks = s.split(/[\s,;\/&+]+|\band\b/).filter(Boolean);
      return Array.from(new Set(toks)).sort().join(",");
    }
    return s.replace(/\.+$/, "");
  }
  function isCorrect(lab, q, answer) {
    return q.hashes.indexOf(sha256(lab.id + ":" + q.id + ":" + norm(answer, q.type || "text"))) !== -1;
  }

  // ---------- helpers ----------
  function el(tag, attrs, kids) {
    var n = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (k) {
      if (k === "text") n.textContent = attrs[k];
      else if (k === "html") n.innerHTML = attrs[k];
      else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]);
      else n.setAttribute(k, attrs[k]);
    });
    (kids || []).forEach(function (c) { if (c) n.appendChild(typeof c === "string" ? document.createTextNode(c) : c); });
    return n;
  }
  function toast(msg) {
    var t = document.querySelector(".toast") || document.body.appendChild(el("div", { class: "toast", role: "status" }));
    t.textContent = msg; t.classList.add("show");
    clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("show"); }, 1800);
  }
  function copy(text, label) {
    var done = function () { toast((label || "Copied") + " to clipboard"); };
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
    function fallback() {
      var ta = el("textarea", {}); ta.value = text; document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(); } catch (e) { toast("Copy failed: select the text manually"); }
      ta.remove();
    }
  }
  function kb(n) { return n < 1024 ? n + " bytes" : (n / 1024).toFixed(n < 10240 ? 1 : 0) + " KB"; }
  function bar(done, total) {
    var p = el("div", { class: "progress", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(total), "aria-valuenow": String(done) });
    var i = el("i"); i.style.width = (total ? (100 * done / total) : 0) + "%"; if (!done) i.style.display = "none"; p.appendChild(i);
    return p;
  }
  function totals() {
    var s = 0, t = 0;
    LABS.forEach(function (l) { s += solvedCount(l); t += l.questions.length; });
    return { s: s, t: t };
  }

  // ---------- index page ----------
  function renderIndex() {
    var grid = document.getElementById("exhibits-grid");
    LABS.forEach(function (lab) {
      var n = solvedCount(lab), total = lab.questions.length;
      var a = el("a", { class: "tag" + (lab.id === "case" ? " case" : ""), href: "lab.html?id=" + lab.id }, [
        el("div", { class: "ex", text: lab.exhibit + " / " + lab.minutes + " min" }),
        el("h3", { text: lab.title }),
        el("p", { text: lab.story.split(". ").slice(0, 2).join(". ").replace(/\.?$/, ".") }),
        el("div", { class: "meta" }, lab.protocols.map(function (p) { return el("span", { class: "chip", text: p }); })),
        bar(n, total),
        el("div", { class: "progress-label" }, [el("span", { text: n + " of " + total + " solved" }),
          el("span", { text: n === total ? "Closed" : (n ? "In progress" : "Not started") })])
      ]);
      grid.appendChild(a);
    });
    renderNotes();
  }

  function summaryText() {
    var t = totals(), lines = [];
    lines.push((CFG.courseName || "Network Forensics 101") + ": The Case of the Stolen Nice List");
    lines.push("Investigator: " + (state.name || "(no name entered)"));
    lines.push("Generated: " + new Date().toISOString());
    lines.push("Total solved: " + t.s + " of " + t.t);
    lines.push("");
    LABS.forEach(function (lab) {
      var r = state.labs[lab.id] || {};
      lines.push(lab.exhibit + " - " + lab.title + ": " + solvedCount(lab) + "/" + lab.questions.length);
      lab.questions.forEach(function (q, i) {
        var x = r[q.id];
        lines.push("  Q" + (i + 1) + " " + (x && x.ok ? "SOLVED " : "open   ") + "(attempts: " + (x ? x.tries : 0) + ")" +
          (x && x.ok ? "  answer: " + x.answer : ""));
      });
    });
    return lines.join("\n");
  }

  function renderNotes() {
    var box = document.getElementById("notes");
    if (!box) return;
    var name = box.querySelector("#inv-name");
    name.value = state.name || "";
    name.addEventListener("input", function () { state.name = name.value.trim(); save(); });
    var tb = box.querySelector("#scores");
    var t = totals();
    LABS.forEach(function (lab) {
      tb.appendChild(el("tr", {}, [el("td", { text: lab.exhibit + ": " + lab.title }), el("td", { text: solvedCount(lab) + " / " + lab.questions.length })]));
    });
    tb.appendChild(el("tr", {}, [el("td", { html: "<strong>Total</strong>" }), el("td", { html: "<strong>" + t.s + " / " + t.t + "</strong>" })]));
    box.querySelector("#dl").addEventListener("click", function () {
      var blob = new Blob([summaryText()], { type: "text/plain" });
      var a = el("a", { href: URL.createObjectURL(blob), download: "case-notes-" + (state.name || "investigator").replace(/[^a-z0-9]+/gi, "-").toLowerCase() + ".txt" });
      document.body.appendChild(a); a.click(); a.remove();
    });
    box.querySelector("#cp").addEventListener("click", function () { copy(summaryText(), "Results"); });
    var sub = box.querySelector("#submit");
    if (CFG.submitUrl) {
      sub.hidden = false;
      sub.addEventListener("click", function () {
        if (!state.name) { toast("Type your name first"); name.focus(); return; }
        sub.disabled = true; sub.textContent = "Sending…";
        fetch(CFG.submitUrl, { method: "POST", headers: { "Content-Type": "application/json", "Accept": "application/json" },
          body: JSON.stringify({ name: state.name, solved: t.s, total: t.t, results: summaryText() }) })
          .then(function (r) { if (!r.ok) throw new Error(r.status); sub.textContent = "Sent to instructor"; toast("Results sent"); })
          .catch(function () { sub.disabled = false; sub.textContent = "Send to instructor"; toast("Couldn't send. Download your results instead."); });
      });
    }
    box.querySelector("#reset").addEventListener("click", function () {
      if (confirm("Erase all saved answers in this browser? This can't be undone.")) {
        state = { name: state.name, labs: {} }; save(); location.reload();
      }
    });
  }

  // ---------- lab page ----------
  function renderLab() {
    var id = new URLSearchParams(location.search).get("id");
    var lab = LABS.filter(function (l) { return l.id === id; })[0];
    if (!lab) { location.replace("index.html#exhibits"); return; }
    document.title = lab.exhibit + ": " + lab.title + " | Stolen Nice List";
    document.getElementById("kicker").textContent = lab.exhibit + " / " + lab.kind + " / about " + lab.minutes + " minutes";
    document.getElementById("title").textContent = lab.title;
    // nav prev/next
    var idx = LABS.indexOf(lab);
    var nx = document.getElementById("next");
    if (LABS[idx + 1]) { nx.href = "lab.html?id=" + LABS[idx + 1].id; nx.textContent = "Next: " + LABS[idx + 1].title; }
    else nx.remove();

    // evidence column
    var ev = document.getElementById("evidence");
    if (lab.pcap) {
      ev.appendChild(el("div", { class: "box" }, [
        el("h2", { text: "Evidence file" }),
        el("a", { class: "btn red", href: "pcaps/" + lab.pcap, download: lab.pcap, text: "Download " + lab.pcap }),
        el("p", { class: "small muted", style: "margin:10px 0 0", text: kb(lab.bytes) + ". Open it in Wireshark." }),
        el("p", { class: "small", style: "margin:12px 0 0", html: "<strong>SHA-256</strong>" }),
        el("div", { class: "hash", text: lab.sha256 }),
        el("button", { class: "btn ghost", type: "button", text: "Copy hash", onclick: function () { copy(lab.sha256, "Hash"); } })
      ]));
    }
    ev.appendChild(el("div", { class: "box" }, [
      el("h2", { text: "Protocols in play" }),
      el("div", { class: "meta", style: "display:flex;flex-wrap:wrap;gap:6px" }, lab.protocols.map(function (p) { return el("span", { class: "chip", text: p }); }))
    ]));
    if (lab.filters && lab.filters.length) {
      ev.appendChild(el("div", { class: "box" }, [
        el("h2", { text: "Starter filters" }),
        el("p", { class: "small muted", text: "Click one to copy it, then paste it into Wireshark's display filter bar." }),
        el("ul", { class: "filters" }, lab.filters.map(function (f) {
          return el("li", {}, [el("button", { type: "button", text: f, onclick: function () { copy(f, "Filter"); } })]);
        }))
      ]));
    }
    if (lab.tips && lab.tips.length) {
      ev.appendChild(el("div", { class: "box" }, [el("h2", { text: "Tips" }),
        el("ul", { class: "tips" }, lab.tips.map(function (t) { return el("li", { text: t }); }))]));
    }

    // main column
    var main = document.getElementById("main");
    main.appendChild(el("div", { class: "memo" }, [el("b", { text: "Briefing" }), lab.story]));
    var label = el("div", { class: "small", "aria-live": "polite" });
    var barWrap = el("div", { class: "scorebar" });
    function refreshBar() {
      var n = solvedCount(lab);
      barWrap.innerHTML = ""; barWrap.appendChild(bar(n, lab.questions.length));
      label.textContent = n + " of " + lab.questions.length + " solved";
      barWrap.appendChild(label);
    }
    main.appendChild(barWrap); refreshBar();
    var ol = el("ol", { class: "qlist" });
    lab.questions.forEach(function (q) {
      var r = rec(lab.id, q.id);
      var li = el("li", { class: "q" + (r.ok ? " solved" : ""), id: q.id });
      var inputId = lab.id + "-" + q.id;
      var input = el("input", { type: "text", id: inputId, autocomplete: "off", spellcheck: "false", placeholder: "Your answer" });
      var fb = el("div", { class: "fb", "aria-live": "polite" });
      var btn = el("button", { class: "btn", type: "submit", text: "Check" });
      var form = el("form", {}, [input, btn]);
      var learn = q.learn ? el("div", { class: "learn", text: q.learn }) : null;
      function markSolved() {
        li.classList.add("solved"); input.value = r.answer || ""; input.disabled = true; btn.disabled = true; btn.textContent = "Solved";
        fb.className = "fb ok"; fb.textContent = "Correct.";
        if (learn && !learn.isConnected) li.appendChild(learn);
      }
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var v = input.value.trim();
        if (!v) { fb.className = "fb bad"; fb.textContent = "Type an answer first."; input.focus(); return; }
        r.tries += 1;
        if (isCorrect(lab, q, v)) {
          r.ok = true; r.answer = v; r.at = new Date().toISOString(); save(); markSolved(); refreshBar();
        } else {
          save();
          fb.className = "fb bad";
          fb.textContent = r.tries >= 2 ? "Not quite. Open the hint below, or check spelling and format." : "Not quite. Check the evidence and try again.";
          if (r.tries >= 2 && det) det.open = true;
        }
      });
      var det = q.hint ? el("details", {}, [el("summary", { text: "Show hint" }), el("p", { text: q.hint })]) : null;
      li.appendChild(el("label", { class: "prompt", for: inputId, text: q.q }));
      li.appendChild(form);
      li.appendChild(fb);
      if (det) li.appendChild(det);
      if (r.ok) markSolved();
      ol.appendChild(li);
    });
    main.appendChild(ol);
  }

  // exported for tests
  window.__np = { sha256: sha256, norm: norm };

  document.addEventListener("DOMContentLoaded", function () {
    var page = document.body.getAttribute("data-page");
    if (page === "index") renderIndex();
    if (page === "lab") renderLab();
  });
})();
