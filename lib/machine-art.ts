/** The drawings of the machines, the same as in the program. */
export const MACHINE_ART = {
  water:
    '<path class="f" d="M13 29h38v11H13z"/><path d="M9 6v38M55 6v38M13 29h38M9 40h46M5 44h8M51 44h8"/><path class="thin" d="M18 22v7M25 22v7M32 22v7M39 22v7M46 22v7"/><path class="f" d="M17 5c3 4 4.5 6 4.5 8.5a4.5 4.5 0 0 1-9 0C12.5 11 14 9 17 5z"/><path d="M17 5c3 4 4.5 6 4.5 8.5a4.5 4.5 0 0 1-9 0C12.5 11 14 9 17 5z"/><path class="mv" stroke-dasharray="7 5" d="M26 14h25"/>',
  air:
    '<path class="f" d="M13 29h38v11H13z"/><path d="M9 6v38M55 6v38M13 29h38M9 40h46M5 44h8M51 44h8"/><path class="thin" d="M18 22v7M25 22v7M32 22v7M39 22v7M46 22v7"/><path class="mv" d="M14 11h23a4 4 0 1 0-4-4M14 17h31a3.5 3.5 0 1 0-3.5-3.5"/>',
  rapier:
    '<path class="f" d="M13 29h38v11H13z"/><path d="M9 6v38M55 6v38M13 29h38M9 40h46M5 44h8M51 44h8"/><path class="thin" d="M18 22v7M25 22v7M32 22v7M39 22v7M46 22v7"/><path class="mv" d="M13 14h14M23 9.5l5 4.5-5 4.5"/><path class="mv bk" d="M51 14H37M41 9.5 36 14l5 4.5"/>',
  jacquard:
    '<path class="f" d="M13 29h38v11H13z"/><path d="M9 6v38M55 6v38M13 29h38M9 40h46M5 44h8M51 44h8"/><path class="f" d="M14 3h36v8H14z"/><path d="M14 3h36v8H14zM20 7h.1M26 7h.1M32 7h.1M38 7h.1M44 7h.1"/><path class="thin" d="M19 11l2 18M26 11l1.5 18M32 11v18M38 11l-1.5 18M45 11l-2 18"/>',
  power:
    '<path class="f" d="M13 29h38v11H13z"/><path d="M9 6v38M55 6v38M13 29h38M9 40h46M5 44h8M51 44h8"/><path class="thin" d="M18 22v7M25 22v7M32 22v7M39 22v7M46 22v7"/><g class="mv"><path class="f" d="M17 14c7-7 23-7 30 0-7 7-23 7-30 0z"/><path d="M17 14c7-7 23-7 30 0-7 7-23 7-30 0zM27 14h10"/></g>',
  warping:
    '<path class="f" d="M37 12h16v24H37z"/><path d="M34 5v38M56 5v38M34 12h22M34 36h22M30 24h4M56 24h4M42 12v24M48 12v24"/><path class="thin mv" d="M6 7l28 9M6 18l28 3M6 30l28-3M6 41l28-9"/><path d="M5 7h.1M5 18h.1M5 30h.1M5 41h.1" style="stroke-width:5"/>',
  tfo:
    '<path class="f" d="M15 16h8l5 20H10zM41 16h8l5 20H36z"/><path d="M15 16h8l5 20H10zM41 16h8l5 20H36zM6 42h52M19 36v6M45 36v6"/><path class="mv thin" d="M19 16c0-5 13-3 13-11M45 16c0-5-13-3-13-11"/><path d="M29 5h6"/>',
}

/** The icons of the program. */
export const ICONS: Record<string, { line: string; fill?: string }> = {
  home: { line: 'M2.5 17V8l5 3.2V8l5 3.2V3H16v14zM2 17h16', fill: 'M5 13h8v4H5z' },
  grid: { line: 'M3.5 2.5v15M16.5 2.5v15M3.5 5.5h13M7 5.5V10M10 5.5V10M13 5.5V10M3.5 10h13M3.5 14.5h13', fill: 'M3.5 10h13v4.5h-13z' },
  pen: { line: 'M10.5 3.5h-7v13h13v-7M8 12l.7-2.8L15.5 2.4l2.1 2.1-6.8 6.8z', fill: 'M3.5 13h13v3.5h-13z' },
  cone: { line: 'M8.2 2.5h3.6L14.6 14H5.4zM3.5 17h13M7.3 6.5l5.7 1.6', fill: 'M6.5 9.5l6.9 1.9.8 2.6H5.4z' },
  roll: { line: 'M4.5 2.5v15M15.5 2.5v15M1.5 10h3M15.5 10h3M4.5 5.5h11M4.5 14.5h11M8 5.5v9M12 5.5v9', fill: 'M4.5 5.5h11v9h-11z' },
  cloth: { line: 'M3 5.5a2.5 2.5 0 0 1 5 0V17h9.5V5.5A2.5 2.5 0 0 0 15 3H5.5M3 5.5V8h5', fill: 'M8 10.5h9.5V17H8z' },
  bill: { line: 'M4.5 2.5h11v15L12.8 16 10 17.5 7.2 16l-2.7 1.5zM7.5 5.3h5M7.5 7.8h5M8 5.3c4.2 0 4.2 4.8 0 4.8l3.7 3.4', fill: 'M4.5 13h11v4.5L12.8 16 10 17.5 7.2 16l-2.7 1.5z' },
  book: { line: 'M4 2.5h12v15H4zM8 2.5v15M10.7 6.5h2.8M10.7 9.5h2.8', fill: 'M4 2.5h4v15H4z' },
  people: { line: 'M7 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM1.5 17v-1.5A4.5 4.5 0 0 1 6 11h2a4.5 4.5 0 0 1 4.5 4.5V17zM13 3.4a3 3 0 0 1 0 5.2M14.8 11.3a4.5 4.5 0 0 1 3.7 4.2V17', fill: 'M1.5 17v-1.5A4.5 4.5 0 0 1 6 11h2a4.5 4.5 0 0 1 4.5 4.5V17z' },
  truck: { line: 'M1.5 4.5h10V14h-10zM11.5 8h3.8l3.2 3v3h-7M5.5 17a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4zM14.5 17a1.7 1.7 0 1 0 0-3.4 1.7 1.7 0 0 0 0 3.4z', fill: 'M1.5 9h10v5h-10z' },
  coin: { line: 'M2 4.5h16v11H2zM12.7 10a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 0 1 5.4 0M4.8 10h.1M15.1 10h.1', fill: 'M12.7 10a2.7 2.7 0 1 1-5.4 0 2.7 2.7 0 0 1 5.4 0' },
  check: { line: 'm4 10.5 4 4 8-9' },
  minus: { line: 'M4 10h12' },
  plus: { line: 'M10 4v12M4 10h12' },
};
