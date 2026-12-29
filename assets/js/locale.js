$(document).ready(function() {
  $('#language').change(function() {
    loadLanguage($('#language option:selected').val());
  });
});

function loadLanguage(lang) {
  const base_pathname = window.location.pathname.replace(/\/[a-z]+([_-][a-z]+)?\//, "/");
  const normalizedLang = String(lang || "").toLowerCase();
  const supportedLangs = ["en", "fr", "de", "es", "pt-br"];
  const isValidLocaleFormat = /^[a-z]{2}(?:[_-][a-z]{2})?$/.test(normalizedLang);
  const safeLang = (isValidLocaleFormat && supportedLangs.indexOf(normalizedLang) !== -1) ? normalizedLang : "en";

  const url = (safeLang === "en") ? base_pathname : ("/" + safeLang + base_pathname);
  window.location.assign(url);
}
