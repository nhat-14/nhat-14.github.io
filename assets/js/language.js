(function () {
  document.documentElement.classList.add("language-ready");
  var language = "en";
  try {
    if (localStorage.getItem("language") === "ja") language = "ja";
  } catch (error) {
    console.warn("Language preference could not be read.", error);
  }

  function applyLanguage(value) {
    language = value === "ja" ? "ja" : "en";
    document.documentElement.dataset.language = language;
    document.documentElement.lang = language;

    document.querySelectorAll(".language-select").forEach(function (select) {
      select.value = language;
    });

    var translations = window.japaneseTitles || {};
    document.querySelectorAll(".nav-list-link, .breadcrumb-nav-list-item a, .breadcrumb-nav-list-item span").forEach(function (element) {
      if (!element.dataset.englishTitle) element.dataset.englishTitle = element.textContent.trim();
      var english = element.dataset.englishTitle;
      element.textContent = language === "ja" ? (translations[english] || english) : english;
    });

    document.querySelectorAll("[data-en-label][data-ja-label]").forEach(function (element) {
      var text = element.dataset[language + "Label"];
      if (element.hasAttribute("aria-label")) element.setAttribute("aria-label", text);
      if (element.hasAttribute("title")) element.setAttribute("title", text);
    });

    var skip = document.querySelector(".skip-to-main");
    if (skip) skip.textContent = language === "ja" ? "本文へ移動" : "Skip to main content";

    var breadcrumb = document.querySelector(".breadcrumb-nav");
    if (breadcrumb) breadcrumb.setAttribute("aria-label", language === "ja" ? "パンくずリスト" : "Breadcrumb");

    document.querySelectorAll(".nav-list-expander").forEach(function (button) {
      if (!button.dataset.englishLabel) button.dataset.englishLabel = button.getAttribute("aria-label");
      var link = button.parentElement.querySelector(".nav-list-link");
      button.setAttribute("aria-label", language === "ja" && link
        ? link.textContent + "の項目を開閉"
        : button.dataset.englishLabel);
    });

    var search = document.querySelector("#search-input");
    if (search) {
      search.placeholder = language === "ja" ? "検索" : "Search";
      search.setAttribute("aria-label", search.placeholder);
    }

    var titleParts = document.title.split(" | ");
    if (!document.documentElement.dataset.englishPageTitle) {
      document.documentElement.dataset.englishPageTitle = titleParts[0];
    }
    var pageTitle = document.documentElement.dataset.englishPageTitle;
    titleParts[0] = language === "ja" ? (translations[pageTitle] || pageTitle) : pageTitle;
    document.title = titleParts.join(" | ");
  }

  applyLanguage(language);

  document.addEventListener("DOMContentLoaded", function () {
    applyLanguage(language);
    document.querySelectorAll(".language-select").forEach(function (select) {
      select.addEventListener("change", function () {
        applyLanguage(select.value);
        try {
          localStorage.setItem("language", language);
        } catch (error) {
          console.warn("Language preference could not be saved.", error);
        }
      });
    });
  });
}());
