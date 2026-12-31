/** 5x7 pixel glyphs, square-cornered like the CHIP-8's. Add a letter here if the name needs it. */
const GLYPHS: Record<string, string[]> = {
  S: ['#####', '#....', '#....', '#####', '....#', '....#', '#####'],
  A: ['#####', '#...#', '#...#', '#####', '#...#', '#...#', '#...#'],
  M: ['#...#', '##.##', '#####', '#.#.#', '#...#', '#...#', '#...#'],
  V: ['#...#', '#...#', '#...#', '#...#', '##.##', '.###.', '..#..'],
  U: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '#####'],
  ' ': ['..', '..', '..', '..', '..', '..', '..'],
};

/** Text as one SVG path on a grid of 1-unit pixels, 7 high, with a 1-unit gap between letters. */
export function blockText(text: string): { width: number; height: number; d: string } {
  const glyphs = [...text.toUpperCase()].map((c) => {
    const g = GLYPHS[c];
    if (!g) throw new Error(`blockText: no glyph for "${c}"`);
    return g;
  });
  const rows = Array.from({ length: 7 }, (_, y) => glyphs.map((g) => g[y]).join('.'));
  const d = rows
    .flatMap((row, y) =>
      // One rectangle per run of filled pixels
      [...row.matchAll(/#+/g)].map((m) => `M${m.index} ${y}h${m[0].length}v1h-${m[0].length}z`),
    )
    .join('');
  return { width: rows[0]!.length, height: 7, d };
}
