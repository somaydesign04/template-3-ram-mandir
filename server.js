import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = Number(process.env.PORT) || 3000;
const HOST = '0.0.0.0';

const BLOCKED_PATHS = new Set([
  '/server.js',
  '/package.json',
  '/package-lock.json',
]);

app.use((req, res, next) => {
  if (BLOCKED_PATHS.has(req.path) || req.path.startsWith('/node_modules')) {
    return res.status(404).end();
  }
  next();
});

const FRAMER_SITE_BASE = 'https://framerusercontent.com/sites/3usCmzLrz3xHMwnjbLYLVk/';
const ALLOWED_FRAMER_FILE = /^[A-Za-z0-9._@-]+\.(mjs|js|json)$/;
const bundleCache = new Map();

const DEFAULT_WEDDING_CONFIG = {
  brideName: 'Aadhya Sharma',
  groomName: 'Rohan Mehta',
  coupleShortNames: 'Rohan & Aadhya',
  weddingDate: '18 February 2027',
  blessingsKicker: 'Best Wishes From',
  blessingsHeading: 'With Love & Blessings',
  blessingsSubtitle: 'Together with the blessings of our families,',
  brideFamilyTitle: "Bride's Family",
  brideFamilyParents: 'Mr. Rajesh Sharma & Mrs. Sunita Sharma',
  brideFamilyNote: 'Sharma Parivar',
  groomFamilyTitle: "Groom's Family",
  groomFamilyParents: 'Mr. Amit Mehta & Mrs. Neelam Mehta',
  groomFamilyNote: 'Mehta Parivar',
  familyBlessingMessage: 'With hearts full of gratitude and joy, both families warmly welcome you to grace this auspicious occasion with your presence and shower your loving blessings upon Rohan & Aadhya.',
  floralCrestImage: '/src/assets/images/royal_floral_crest_transparent.png',
  venueKicker: 'The Wedding Venue',
  venueName: 'The Royal Palace',
  venueAddressLine1: 'Bhawani Singh Road, Rambagh Circle',
  venueAddressLine2: 'Jaipur, Rajasthan 302005, India',
  venueTiming: 'Thursday, 18 February 2027 \u00B7 5:00 PM Onwards',
  venueLandmark: 'Valet parking and royal hospitality arranged at the main palace courtyard.',
  venueImage: '/src/assets/images/royal_palace_jaipur_1796893043802.jpg',
  venueMapsUrl: 'https://www.google.com/maps/search/?api=1&query=The+Royal+Palace%2C+Jaipur%2C+Rajasthan',
};

function buildFwWeddingDetailsRsvpCode() {
  const defaultsJson = JSON.stringify(DEFAULT_WEDDING_CONFIG);
  return `
const RD_DEFAULTS = ${defaultsJson};
function FwWeddingDetailsRsvp() {
  let [cfg, setCfg] = l(() => Object.assign({}, RD_DEFAULTS, (typeof window < "u" && window.WEDDING_TEMPLATE_DATA) || {}));
  let secRef = u(null);

  v(() => {
    if (typeof window > "u") return;
    let onUpd = (ev) => {
      let next = (ev && ev.detail) || window.WEDDING_TEMPLATE_DATA;
      if (next && typeof next === "object") {
        setCfg(Object.assign({}, RD_DEFAULTS, next));
      }
    };
    window.addEventListener("wedding-template-updated", onUpd);
    return () => window.removeEventListener("wedding-template-updated", onUpd);
  }, []);

  v(() => {
    let root = secRef.current;
    if (!root || typeof window > "u" || typeof IntersectionObserver !== "function") return;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let nodes = Array.from(root.querySelectorAll('.rd-chapter[data-rd-reveal="true"]'));
    if (!nodes.length) return;
    let vh = window.innerHeight || 800;
    let toObserve = [];
    nodes.forEach((el) => {
      let rect = el.getBoundingClientRect();
      if (rect.top > vh * 0.96) {
        el.classList.add("rd-reveal-pending");
        toObserve.push(el);
      }
    });
    if (!toObserve.length) return;
    let obs = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.remove("rd-reveal-pending");
          entry.target.classList.add("rd-reveal-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -32px 0px" });
    toObserve.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return /*#__PURE__*/ p("section", {
    className: "rd-page",
    id: "wedding-details",
    "data-framer-name": "Wedding Details",
    "aria-label": "Wedding Details",
    ref: secRef,
    children: [
      /*#__PURE__*/ m("div", { className: "rd-pattern-bg", "aria-hidden": "true" }),
      /*#__PURE__*/ p("div", {
        className: "rd-container",
        children: [
          /*#__PURE__*/ p("div", {
            className: "rd-chapter rd-blessings",
            "data-rd-reveal": "true",
            children: [
              /*#__PURE__*/ m("div", {
                className: "rd-crest-wrap",
                children: /*#__PURE__*/ m("img", {
                  className: "rd-crest-img",
                  src: cfg.floralCrestImage,
                  alt: "Traditional Indian lotus and marigold wedding floral crest",
                  loading: "lazy",
                  decoding: "async",
                  referrerPolicy: "no-referrer"
                })
              }),
              /*#__PURE__*/ m("p", {
                className: "rd-kicker",
                "data-template-field": "blessingsKicker",
                children: cfg.blessingsKicker
              }),
              /*#__PURE__*/ m("h2", {
                className: "rd-heading",
                "data-template-field": "blessingsHeading",
                children: cfg.blessingsHeading
              }),
              /*#__PURE__*/ m("div", {
                className: "rd-divider",
                "aria-hidden": "true",
                children: /*#__PURE__*/ p("svg", {
                  viewBox: "0 0 220 18",
                  fill: "none",
                  children: [
                    /*#__PURE__*/ m("line", { x1: "0", y1: "9", x2: "86", y2: "9", stroke: "#C59746", strokeWidth: "1", strokeOpacity: "0.7" }),
                    /*#__PURE__*/ m("path", { d: "M110 1.5L114.5 9L110 16.5L105.5 9L110 1.5Z", fill: "#C59746" }),
                    /*#__PURE__*/ m("circle", { cx: "96", cy: "9", r: "2.2", fill: "#C59746", fillOpacity: "0.75" }),
                    /*#__PURE__*/ m("circle", { cx: "124", cy: "9", r: "2.2", fill: "#C59746", fillOpacity: "0.75" }),
                    /*#__PURE__*/ m("line", { x1: "134", y1: "9", x2: "220", y2: "9", stroke: "#C59746", strokeWidth: "1", strokeOpacity: "0.7" })
                  ]
                })
              }),
              /*#__PURE__*/ m("p", {
                className: "rd-lead",
                "data-template-field": "blessingsSubtitle",
                children: cfg.blessingsSubtitle
              }),
              /*#__PURE__*/ p("div", {
                className: "rd-families-frame",
                children: [
                  /*#__PURE__*/ m("span", { className: "rd-corner rd-corner-tl", "aria-hidden": "true" }),
                  /*#__PURE__*/ m("span", { className: "rd-corner rd-corner-tr", "aria-hidden": "true" }),
                  /*#__PURE__*/ m("span", { className: "rd-corner rd-corner-bl", "aria-hidden": "true" }),
                  /*#__PURE__*/ m("span", { className: "rd-corner rd-corner-br", "aria-hidden": "true" }),
                  /*#__PURE__*/ p("div", {
                    className: "rd-families-grid",
                    children: [
                      /*#__PURE__*/ p("div", {
                        className: "rd-family-col",
                        children: [
                          /*#__PURE__*/ m("p", { className: "rd-family-role", "data-template-field": "brideFamilyTitle", children: cfg.brideFamilyTitle }),
                          /*#__PURE__*/ m("p", { className: "rd-family-names", "data-template-field": "brideFamilyParents", children: cfg.brideFamilyParents }),
                          /*#__PURE__*/ m("p", { className: "rd-family-note", "data-template-field": "brideFamilyNote", children: cfg.brideFamilyNote })
                        ]
                      }),
                      /*#__PURE__*/ m("div", {
                        className: "rd-family-ampersand",
                        "aria-hidden": "true",
                        children: /*#__PURE__*/ m("span", { children: "&" })
                      }),
                      /*#__PURE__*/ p("div", {
                        className: "rd-family-col",
                        children: [
                          /*#__PURE__*/ m("p", { className: "rd-family-role", "data-template-field": "groomFamilyTitle", children: cfg.groomFamilyTitle }),
                          /*#__PURE__*/ m("p", { className: "rd-family-names", "data-template-field": "groomFamilyParents", children: cfg.groomFamilyParents }),
                          /*#__PURE__*/ m("p", { className: "rd-family-note", "data-template-field": "groomFamilyNote", children: cfg.groomFamilyNote })
                        ]
                      })
                    ]
                  }),
                  /*#__PURE__*/ p("div", {
                    className: "rd-blessing-sep",
                    "aria-hidden": "true",
                    children: [
                      /*#__PURE__*/ m("span", { className: "rd-blessing-sep-line" }),
                      /*#__PURE__*/ p("svg", {
                        viewBox: "0 0 22 14",
                        fill: "none",
                        children: [
                          /*#__PURE__*/ m("path", { d: "M11 1L14.5 7L11 13L7.5 7L11 1Z", stroke: "#C59746", strokeWidth: "1.2", fill: "rgba(197,151,70,0.22)" }),
                          /*#__PURE__*/ m("circle", { cx: "2.5", cy: "7", r: "1.5", fill: "#C59746", fillOpacity: "0.7" }),
                          /*#__PURE__*/ m("circle", { cx: "19.5", cy: "7", r: "1.5", fill: "#C59746", fillOpacity: "0.7" })
                        ]
                      }),
                      /*#__PURE__*/ m("span", { className: "rd-blessing-sep-line" })
                    ]
                  }),
                  /*#__PURE__*/ m("p", {
                    className: "rd-family-blessing",
                    "data-template-field": "familyBlessingMessage",
                    children: cfg.familyBlessingMessage
                  })
                ]
              })
            ]
          }),
          /*#__PURE__*/ m("div", {
            className: "rd-chapter rd-venue",
            "data-rd-reveal": "true",
            children: /*#__PURE__*/ p("div", {
              className: "rd-venue-card",
              children: [
                /*#__PURE__*/ m("span", { className: "rd-venue-corner rd-venue-corner-tl", "aria-hidden": "true" }),
                /*#__PURE__*/ m("span", { className: "rd-venue-corner rd-venue-corner-tr", "aria-hidden": "true" }),
                /*#__PURE__*/ m("span", { className: "rd-venue-corner rd-venue-corner-bl", "aria-hidden": "true" }),
                /*#__PURE__*/ m("span", { className: "rd-venue-corner rd-venue-corner-br", "aria-hidden": "true" }),
                /*#__PURE__*/ p("div", {
                  className: "rd-venue-media",
                  children: [
                    /*#__PURE__*/ m("img", {
                      className: "rd-venue-img",
                      src: cfg.venueImage,
                      alt: cfg.venueName + ", Jaipur decorated for a royal Indian wedding",
                      loading: "lazy",
                      decoding: "async",
                      referrerPolicy: "no-referrer"
                    }),
                    /*#__PURE__*/ m("div", { className: "rd-venue-arch-border", "aria-hidden": "true" })
                  ]
                }),
                /*#__PURE__*/ p("div", {
                  className: "rd-venue-body",
                  children: [
                    /*#__PURE__*/ m("div", {
                      className: "rd-venue-ornament",
                      "aria-hidden": "true",
                      children: /*#__PURE__*/ p("svg", {
                        viewBox: "0 0 44 24",
                        fill: "none",
                        children: [
                          /*#__PURE__*/ m("path", { d: "M22 2C19.5 7.5 16 11 10 12C16 13 19.5 16.5 22 22C24.5 16.5 28 13 34 12C28 11 24.5 7.5 22 2Z", stroke: "#E4BE6E", strokeWidth: "1.3", fill: "rgba(228,190,110,0.18)" }),
                          /*#__PURE__*/ m("circle", { cx: "4", cy: "12", r: "2", fill: "#E4BE6E", fillOpacity: "0.7" }),
                          /*#__PURE__*/ m("circle", { cx: "40", cy: "12", r: "2", fill: "#E4BE6E", fillOpacity: "0.7" })
                        ]
                      })
                    }),
                    /*#__PURE__*/ m("p", { className: "rd-kicker rd-kicker-gold", "data-template-field": "venueKicker", children: cfg.venueKicker }),
                    /*#__PURE__*/ m("h3", { className: "rd-heading rd-heading-light rd-heading-venue", "data-template-field": "venueName", children: cfg.venueName }),
                    /*#__PURE__*/ m("div", { className: "rd-venue-rule", "aria-hidden": "true" }),
                    /*#__PURE__*/ p("div", {
                      className: "rd-venue-address",
                      children: [
                        /*#__PURE__*/ m("p", { "data-template-field": "venueAddressLine1", children: cfg.venueAddressLine1 }),
                        /*#__PURE__*/ m("p", { "data-template-field": "venueAddressLine2", children: cfg.venueAddressLine2 })
                      ]
                    }),
                    /*#__PURE__*/ m("p", { className: "rd-venue-meta", "data-template-field": "venueTiming", children: cfg.venueTiming }),
                    /*#__PURE__*/ m("p", { className: "rd-venue-landmark", "data-template-field": "venueLandmark", children: cfg.venueLandmark }),
                    /*#__PURE__*/ m("div", {
                      className: "rd-venue-actions",
                      children: /*#__PURE__*/ p("a", {
                        className: "rd-btn rd-btn-gold",
                        href: cfg.venueMapsUrl,
                        target: "_blank",
                        rel: "noopener noreferrer",
                        "data-template-field": "venueMapsUrl",
                        children: [
                          /*#__PURE__*/ p("svg", {
                            className: "rd-btn-icon",
                            viewBox: "0 0 24 24",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "2",
                            strokeLinecap: "round",
                            strokeLinejoin: "round",
                            "aria-hidden": "true",
                            children: [
                              /*#__PURE__*/ m("path", { d: "M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" }),
                              /*#__PURE__*/ m("circle", { cx: "12", cy: "10", r: "3" })
                            ]
                          }),
                          /*#__PURE__*/ m("span", { children: "View Location" })
                        ]
                      })
                    })
                  ]
                })
              ]
            })
          })
        ]
      })
    ]
  });
}
`;
}

function removeBetween(source, startMarker, endMarker, includeEnd = false) {
  const start = source.indexOf(startMarker);
  if (start === -1) return source;
  const end = source.indexOf(endMarker, start + startMarker.length);
  if (end === -1) return source;
  return source.slice(0, start) + source.slice(includeEnd ? end + endMarker.length : end);
}

function replaceBetween(source, startMarker, endMarker, transform) {
  const start = source.indexOf(startMarker);
  if (start === -1) return source;
  const end = source.indexOf(endMarker, start + startMarker.length);
  if (end === -1) return source;
  return source.slice(0, start) + transform(source.slice(start, end)) + source.slice(end);
}

function transformSharedLib(body) {
  // 1. Remove Map (framer-1qmroij) and RSVP (framer-d56a27) JSX blocks from Content Group Location
  body = removeBetween(
    body,
    '/*#__PURE__*/ p(D.div,{className:`framer-1qmroij`,"data-framer-name":`Map`',
    '/*#__PURE__*/ m(L,{breakpoint:x,overrides:{aDEHqVXFQ:{background:{alt:``,fit:`fill`,intrinsicHeight:3169,intrinsicWidth:2560',
    false
  );

  // 2. Remove Map (Af/jf) and RSVP (Rf/zf) code component definitions and font registrations
  body = removeBetween(body, 'function Af(e){', 'function Mf(e,t,n){', false);
  body = removeBetween(body, 'function Rf(e){', 'var Bf,Vf,Hf;function Uf(){', false);
  body = body
    .replace('jf(),', '')
    .replace('zf(),', '')
    .replace('Mm=M(Af),Nm=M(Rf),', '')
    .replace('...Mm,...Nm,', '');

  // 3. Remove unused Map & RSVP CSS rules from embedded Framer stylesheet
  body = body
    .replace(/,\s*\.framer-U9Z1L \.framer-4q8m6c/g, '')
    .replace(/\.framer-U9Z1L \.framer-(1qmroij|4q8m6c|1yuwav3-container|d56a27|1jvdfys-container|q5h9yi|1o61imk)(\s*,\s*\.framer-U9Z1L \.framer-(q5h9yi|1o61imk))?\s*\{[^}]*\}/g, '');

  // 4. Update document metadata inside cm(e,t)
  body = body
    .replace('title:`Ram Mandir Signature Website`', 'title:`Rohan & Aadhya — Wedding Invitation`')
    .replace('description:`All Rights Reserved @Pehla Khat`', 'description:`Wedding Invitation of Rohan Mehta & Aadhya Sharma — 18 February 2027, Jaipur`');

  // 5. Update tilted Hero couple names (Rohan & Aadhya)
  body = replaceBetween(body, 'framer-1cq5orb', 'framer-b5ilo7', (section) =>
    section
      .replaceAll('children:`Akash`', 'children:`Rohan`')
      .replaceAll('children:`Drashti`', 'children:`Aadhya`')
  );

  // 6. Update Invitation Details section (family names, couple full names, parents)
  body = replaceBetween(body, 'framer-b5ilo7', 'framer-6sbd24', (section) =>
    section
      .replaceAll(
        'children:`Late Shri. Rajmani Pathak & Smt. Ambika Pathak `',
        'children:`Mr. Amit Mehta & Mrs. Neelam Mehta`'
      )
      .replaceAll(
        'children:`S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak `',
        'children:`Mr. Rajesh Sharma & Mrs. Sunita Sharma`'
      )
      .replaceAll('the Pathak Family', 'the Mehta Family')
      .replaceAll('children:`Akash`', 'children:`Rohan Mehta`')
      .replaceAll(
        'children:`G/S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak `',
        'children:`S/o. Mr. Amit Mehta & Mrs. Neelam Mehta`'
      )
      .replaceAll('children:`Drashti`', 'children:`Aadhya Sharma`')
      .replaceAll(
        '/*#__PURE__*/ p(s,{children:[/*#__PURE__*/ m(`p`,{className:`framer-styles-preset-b3i2gt`,"data-styles-preset":`Sagektm0i`,dir:`auto`,style:{"--framer-text-color":`rgb(143, 65, 20)`},children:`G/S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak`}),/*#__PURE__*/ m(`p`,{className:`framer-styles-preset-b3i2gt`,"data-styles-preset":`Sagektm0i`,dir:`auto`,style:{"--framer-text-color":`rgb(143, 65, 20)`},children:`S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak`})]})',
        '/*#__PURE__*/ m(s,{children:/*#__PURE__*/ m(`p`,{className:`framer-styles-preset-b3i2gt`,"data-styles-preset":`Sagektm0i`,dir:`auto`,style:{"--framer-text-color":`rgb(143, 65, 20)`},children:`D/o. Mr. Rajesh Sharma & Mrs. Sunita Sharma`})})'
      )
      .replaceAll(
        '/*#__PURE__*/ p(s,{children:[/*#__PURE__*/ m(`p`,{className:`framer-styles-preset-b3i2gt`,"data-styles-preset":`Sagektm0i`,dir:`auto`,style:{"--framer-text-alignment":`center`,"--framer-text-color":`rgb(143, 65, 20)`},children:`G/S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak`}),/*#__PURE__*/ m(`p`,{className:`framer-styles-preset-b3i2gt`,"data-styles-preset":`Sagektm0i`,dir:`auto`,style:{"--framer-text-alignment":`center`,"--framer-text-color":`rgb(143, 65, 20)`},children:`S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak`})]})',
        '/*#__PURE__*/ m(s,{children:/*#__PURE__*/ m(`p`,{className:`framer-styles-preset-b3i2gt`,"data-styles-preset":`Sagektm0i`,dir:`auto`,style:{"--framer-text-alignment":`center`,"--framer-text-color":`rgb(143, 65, 20)`},children:`D/o. Mr. Rajesh Sharma & Mrs. Sunita Sharma`})})'
      )
  );

  // 7. Update each of the 6 Wedding Events individually
  const eventUpdates = [
    ['"data-framer-name":`Event 1`', '"data-framer-name":`Event 2`', '15th Feb 2027, Monday', '6:00 PM Onwards'],
    ['"data-framer-name":`Event 2`', '"data-framer-name":`Event 3`', '16th Feb 2027, Tuesday', '11:00 AM Onwards'],
    ['"data-framer-name":`Event 3`', '"data-framer-name":`Event 4`', '17th Feb 2027, Wednesday', '11:00 AM Onwards'],
    ['"data-framer-name":`Event 4`', '"data-framer-name":`Event 5`', '17th Feb 2027, Wednesday', '7:00 PM Onwards'],
    ['"data-framer-name":`Event 5`', '"data-framer-name":`Event 6`', '18th Feb 2027, Thursday', '5:00 PM Onwards'],
    ['"data-framer-name":`Event 6`', 'Pillar Arrangements', '19th Feb 2027, Friday', '7:30 PM Onwards'],
  ];
  for (const [startMarker, endMarker, dateText, timeText] of eventUpdates) {
    body = replaceBetween(body, startMarker, endMarker, (section) =>
      section
        .replaceAll('children:` Mayra`', 'children:`Mayra`')
        .replaceAll('29th Aug 2026, Friday', dateText)
        .replaceAll('Pune, Maharashtra', 'The Royal Palace, Jaipur, Rajasthan')
        .replaceAll('6 Pm Onwards', timeText)
    );
  }

  // 8. Update Countdown target date to 18 February 2027
  body = body.replace(
    'targetDate:`2027-06-10T00:00:00.000Z`',
    'targetDate:`2027-02-18T00:00:00.000Z`'
  );

  // 9. Update Countdown Timer high-contrast royal colors & spacing
  body = body.replace(
    'fontWeight:700,frameColor:`rgb(217, 165, 102)`,gap:39,height:`100%`,id:`kBs05XHg8`,labelColor:`rgb(136, 136, 136)`,layoutId:`kBs05XHg8`,name:`Countdown Timer`,showFrame:!1,showSeparators:!1,targetDate:`2027-02-18T00:00:00.000Z`,tint:`rgb(221, 164, 93)`,width:`100%`})})})})]',
    'fontWeight:800,frameColor:`rgb(201, 158, 78)`,gap:28,height:`100%`,id:`kBs05XHg8`,labelColor:`rgb(107, 45, 20)`,layoutId:`kBs05XHg8`,name:`Countdown Timer`,showFrame:!1,showSeparators:!1,targetDate:`2027-02-18T00:00:00.000Z`,tint:`rgb(74, 24, 13)`,width:`100%`})})})})]'
  );

  // 10. Replace all couple photos and social preview image with local /assets/ couple photos
  body = body
    .replaceAll(
      'https://framerusercontent.com/assets/ywklsrPEpIWHGL14NVxY90PyAyY.png',
      '/assets/couple-main.jpg'
    )
    .replaceAll(
      'https://framerusercontent.com/images/Bqgd6mCInGuKi2DkoylipkjZttQ.webp?width=462&height=662',
      '/assets/couple-gallery-1.jpg'
    )
    .replaceAll(
      'https://framerusercontent.com/images/xx4y0hmowXnxGqMdaJGre6xiLNM.webp?width=424&height=606',
      '/assets/couple-gallery-2.jpg'
    )
    .replaceAll(
      'https://framerusercontent.com/images/vMtYMMpb3RXorGzKKQ7HrjYVc.webp?width=382&height=546',
      '/assets/couple-gallery-3.jpg'
    )
    .replaceAll(
      'https://framerusercontent.com/images/sjHDfRZ61KmVp6cmbH6fTVWk8wQ.webp?width=333&height=475',
      '/assets/couple-gallery-4.jpg'
    )
    .replaceAll(
      'https://framerusercontent.com/images/X2k4WiGTIyjwCt0kYjvNFw6Ew.webp?width=323&height=462',
      '/assets/couple-gallery-5.jpg'
    )
    .replaceAll(
      'https://framerusercontent.com/images/cuJqbfW35i2RRVw2Q3Vaix9WO8I.webp?scale-down-to=512&width=862&height=575 512w,https://framerusercontent.com/images/cuJqbfW35i2RRVw2Q3Vaix9WO8I.webp?width=862&height=575 862w',
      '/assets/couple-main.jpg 862w'
    )
    .replaceAll(
      'https://framerusercontent.com/images/cuJqbfW35i2RRVw2Q3Vaix9WO8I.webp?width=862&height=575',
      '/assets/couple-main.jpg'
    );

  // 11. Responsive runtime improvements (mobile/tablet/desktop scaling, fixed music dock portal, countdown legibility) & Wedding Details & RSVP page
  body = body
    .replace(
      'import{A as t,C as n,E as r,I as i,L as a,N as o,P as s,R as c,_ as l,b as u,c as d,j as f,l as p,o as m,p as h,s as g,w as _,y as v}from"./react.Dxe_2v0O.mjs";',
      'import{A as t,C as n,E as r,I as i,L as a,N as o,P as s,R as c,_ as l,b as u,c as d,i as fwPortal,j as f,l as p,o as m,p as h,s as g,w as _,y as v}from"./react.Dxe_2v0O.mjs";' + buildFwWeddingDetailsRsvpCode()
    )
    .replace(
      '/*#__PURE__*/ p(D.div,{className:`framer-1cbaf2y`,"data-framer-name":`Content Group Location`,children:[/*#__PURE__*/ m(L,{breakpoint:x,overrides:{aDEHqVXFQ:{background:{alt:``,fit:`fill`,intrinsicHeight:3169,intrinsicWidth:2560',
      '/*#__PURE__*/ p(D.div,{className:`framer-1cbaf2y`,"data-framer-name":`Content Group Location`,children:[/*#__PURE__*/ m(FwWeddingDetailsRsvp,{}),/*#__PURE__*/ m(L,{breakpoint:x,overrides:{aDEHqVXFQ:{background:{alt:``,fit:`fill`,intrinsicHeight:3169,intrinsicWidth:2560'
    )
    .replace(
      'Df=`(function(){try{var w=document.documentElement.clientWidth;if(!w||window.matchMedia("(max-width: 767.98px)").matches)return;if(document.getElementById("inv-presize"))return;var B=[768,834,960,1280,1515,1920],b=B[0];for(var i=0;i<B.length;i++){if(B[i]<=w)b=B[i];}var s=document.createElement("style");s.id="inv-presize";s.textContent="[data-invitation-layout] > [data-invitation-content]{width:"+b+"px;min-width:"+b+"px;max-width:"+b+"px;zoom:"+(w/b)+"}";document.head.appendChild(s);}catch(e){}})()`',
      'Df=`(function(){try{var w=document.documentElement.clientWidth;if(!w)return;var old=document.getElementById("inv-presize");if(old)old.remove();var s=document.createElement("style");s.id="inv-presize";if(window.matchMedia("(max-width: 767.98px)").matches){s.textContent="@media (max-width: 767.98px){[data-invitation-layout] > [data-invitation-content]{width:430px;min-width:430px;max-width:430px;transform:scale("+(w/430)+");transform-origin:50% 0}}";}else{var B=[768,834,960,1280,1515,1920],b=B[0];for(var i=0;i<B.length;i++){if(B[i]<=w)b=B[i];}s.textContent="@media (min-width: 768px){[data-invitation-layout] > [data-invitation-content]{width:"+b+"px;min-width:"+b+"px;max-width:"+b+"px;zoom:"+(w/b)+"}}";}document.head.appendChild(s);}catch(e){}})()`'
    )
    .replace(
      'function Tf(e){return/*#__PURE__*/ h(function(t,i){let a=u(null),o=u(null),s=n().replace(/[^a-zA-Z0-9_-]/g,``),[d,f]=l(null),[h,g]=l(0);r(()=>{let e=a.current,t=o.current;if(!e||!t)return;',
      'function Tf(e){return/*#__PURE__*/ h(function(t,i){let a=u(null),o=u(null),s=n().replace(/[^a-zA-Z0-9_-]/g,``),[d,f]=l(null),[h,g]=l(0);r(()=>{typeof document<`u`&&document.getElementById(`inv-presize`)?.remove();let e=a.current,t=o.current;if(!e||!t)return;'
    )
    .replace(
      'function Nf(e){let{audioFile:t=Pf,autoplay:n=!0,volume:r=.6,loop:i=!0,background:a=`#5B1F2B`,iconColor:s=`#FFFFFF`,borderColor:u=`rgba(255,255,255,0.6)`}=e,d=F(),[f,h]=l(!1);return v(()=>{if(d||c===void 0)return;let e=Mf(t||Pf,i,r),a=()=>o(()=>h(!e.audio.paused));return e.subs.add(a),a(),n&&!e.userPaused&&e.play(),()=>{e.subs.delete(a)}},[t,n,i,d]),v(()=>{if(c===void 0)return;let e=c.__fwMusic;e&&(e.audio.volume=r)},[r]),/*#__PURE__*/ p(`button`,',
      'function Nf(e){let{audioFile:t=Pf,autoplay:n=!0,volume:r=.6,loop:i=!0,background:a=`#5B1F2B`,iconColor:s=`#FFFFFF`,borderColor:u=`rgba(255,255,255,0.6)`}=e,d=F(),[f,h]=l(!1),[w,C]=l(!1);v(()=>{C(!0)},[]);v(()=>{if(d||c===void 0)return;let e=Mf(t||Pf,i,r),a=()=>o(()=>h(!e.audio.paused));return e.subs.add(a),a(),n&&!e.userPaused&&e.play(),()=>{e.subs.delete(a)}},[t,n,i,d]),v(()=>{if(c===void 0)return;let e=c.__fwMusic;e&&(e.audio.volume=r)},[r]);let B=/*#__PURE__*/ p(`button`,'
    )
    .replace(
      '/*#__PURE__*/ m(`circle`,{cx:`18`,cy:`16`,r:`3`})]})]})}var Pf;',
      '/*#__PURE__*/ m(`circle`,{cx:`18`,cy:`16`,r:`3`})]})]});return w&&!d&&typeof document<`u`?fwPortal(/*#__PURE__*/ m(`div`,{id:`fw-music-dock`,children:B}),document.body):B}var Pf;'
    )
    .replace(
      'De={display:`flex`,justifyContent:`center`,alignItems:`flex-start`,height:`auto`}',
      'De={display:`flex`,justifyContent:`center`,alignItems:`flex-start`,height:`auto`,maxWidth:`100%`}'
    )
    .replace(
      'je={fontSize:`10px`,fontWeight:600,letterSpacing:`1px`,textTransform:`uppercase`,marginTop:`6px`,textAlign:`center`}',
      'je={fontSize:`12px`,fontWeight:700,letterSpacing:`1.4px`,textTransform:`uppercase`,marginTop:`7px`,textAlign:`center`}'
    )
    .replace(
      'AKqjIMUWn:{style:{scale:.969767}},AVTWDDGpi:{style:{scale:1.116279}},JlaR1Xtm9:{style:{scale:1.488372}},sU8zzQ9VU:{style:{scale:2.232558}},wpxw0Q3kJ:{style:{scale:.893023}}},children:/*#__PURE__*/ m(km,{__framer__animate:{transition:zh},__framer__animateOnce:!0,__framer__enter:Fh,__framer__styleAppearEffectEnabled:!0,__framer__threshold:0,__perspectiveFX:!1,__targetOpacity:1,className:`framer-up4vgj-container`,"data-framer-name":`Countdown Timer`,isAuthoredByUser:!0,isModuleExternal:!0,name:`Countdown Timer`,nodeId:`kBs05XHg8`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{scale:.5}',
      'AKqjIMUWn:{style:{scale:1.12}},AVTWDDGpi:{style:{scale:1.22}},JlaR1Xtm9:{style:{scale:1.52}},sU8zzQ9VU:{style:{scale:2.18}},wpxw0Q3kJ:{style:{scale:1.04}}},children:/*#__PURE__*/ m(km,{__framer__animate:{transition:zh},__framer__animateOnce:!0,__framer__enter:Fh,__framer__styleAppearEffectEnabled:!0,__framer__threshold:0,__perspectiveFX:!1,__targetOpacity:1,className:`framer-up4vgj-container`,"data-framer-name":`Countdown Timer`,isAuthoredByUser:!0,isModuleExternal:!0,name:`Countdown Timer`,nodeId:`kBs05XHg8`,rendersWithMotion:!0,scopeId:`augiA20Il`,style:{scale:.9}'
    )
    .replace(
      't.observe(document.documentElement,{childList:!0,subtree:!0,attributes:!0,attributeFilter:[`data-frameruni-stop-scroll`]}),r.observe(document.documentElement,{attributes:!0,attributeFilter:[`style`]})',
      '!c.matchMedia(`(max-width: 767.98px), (pointer: coarse), (prefers-reduced-motion: reduce)`).matches&&r.observe(document.documentElement,{attributes:!0,attributeFilter:[`style`]})'
    )
    .replace(
      'v(()=>{try{if(!document)return;let e=document.getElementsByTagName(`*`);',
      'v(()=>{try{if(!document||c.matchMedia(`(max-width: 767.98px), (pointer: coarse), (prefers-reduced-motion: reduce)`).matches)return;let e=document.getElementsByTagName(`*`);'
    )
    .replace(
      'v(()=>{try{if(typeof He!=`function`){console.error(`Lenis is not available`);return}n.current=new He({duration:(t||10)/10});let e=t=>{if(n.current)try{n.current.raf(t),requestAnimationFrame(e)}catch(e){console.error(`Error in animation frame:`,e)}},r=requestAnimationFrame(e);return()=>{if(cancelAnimationFrame(r),n.current)try{n.current.destroy(),n.current=null}catch(e){console.error(`Error destroying Lenis:`,e)}}}catch(e){return console.error(`Error initializing Lenis:`,e),()=>{}}},[t])',
      'v(()=>{try{if(c.matchMedia(`(max-width: 767.98px), (pointer: coarse), (prefers-reduced-motion: reduce)`).matches)return;if(typeof He!=`function`){console.error(`Lenis is not available`);return}n.current=new He({duration:(t||10)/10});let r=0,e=t=>{if(n.current)try{n.current.raf(t),r=requestAnimationFrame(e)}catch(e){console.error(`Error in animation frame:`,e)}};r=requestAnimationFrame(e);return()=>{if(cancelAnimationFrame(r),n.current)try{n.current.destroy(),n.current=null}catch(e){console.error(`Error destroying Lenis:`,e)}}}catch(e){return console.error(`Error initializing Lenis:`,e),()=>{}}},[t])'
    )
    .replace(
      'let u=new Fr({alpha:!0,antialias:!0});u.setSize(i,a),u.setPixelRatio(Math.min(c.devicePixelRatio,2)),u.setClearColor(new Y(e.bgColor),s),r.innerHTML=``,r.appendChild(u.domElement);let d=e.birdCount,',
      'let bMob=c.matchMedia(`(max-width: 767.98px), (pointer: coarse)`).matches,bRed=c.matchMedia(`(prefers-reduced-motion: reduce)`).matches,u=new Fr({alpha:!0,antialias:!bMob||(c.devicePixelRatio||1)<=1.5,powerPreference:bMob?`low-power`:`default`});u.setSize(i,a),u.setPixelRatio(Math.min(c.devicePixelRatio||1,bMob?1.5:2)),u.setClearColor(new Y(e.bgColor),s),r.innerHTML=``,r.appendChild(u.domElement);let d=bMob?Math.min(e.birdCount,10):e.birdCount,'
    )
    .replace(
      'u.render(o,l),E=requestAnimationFrame(O)},k=new IntersectionObserver(([e])=>{let t=D;D=e.isIntersecting,D&&!t?(T.start(),O()):!D&&t&&cancelAnimationFrame(E)},{threshold:.1});k.observe(r);let A=()=>{if(!r)return;let e=r.clientWidth,t=r.clientHeight;e!==0&&t!==0&&(l.aspect=e/t,l.updateProjectionMatrix(),u.setSize(e,t))},j=new ResizeObserver(()=>A());return j.observe(r),()=>{cancelAnimationFrame(E),k.disconnect(),j.disconnect(),c.removeEventListener(`mousemove`,v),h.forEach(e=>{e.geometry.dispose(),e.material.dispose()}),u.dispose(),r.innerHTML=``}',
      'u.render(o,l),!bRed&&!(typeof document<`u`&&document.hidden)&&(E=requestAnimationFrame(O))},k=new IntersectionObserver(([e])=>{let t=D;D=e.isIntersecting,D&&!t?(T.start(),O()):!D&&t&&cancelAnimationFrame(E)},{threshold:.1});k.observe(r);let BVis=()=>{typeof document<`u`&&!document.hidden&&D&&!bRed&&(T.start(),cancelAnimationFrame(E),O())};typeof document<`u`&&document.addEventListener(`visibilitychange`,BVis);let A=()=>{if(!r)return;let e=r.clientWidth,t=r.clientHeight;e!==0&&t!==0&&(l.aspect=e/t,l.updateProjectionMatrix(),u.setSize(e,t))},j=new ResizeObserver(()=>A());return j.observe(r),()=>{cancelAnimationFrame(E),k.disconnect(),j.disconnect(),typeof document<`u`&&document.removeEventListener(`visibilitychange`,BVis),c.removeEventListener(`mousemove`,v),h.forEach(e=>{e.geometry.dispose(),e.material.dispose()}),u.dispose(),r.innerHTML=``}'
    )
    .replace(
      'v(()=>{if(O||c===void 0||!T.current)return;let e,t;(async()=>{try{let n=await import(`./gsap@3.12.C7ksgpKe.mjs`),r=await import(`./ScrollTrigger.MxXvBS0Z.mjs`);e=n.gsap||n.default,t=r.ScrollTrigger||r.default,e.registerPlugin(t),t.create({trigger:T.current,start:a,end:o,scrub:s?.3:!1,onUpdate:e=>{D(e.progress)}})}catch(e){console.warn(`GSAP Load Failed:`,e)}})()},[O,a,o,s])',
      'v(()=>{if(O||c===void 0||!T.current)return;if(c.matchMedia(`(prefers-reduced-motion: reduce)`).matches){D(1);return}let e,t,i,l=!1;(async()=>{try{let n=await import(`./gsap@3.12.C7ksgpKe.mjs`),r=await import(`./ScrollTrigger.MxXvBS0Z.mjs`);if(l||!T.current)return;e=n.gsap||n.default,t=r.ScrollTrigger||r.default,e.registerPlugin(t),i=t.create({trigger:T.current,start:a,end:o,scrub:s?.3:!1,onUpdate:e=>{D(e.progress)}})}catch(e){console.warn(`GSAP Load Failed:`,e)}})();return()=>{l=!0,i&&i.kill()}},[O,a,o,s])'
    )
    .replace(
      'willChange:`color`,marginRight:`0.25em`',
      'marginRight:`0.25em`'
    )
    .replace(
      'fontFamily:`"Minion Pro Regular", "Minion Pro Regular Placeholder", sans-serif`,fontSize:`15px`,fontStyle:`normal`,fontWeight:400,letterSpacing:`0em`,lineHeight:`1.2em`',
      'fontFamily:`"Minion Pro Regular", "Minion Pro Regular Placeholder", sans-serif`,fontSize:`15.5px`,fontStyle:`normal`,fontWeight:400,letterSpacing:`0em`,lineHeight:`1.35em`'
    )
    .replaceAll('@media (max-width: 767px) and (min-width: 0px)', '@media (max-width: 767.98px)');

  return body;
}

function transformSearchIndex(body) {
  try {
    const data = JSON.parse(body);
    const removedPhrases = new Set([
      'Looking forward to see you',
      'Please confirm your presence',
      'G/S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak',
    ]);
    const phraseMap = new Map([
      ['Akash', 'Rohan Mehta'],
      ['Drashti', 'Aadhya Sharma'],
      ['Late Shri. Rajmani Pathak & Smt. Ambika Pathak', 'Mr. Amit Mehta & Mrs. Neelam Mehta'],
      ['S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak', 'Mr. Rajesh Sharma & Mrs. Sunita Sharma'],
      [
        'With immense joy and happiness,the Pathak Family invites you and your family to celebrate the wedding of their beloved son',
        'With immense joy and happiness,the Mehta Family invites you and your family to celebrate the wedding of their beloved son',
      ],
      [
        'G/S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak S/o. Shri. Rajmani Pathak & Smt. Ambika Pathak',
        'S/o. Mr. Amit Mehta & Mrs. Neelam Mehta',
      ],
      ['29th Aug 2026, Friday', '18th Feb 2027, Thursday'],
      ['Pune, Maharashtra', 'The Royal Palace, Jaipur, Rajasthan'],
      ['6 Pm Onwards', '5:00 PM Onwards'],
    ]);
    for (const entry of Object.values(data)) {
      if (!entry || typeof entry !== 'object') continue;
      entry.title = 'Rohan & Aadhya — Wedding Invitation';
      entry.description = 'Wedding Invitation of Rohan Mehta & Aadhya Sharma — 18 February 2027, Jaipur';
      if (Array.isArray(entry.p)) {
        entry.p = entry.p
          .filter((text) => !removedPhrases.has(text))
          .map((text) => phraseMap.get(text) ?? text);
        entry.p.push(
          'D/o. Mr. Rajesh Sharma & Mrs. Sunita Sharma',
          '15th Feb 2027, Monday',
          '16th Feb 2027, Tuesday',
          '17th Feb 2027, Wednesday',
          '19th Feb 2027, Friday'
        );
      }
    }
    return JSON.stringify(data);
  } catch {
    return body;
  }
}

app.get('/api/wedding-config', (_req, res) => {
  res.setHeader('Cache-Control', 'no-cache');
  return res.json(DEFAULT_WEDDING_CONFIG);
});

app.get('/framer-site/:file', async (req, res) => {
  const { file } = req.params;
  if (!ALLOWED_FRAMER_FILE.test(file) || file.includes('..')) {
    return res.status(400).end();
  }

  const contentType = file.endsWith('.json')
    ? 'application/json; charset=utf-8'
    : 'application/javascript; charset=utf-8';

  try {
    let body = bundleCache.get(file);
    if (body === undefined) {
      const upstream = await fetch(`${FRAMER_SITE_BASE}${encodeURIComponent(file)}`);
      if (!upstream.ok) {
        return res.status(upstream.status).end();
      }
      body = await upstream.text();
      if (file.startsWith('shared-lib.')) {
        body = transformSharedLib(body);
      } else if (file.startsWith('searchIndex-')) {
        body = transformSearchIndex(body);
      }
      bundleCache.set(file, body);
    }
    res.setHeader('Content-Type', contentType);
    res.setHeader('Cache-Control', 'no-cache');
    return res.send(body);
  } catch (err) {
    console.error(`Failed to load Framer bundle ${file}:`, err);
    return res.status(502).end();
  }
});

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.static(__dirname));

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'index.html'));
});

app.listen(PORT, HOST, () => {
  console.log(`Server running at http://${HOST}:${PORT}`);
});
