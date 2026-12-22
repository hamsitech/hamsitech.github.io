(function () {
  var sections = Array.prototype.slice.call(document.querySelectorAll("section[lang]"));

  function find(code) {
    code = (code || "").toLowerCase().split("-")[0];
    if (code === "in") code = "id";
    return sections.filter(function (section) { return section.id === code; })[0];
  }

  function wanted() {
    var asked = find(location.hash.slice(1));
    if (asked) return asked;
    var preferred = navigator.languages || [navigator.language];
    for (var i = 0; i < preferred.length; i++) {
      var match = find(preferred[i]);
      if (match) return match;
    }
    return find("en");
  }

  function show() {
    var chosen = wanted();
    sections.forEach(function (section) { section.hidden = section !== chosen; });
    document.documentElement.lang = chosen.lang;
    document.title = chosen.dataset.title;
    document.querySelectorAll(".languages a").forEach(function (link) {
      if (link.hash === "#" + chosen.id) link.setAttribute("aria-current", "true");
      else link.removeAttribute("aria-current");
    });
    document.querySelectorAll("a[data-keep-language]").forEach(function (link) { link.hash = chosen.id; });
    if (location.hash) window.scrollTo(0, 0);
  }

  document.documentElement.classList.add("one-language");
  window.addEventListener("hashchange", show);
  show();
})();
