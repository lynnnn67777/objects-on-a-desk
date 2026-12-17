/* ============================================================
   Objects on a Desk — interaction
   Page 1: hover prompts, click an object to replace it with a
   solid colour square and open a closable note at the top of
   the page. When all five objects are gone, the page moves on
   to the artists on page 2. Page 2: three artist cards and the
   artist / research statement dialog.
   ============================================================ */

(function () {
  "use strict";

  var DATA = window.PROJECT_DATA;
  if (!DATA) return;

  function $(sel, root) { return (root || document).querySelector(sel); }
  function $$(sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); }
  var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)");

  var els = {
    pageDesk: $("#page-desk"),
    pageStories: $("#page-stories"),
    objects: $$(".object"),
    segments: $$(".seg"),
    progressText: $("#progress-text"),
    progressBar: $("#segments"),
    examiner: $("#examiner"),
    examinerClose: $("#examiner-close"),
    examinerKicker: $("#examiner-kicker"),
    examinerTitle: $("#examiner-title"),
    examinerTextLabel: $("#examiner-text-label"),
    examinerText: $("#examiner-text"),
    examinerPhraseLabel: $("#examiner-phrase-label"),
    examinerPhrases: $("#examiner-phrases"),
    veil: $("#veil"),
    statementDialog: $("#statement-dialog"),
    statementBody: $("#statement-body"),
    statementCount: $("#statement-count"),
    topbarNote: $("#topbar-note")
  };

  var state = {
    examined: new Set(),
    current: null,
    lastBtn: null,
    transitioning: false,
    page: "desk",
    timers: []
  };

  function clearTimers() {
    state.timers.forEach(function (t) { clearTimeout(t); });
    state.timers = [];
  }

  function isQuick() { return !!(reduceMotion && reduceMotion.matches); }

  /* ---------------------------------------------------------
     Fill the page with the finalized copy from data.js
     --------------------------------------------------------- */
  function initCopy() {
    $("#hero-eyebrow").textContent = DATA.page1.eyebrow;
    $("#desk-title").textContent = DATA.page1.title;
    $("#hero-sub").textContent = DATA.page1.subtitle;
    $("#desk-hint").textContent = DATA.page1.hint;
    $("#desk-intro-title").textContent = DATA.page1.panel_placeholder_title;
    $("#desk-intro-body").textContent = DATA.page1.panel_placeholder_body;
    els.examinerTextLabel.textContent = DATA.page1.panel_label;
    els.examinerPhraseLabel.textContent = DATA.page1.phrases_label;
    $("#veil-title").textContent = DATA.page1.complete_overlay_title;
    $("#veil-sub").textContent = DATA.page1.complete_overlay_sub;

    // objects: prompts, blank square, accessible labels
    els.objects.forEach(function (btn) {
      var item = DATA.items.find(function (i) { return i.id === btn.dataset.id; });
      if (!item) return;

      btn.setAttribute("aria-label", item.title + ". Click to examine.");
      var promptEl = btn.querySelector(".object-prompt");
      if (promptEl) promptEl.textContent = item.hover_prompt;

      var blank = btn.querySelector(".object-blank");
      if (blank) {
        blank.textContent = "";
        var num = document.createElement("span");
        num.className = "blank-num";
        num.textContent = "NO. " + item.num;
        blank.appendChild(num);
        item.phrases.forEach(function (text) {
          var span = document.createElement("span");
          span.className = "blank-phrase";
          span.textContent = text;
          blank.appendChild(span);
        });
      }
    });

    // page 2 copy
    $("#stories-title").textContent = DATA.page2.title;
    $("#stories-sub").textContent = DATA.page2.subtitle;
    $("#closing-line").textContent = DATA.page2.closing;
    $("#statement-open").textContent = DATA.page2.statement_button;
    $("#restart-btn").textContent = DATA.page2.restart;

    // artist cards
    $$(".artist-card").forEach(function (card) {
      var a = DATA.artists.find(function (x) { return x.id === card.dataset.artist; });
      if (!a) return;
      card.href = a.url;
      card.setAttribute("aria-label", a.name + ". " + a.practice + ". Visit " + a.display_url + ".");
      card.querySelector(".artist-nation").textContent = a.nation;
      card.querySelector(".artist-name").textContent = a.name;
      card.querySelector(".artist-practice").textContent = a.practice;
      card.querySelector(".artist-text").textContent = a.text;
      card.querySelector(".artist-url").textContent = a.display_url;
    });

    // statement dialog
    els.statementBody.textContent = "";
    DATA.statement.split(/\n{2,}/).forEach(function (para) {
      var p = document.createElement("p");
      p.textContent = para;
      els.statementBody.appendChild(p);
    });
    els.statementCount.textContent = DATA.statement.trim().split(/\s+/).length + " words";
  }

  /* ---------------------------------------------------------
     The closable note at the top of page 1
     --------------------------------------------------------- */
  function renderExaminer(item) {
    els.examinerKicker.textContent = "Object " + item.num + " of " + String(DATA.items.length).padStart(2, "0");
    els.examinerTitle.textContent = item.title;
    els.examinerText.textContent = item.explanation;

    els.examinerPhrases.textContent = "";
    item.phrases.forEach(function (text) {
      var li = document.createElement("li");
      li.textContent = text;
      els.examinerPhrases.appendChild(li);
    });
  }

  function openExaminer(item) {
    renderExaminer(item);
    els.examiner.hidden = false;
    // restart the entrance animation
    els.examiner.style.animation = "none";
    void els.examiner.offsetWidth;
    els.examiner.style.animation = "";

    // bring the note into view so the visitor can read it
    var behavior = isQuick() ? "auto" : "smooth";
    try {
      els.examiner.scrollIntoView({ behavior: behavior, block: "start" });
    } catch (err) {
      els.examiner.scrollIntoView();
    }
  }

  function closeExaminer() {
    if (els.examiner.hidden) return;
    els.examiner.hidden = true;
    state.current = null;
    if (state.lastBtn) {
      try { state.lastBtn.focus({ preventScroll: true }); } catch (err) { state.lastBtn.focus(); }
    }
  }

  /* ---------------------------------------------------------
     Page 1: examine an object
     --------------------------------------------------------- */
  function examine(id) {
    if (state.transitioning) return;
    var item = DATA.items.find(function (i) { return i.id === id; });
    var btn = els.objects.find(function (b) { return b.dataset.id === id; });
    if (!item || !btn) return;

    var isNew = false;
    if (!state.examined.has(id)) {
      state.examined.add(id);
      btn.classList.add("is-erased");
      btn.setAttribute("aria-label", item.title + ". Examined.");
      isNew = true;
    }

    state.current = id;
    state.lastBtn = btn;
    openExaminer(item);
    syncProgress();

    if (isNew && state.examined.size === DATA.items.length) {
      scheduleFinish();
    }
  }

  function syncProgress() {
    var n = state.examined.size;
    els.segments.forEach(function (seg) {
      seg.classList.toggle("is-done", state.examined.has(seg.dataset.seg));
    });
    els.progressText.textContent = DATA.page1.counter.replace("{n}", String(n));
    if (els.progressBar) els.progressBar.setAttribute("aria-valuenow", String(n));
  }

  /* ---------------------------------------------------------
     Finish page 1 → move to page 2
     --------------------------------------------------------- */
  function scheduleFinish() {
    state.transitioning = true;
    var quick = isQuick();
    state.timers.push(setTimeout(showVeil, quick ? 100 : 1600));
    state.timers.push(setTimeout(goToStories, quick ? 350 : 3400));
  }

  function showVeil() {
    els.veil.hidden = false;
    // next frame so the fade can run
    requestAnimationFrame(function () {
      requestAnimationFrame(function () { els.veil.classList.add("is-on"); });
    });
  }

  function hideVeil() {
    els.veil.classList.remove("is-on");
    var t = setTimeout(function () { els.veil.hidden = true; }, isQuick() ? 0 : 520);
    state.timers.push(t);
  }

  function goToStories() {
    clearTimers();
    state.transitioning = false;
    showPage("stories");
    hideVeil();
  }

  /* ---------------------------------------------------------
     Page switching
     --------------------------------------------------------- */
  function showPage(page) {
    state.page = page;
    var stories = page === "stories";
    els.pageDesk.hidden = stories;
    els.pageStories.hidden = !stories;
    document.body.dataset.page = page;

    if (els.topbarNote) {
      els.topbarNote.textContent = stories
        ? "The desk is empty. The story is not."
        : "An interactive project on representation";
    }

    window.scrollTo(0, 0);
    try {
      history.replaceState(null, "", stories ? "#stories" : "#desk");
    } catch (err) { /* file:// in some browsers */ }

    var heading = stories ? $("#stories-title") : $("#desk-title");
    if (heading) {
      try { heading.focus({ preventScroll: true }); } catch (err) { heading.focus(); }
    }
  }

  /* ---------------------------------------------------------
     Reset
     --------------------------------------------------------- */
  function resetDesk() {
    clearTimers();
    state.examined.clear();
    state.current = null;
    state.lastBtn = null;
    state.transitioning = false;

    els.objects.forEach(function (btn) {
      var item = DATA.items.find(function (i) { return i.id === btn.dataset.id; });
      btn.classList.remove("is-erased");
      if (item) btn.setAttribute("aria-label", item.title + ". Click to examine.");
    });

    els.examiner.hidden = true;
    els.veil.classList.remove("is-on");
    els.veil.hidden = true;

    syncProgress();
    showPage("desk");
  }

  /* ---------------------------------------------------------
     Statement dialog
     --------------------------------------------------------- */
  function initDialog() {
    var dlg = els.statementDialog;
    if (!dlg) return;
    var openBtn = $("#statement-open");
    var closeBtn = $("#statement-close");

    if (openBtn) {
      openBtn.addEventListener("click", function () {
        if (typeof dlg.showModal === "function") dlg.showModal();
        else dlg.setAttribute("open", "");
      });
    }
    if (closeBtn) {
      closeBtn.addEventListener("click", function () {
        if (typeof dlg.close === "function") dlg.close();
        else dlg.removeAttribute("open");
      });
    }
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) {
        if (typeof dlg.close === "function") dlg.close();
        else dlg.removeAttribute("open");
      }
    });
  }

  /* ---------------------------------------------------------
     Wire everything up
     --------------------------------------------------------- */
  function init() {
    initCopy();
    syncProgress();

    els.objects.forEach(function (btn) {
      btn.addEventListener("click", function () { examine(btn.dataset.id); });
    });

    if (els.examinerClose) els.examinerClose.addEventListener("click", closeExaminer);

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !els.examiner.hidden) closeExaminer();
    });

    var resetBtn = $("#reset-btn");
    if (resetBtn) resetBtn.addEventListener("click", resetDesk);
    var restartBtn = $("#restart-btn");
    if (restartBtn) restartBtn.addEventListener("click", resetDesk);

    els.veil.addEventListener("click", function () {
      if (!els.veil.hidden) goToStories();
    });

    initDialog();

    if (location.hash === "#stories") {
      showPage("stories");
    } else {
      state.page = "desk";
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
