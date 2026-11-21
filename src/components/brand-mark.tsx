// Brand mark - "KV" logo with opacity effects
export function BrandMark(props: React.ComponentProps<"svg">) {
  return (
    <svg
      width="300"
      height="200"
      viewBox="0 0 300 200"
      xmlns="http://www.w3.org/2000/svg"
      {...props}
    >
      <defs>
        <style>
          {`
            .kv-mark-base {
              font-family: var(--font-vt323), monospace;
              font-size: 170px;
              fill: rgba(150, 150, 150, 1);
            }
            .kv-mark-highlight {
              font-family: var(--font-vt323), monospace;
              font-size: 170px;
              fill: rgba(190, 190, 190, 0.4);
            }
          `}
        </style>
      </defs>
      <text x="150" y="144" textAnchor="middle">
        <tspan className="kv-mark-base">K</tspan>
        <tspan className="kv-mark-highlight">V</tspan>
      </text>
    </svg>
  );
}

export function getMarkSVG() {
  // "KV" brand mark - design with opacity effects
  return `<svg width="300" height="200" viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg">
    <style>
      @import url('https://fonts.googleapis.com/css2?family=VT323&amp;display=swap');
      .kv-mark-base { font-family: 'VT323', monospace; font-size: 170px; fill: rgba(150, 150, 150, 1); }
       .kv-mark-highlight { font-family: 'VT323', monospace; font-size: 170px; fill: rgba(190, 190, 190, 0.4); }
    </style>
     <text x="150" y="144" text-anchor="middle">
       <tspan class="kv-mark-base">K</tspan>
       <tspan class="kv-mark-highlight">V</tspan>
     </text>
  </svg>`;
}
