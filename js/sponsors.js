/* =====================================================================
   SPONSORS: shown at the bottom of every page
   ---------------------------------------------------------------------
   TO ADD A SPONSOR:
     1. Upload their logo into the images/ folder on GitHub.
     2. Copy any line below, paste it as a new line, and change:
          logo : the logo's exact file name (capital letters matter)
          name : the sponsor's name (read aloud by screen readers)
     Every page updates automatically.

   TO REMOVE A SPONSOR: delete their line.
   TO REORDER: move the lines up or down.
   Each line must end with a comma.
   ===================================================================== */

window.SPONSORS = [
  { logo: "msc-50th.png",              name: "Madison Soccer Club 50th Anniversary" },
  { logo: "madison-honda.jpg",         name: "Madison Honda" },
  { logo: "hlw.png",                   name: "HLW" },
  { logo: "bagel-nosh.jpg",            name: "Bagel Nosh Madison" },
  { logo: "newsmile-orthodontics.jpg", name: "Newsmile Orthodontics, Michael Castagna DDS" },
  { logo: "montclair-ucc.jpg",         name: "Montclair Upper Cervical Chiropractic" },
  { logo: "collazos.jpg",              name: "Collazos Landscaping Design" },
];

/* ---- builds the logo row (no need to edit below this line) ---- */
(function () {
  var list = document.querySelector(".sponsor-list");
  if (!list || !window.SPONSORS) return;
  list.innerHTML = window.SPONSORS.map(function (s) {
    var name = String(s.name || "").replace(/"/g, "&quot;");
    return '<li><img src="images/' + s.logo + '" alt="' + name + '" loading="lazy"></li>';
  }).join("");
})();
