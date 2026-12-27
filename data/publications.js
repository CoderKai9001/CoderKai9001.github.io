/*
 * Publications, rendered on publications.html and in the CV.
 * Listed in the order given here (newest first).
 *
 *   title, authors (array; names in SITE.authorAliases are bolded),
 *   venue (full name), short (badge text, e.g. "CoRL 2026"), year,
 *   note (optional HTML), links (optional [{ label, href }]),
 *   thumb (optional image; also the video poster), video (optional looping clip)
 * Thumbnails show wherever the list has data-thumbs (home and Publications pages).
 */
window.PUBLICATION_AUTHOR_LINKS = {
  "K. Pandya": "https://mostlykiguess.github.io/",
  "N. Chandna": "https://scholar.google.com/citations?user=DFsD60gAAAAJ&hl=en",
  "R. Jayanti": "https://rjeye.github.io/",
  "V. Garg": "https://vanshg1729.github.io/",
  "F. Dayoub": "https://ferasdayoub.com/",
  "D. Craggs": "https://scholar.google.com/citations?user=M0mOedsAAAAJ&hl=en",
  "S. Chittawar": "https://sarthakchittawar.github.io/",
  "S. Garg": "https://oravus.github.io/",
  "K. M. Krishna": "https://madhavak-iiith.github.io/",
};

window.PUBLICATIONS = [
  {
    title: "Plann3r: Predicting Planning Costs Grounded in 3D",
    authors: [
      "A. Vadali",
      "K. Pandya",
      "V. Garg",
      "N. Chandna",
      "D. Craggs",
      "F. Dayoub",
      "K. M. Krishna",
      "S. Garg",
    ],
    venue: "Conference on Robot Learning (CoRL)",
    short: "CoRL 2026",
    year: 2026,
    note: "Presented in person at CoRL 2026 in Austin, TX.",
    links: [
      { label: "Project page", href: "https://plann3r.github.io/" },
      { label: "arXiv", href: "https://arxiv.org/abs/2612.24826v1" },
    ],
    thumb: "assets/img/pubs/plann3r-poster.jpg",
    video: "assets/img/pubs/plann3r.mp4",
  },
  {
    title: "PixelLoop: Shortcut Topological Navigation with Pixel-Level Loops",
    authors: [
      "S. Chittawar",
      "V. Garg",
      "A. Vadali",
      "K. Pandya",
      "R. Jayanti",
      "S. Garg",
      "K. M. Krishna",
    ],
    venue: "IEEE/RSJ International Conference on Intelligent Robots and Systems (IROS)",
    short: "IROS 2026",
    year: 2026,
    links: [
      { label: "Project page", href: "https://pixelloop-nav.github.io/" },
      { label: "arXiv", href: "https://arxiv.org/abs/2607.12811" },
    ],
    thumb: "assets/img/pubs/pixelloop.jpg",
  },
];
