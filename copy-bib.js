document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("copy-bib-btn");
  const bib = document.getElementById("bib");
  if (!btn || !bib) return;

  const flash = (label) => {
    btn.textContent = label;
    setTimeout(() => { btn.textContent = "Copy"; }, 2000);
  };

  btn.addEventListener("click", () => {
    if (!navigator.clipboard) {
      // No clipboard API (e.g. non-secure context): select the text instead.
      window.getSelection().selectAllChildren(bib);
      flash("Selected");
      return;
    }
    navigator.clipboard.writeText(bib.textContent).then(
      () => flash("Copied!"),
      () => { window.getSelection().selectAllChildren(bib); flash("Selected"); }
    );
  });
});
