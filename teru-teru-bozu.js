/*!
 * <teru-teru-bozu>: a Japanese good-weather doll as a web component.
 * MIT License, Copyright (c) 2026 Gustavo Teruya
 *
 *   <script src="teru-teru-bozu.js"></script>
 *   <teru-teru-bozu wind="12" wet></teru-teru-bozu>
 *   <teru-teru-bozu snowy></teru-teru-bozu>
 */
(() => {
  if (customElements.get("teru-teru-bozu")) return;

  const CLOTH = "M100 165C82 200 52 262 22 300q20 14 39-2 19 20 39 2 20 18 39-2 19 16 39 2C148 262 118 200 100 165z";
  const DEFAULT_WIND = 10;
  const GALE_WIND = 40;

  const template = document.createElement("template");
  template.innerHTML = `
    <style>
      :host { display: block; width: 16rem; }
      :host([hidden]) { display: none; }
      svg {
        display: block; width: 100%; overflow: visible;
        --cloth: var(--bozu-cloth, #fff);
        --ribbon: var(--bozu-ribbon, #e2452b);
        --soak: 0;
        transform-origin: 50% 0;
        animation: swing var(--pace) ease-in-out infinite alternate;
      }
      circle, path { transition: fill .8s, stroke .8s; }
      .skirt { transform-origin: 100px 165px; transition: transform 1.2s ease-out; }
      .soak { opacity: var(--soak); transition: opacity 1.2s; }
      .drip { opacity: 0; fill: var(--bozu-drop, #5f97cb); pointer-events: none; transform-box: fill-box; transform-origin: 50% 0; }

      /* Wet: the cloth clings and darkens, and drops fall from the hem. */
      :host([wet]) svg {
        --cloth: var(--bozu-wet-cloth, #e6eef6);
        --ribbon: var(--bozu-wet-ribbon, #c23620);
        --soak: var(--bozu-soak, .38);
      }
      :host([wet]) .skirt { transform: scale(.8, 1.05); }
      :host([wet]) .drip { animation: drip 1.7s ease-in infinite; }
      :host([wet]) .drip:nth-child(2) { animation-delay: .9s; }
      :host([wet]) .drip:nth-child(3) { animation-delay: .4s; }
      :host([wet]) .drip:nth-child(4) { animation-delay: 1.3s; }

      /* Too windy: the happy face gives way to a dizzy one. */
      .dizzy, .gale .happy { display: none; }
      .gale .dizzy { display: inline; }

      /* Snowy: a cap slowly piles up on the head, and melts faster than it fell. */
      .snow { opacity: 0; transform: scale(.7, 0); transform-origin: 100px 100px; transition: transform 1.5s ease-in, opacity 1.5s; }
      :host([snowy]) .snow { opacity: 1; transform: none; transition: transform 6s ease-out, opacity 1s; }

      @keyframes swing { from { transform: rotate(calc(-1 * var(--sway))); } to { transform: rotate(var(--sway)); } }
      @keyframes drip { 0% { opacity: 0; transform: scale(.4); } 35% { opacity: 1; transform: none; } to { opacity: 0; transform: translateY(95px); } }
      @media (prefers-reduced-motion: reduce) { svg, :host([wet]) .drip { animation: none; } * { transition: none !important; } }
    </style>
    <svg viewBox="0 0 200 330" aria-hidden="true">
      <linearGradient id="soak" x1="0" y1="0" x2="0" y2="1">
        <stop offset=".15" stop-color="#7f9dbd" stop-opacity="0"/><stop offset="1" stop-color="#7f9dbd"/>
      </linearGradient>
      <path d="M100 0v90" stroke="var(--bozu-string, currentColor)" stroke-width="3"/>
      <g class="skirt">
        <path d="${CLOTH}" fill="var(--cloth)"/>
        <path class="soak" d="${CLOTH}" fill="url(#soak)"/>
        <path d="M84 205 66 268M116 205l18 63M100 210v62" stroke="#b9cbe0" stroke-width="3" stroke-linecap="round" fill="none"/>
      </g>
      <circle class="head" cx="100" cy="135" r="52" fill="var(--cloth)"/>
      <path d="M68 184q32 14 64 0" stroke="var(--ribbon)" stroke-width="12" stroke-linecap="round" fill="none"/>
      <path d="m104 191 26 30M100 191l-9 36" stroke="var(--ribbon)" stroke-width="8" stroke-linecap="round"/>
      <g class="happy">
        <g fill="#10254a"><circle cx="81" cy="134" r="5.5"/><circle cx="119" cy="134" r="5.5"/></g>
        <path d="M89 149q11 11 22 0" stroke="#10254a" stroke-width="4" stroke-linecap="round" fill="none"/>
      </g>
      <g class="dizzy" stroke="#10254a" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" fill="none">
        <path d="m76 128 10 6-10 6M124 128l-10 6 10 6"/>
        <path d="m89 159 11-10 11 10"/>
      </g>
      <path class="snow" d="M54 111C56 84 78 72 100 73c23-1 44 12 46 38q-8 8-17 0-9-10-20-3-11 8-22 0-12-8-19 2-7 7-14 1z" fill="var(--bozu-snow, #f4f9ff)" stroke="#b9cbe0" stroke-width="2.5" stroke-linejoin="round"/>
      <g fill="#ffb3a1"><circle cx="69" cy="147" r="7"/><circle cx="131" cy="147" r="7"/></g>
      <g>
        ${[[54, 308], [84, 310], [116, 310], [146, 308]].map(([x, y]) => `<path class="drip" d="M${x} ${y}q-5 7-5 10a5 5 0 0 0 10 0q0-3-5-10z"/>`).join("")}
      </g>
    </svg>`;

  class TeruTeruBozu extends HTMLElement {
    static observedAttributes = ["wind"];

    constructor() {
      super();
      this.attachShadow({ mode: "open" }).append(template.content.cloneNode(true));
      this.#swing();
    }

    connectedCallback() {
      if (this.hasAttribute("aria-hidden") || this.hasAttribute("role")) return;
      this.setAttribute("role", "img");
      if (!this.hasAttribute("aria-label")) this.setAttribute("aria-label", "Teru teru bozu");
    }

    attributeChangedCallback() { this.#swing(); }

    /** Wind speed in km/h. */
    get wind() {
      const value = parseFloat(this.getAttribute("wind"));
      return Number.isFinite(value) ? Math.max(0, value) : DEFAULT_WIND;
    }
    set wind(value) { this.setAttribute("wind", value); }

    /** Whether the doll is soaked by rain. */
    get wet() { return this.hasAttribute("wet"); }
    set wet(value) { this.toggleAttribute("wet", Boolean(value)); }

    /** Whether snow is piling up on the doll's head. */
    get snowy() { return this.hasAttribute("snowy"); }
    set snowy(value) { this.toggleAttribute("snowy", Boolean(value)); }

    // Calm air barely moves the doll; strong wind swings it wide and fast.
    #swing() {
      const svg = this.shadowRoot.querySelector("svg");
      const { style } = svg;
      svg.classList.toggle("gale", this.wind >= GALE_WIND);
      style.setProperty("--sway", `${Math.min(35, 2 + this.wind * 0.66).toFixed(1)}deg`);
      style.setProperty("--pace", `${Math.max(1.8, 5.5 - this.wind * 0.1).toFixed(1)}s`);
    }
  }

  customElements.define("teru-teru-bozu", TeruTeruBozu);
})();
