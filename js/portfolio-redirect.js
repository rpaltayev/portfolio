// Preserve links to sections in earlier versions of the portfolio.
const legacySections = {
  "#portfolio": "#work",
  "#resume": "#about",
  "#home": "#top",
  "#main-content": "#main"
};
window.location.replace("./" + (legacySections[window.location.hash] || window.location.hash || "#work"));
