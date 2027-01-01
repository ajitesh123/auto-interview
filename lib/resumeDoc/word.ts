import type { Block, Design, Run } from './model'

/** The same blocks as an editable Word file. `size` is the type size the PDF settled on. */
export async function wordBlob(blocks: Block[], d: Design, size: number): Promise<Blob> {
  const {
    AlignmentType, BorderStyle, Document, ExternalHyperlink, LevelFormat, LineRuleType, ShadingType, Packer, Paragraph, TabStopType, TextRun,
  } = await import('docx') // prettier-ignore
  const hp = (pt: number) => Math.round(pt * 2)
  const tw = (pt: number) => Math.round(pt * 20)
  const margin = size < 9.5 ? 34 : 40
  const inner = 595.28 - margin * 2
  const col = (c: string) => c.replace('#', '')
  const runs = (r: Run[], s = size, color = '141414') =>
    r.map((x) => new TextRun({ text: x.t, bold: !!x.b, size: hp(s), font: d.wordFont, color }))
  const head = d.band ? col(d.onBand ?? '#141414') : undefined
  const shade = d.band
    ? { shading: { type: ShadingType.CLEAR, color: 'auto', fill: col(d.band) } }
    : {}
  const align = d.align === 'center' ? AlignmentType.CENTER : AlignmentType.LEFT
  const children = blocks.map((b, i) => {
    if (b.k === 'name')
      return new Paragraph({
        alignment: align,
        ...shade,
        spacing: { after: tw(2), line: tw(size * 2.5), lineRule: LineRuleType.EXACT },
        children: runs([{ t: b.t, b: true }], size * 2.05, head ?? col(d.accent)),
      })
    if (b.k === 'headline')
      return new Paragraph({
        alignment: align,
        ...shade,
        children: runs([{ t: b.t }], size * 1.05, head ?? '404040'),
      })
    if (b.k === 'contact')
      return new Paragraph({
        alignment: align,
        ...shade,
        children: b.parts.flatMap((p, j) => {
          const t = runs([{ t: p.t }], size * 0.95, head ?? '404040')
          return [
            ...(j ? runs([{ t: '  |  ' }], size * 0.95, head ?? '404040') : []),
            ...(p.href ? [new ExternalHyperlink({ link: p.href, children: t })] : t),
          ]
        }),
      })
    if (b.k === 'h')
      return new Paragraph({
        keepNext: true,
        spacing: { before: tw(size * 0.7 * d.gap), after: tw(size * 0.2) },
        border:
          d.rule === 'none'
            ? undefined
            : {
                bottom: {
                  style: BorderStyle.SINGLE,
                  size: 5,
                  space: 1,
                  color: d.rule === 'accent' ? col(d.accent) : '8A8A8A',
                },
              },
        children: runs(
          [{ t: d.caps ? b.t.toUpperCase() : b.t, b: true }],
          size * 1.12,
          col(d.accent)
        ),
      })
    if (b.k === 'row')
      return new Paragraph({
        keepNext: blocks[i + 1]?.k === 'bullet',
        tabStops: [{ type: TabStopType.RIGHT, position: tw(inner) }],
        spacing: { before: blocks[i - 1]?.k === 'bullet' ? tw(size * 0.35 * d.gap) : 0 },
        children: [
          ...runs(b.left),
          ...(b.right
            ? [
                new TextRun({
                  text: `\t${b.right}`,
                  size: hp(size),
                  font: d.wordFont,
                  color: '404040',
                }),
              ]
            : []),
        ],
      })
    if (b.k === 'bullet')
      return new Paragraph({ numbering: { reference: 'b', level: 0 }, children: runs(b.runs) })
    return new Paragraph({ children: runs(b.runs) })
  })
  const doc = new Document({
    creator: 'Auto Interview AI',
    // a fixed line height keeps the Word file to the same number of pages as the PDF
    styles: {
      default: {
        document: {
          paragraph: { spacing: { line: tw(size * 1.27), lineRule: LineRuleType.EXACT } },
        },
      },
    },
    numbering: {
      config: [
        {
          reference: 'b',
          levels: [
            {
              level: 0,
              format: LevelFormat.BULLET,
              text: '•',
              alignment: AlignmentType.LEFT,
              style: { paragraph: { indent: { left: tw(size * 1.15), hanging: tw(size * 0.9) } } },
            },
          ],
        },
      ],
    },
    sections: [
      {
        properties: {
          page: {
            size: { width: 11906, height: 16838 },
            margin: { top: tw(34), bottom: tw(30), left: tw(margin), right: tw(margin) },
          },
        },
        children,
      },
    ],
  })
  return Packer.toBlob(doc)
}
