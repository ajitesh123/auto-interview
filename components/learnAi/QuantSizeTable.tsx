import {
  GGUF_MODELS,
  QUANTS,
  QUANT_CHECKED,
  QUANT_SOURCES,
  pplRisePct,
} from '@/data/learnAi/quantization'

// Server-rendered: real GGUF file sizes for three models, with llama.cpp bits per weight and
// the measured quality cost. Every value from data/learnAi/quantization.ts.

const th = 'px-4 py-3 font-medium'
const td = 'px-4 py-3 text-fg'

export default function QuantSizeTable() {
  return (
    <figure className="mt-6">
      <figcaption className="mb-3">
        <div className="text-body font-semibold text-fg">
          Real GGUF file sizes: a 70B model drops from {GGUF_MODELS[2].full.gb} GB to{' '}
          {GGUF_MODELS[2].sizesGB.Q4_K_M} GB at Q4_K_M
        </div>
        <div className="mt-1 text-caption text-fg-3">
          Sizes as listed on each Hugging Face page (GB). Bits per weight and quality cost measured
          by llama.cpp on Llama 3.1 / 3 8B.
        </div>
      </figcaption>
      <div
        role="region"
        // eslint-disable-next-line jsx-a11y/no-noninteractive-tabindex
        tabIndex={0}
        aria-label="GGUF file sizes by quant type for three models"
        className="overflow-x-auto rounded-2xl bg-surface ring-1 ring-border"
      >
        <table className="w-full min-w-[640px] text-left text-small tabular-nums">
          <thead className="bg-muted text-fg-2">
            <tr>
              <th scope="col" className={`sticky left-0 bg-muted ${th}`}>
                Quant
              </th>
              <th scope="col" className={th}>
                Bits / weight
              </th>
              <th scope="col" className={th}>
                Perplexity rise
              </th>
              {GGUF_MODELS.map((m) => (
                <th key={m.id} scope="col" className={th}>
                  <a
                    href={m.source.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-border-strong underline-offset-4 hover:decoration-fg"
                  >
                    {m.name.replace(' Instruct', '')}
                  </a>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            <tr className="border-t border-border">
              <th scope="row" className={`sticky left-0 bg-surface tabular-nums ${th} text-fg-2`}>
                16/32-bit
              </th>
              <td className={`${td} text-fg-2`}>16 / 32</td>
              <td className={`${td} text-fg-2`}>baseline</td>
              {GGUF_MODELS.map((m) => (
                <td key={m.id} className={`${td} text-fg-2`}>
                  {m.full.gb.toFixed(2)} <span className="text-caption">({m.full.label})</span>
                </td>
              ))}
            </tr>
            {QUANTS.map((q) => (
              <tr
                key={q.id}
                className={`border-t border-border ${q.id === 'Q4_K_M' ? 'bg-signal-tint' : ''}`}
              >
                <th
                  scope="row"
                  className={`sticky left-0 tabular-nums ${th} text-fg ${q.id === 'Q4_K_M' ? 'bg-signal-tint' : 'bg-surface'}`}
                >
                  {q.id}
                </th>
                <td className={td}>{q.bpw.toFixed(2)}</td>
                <td className={td}>
                  +{pplRisePct(q.dPpl)}%{q.imatrix ? '*' : ''}
                </td>
                {GGUF_MODELS.map((m) => (
                  <td key={m.id} className={td}>
                    {m.sizesGB[q.id].toFixed(2)}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2 flex flex-wrap justify-between gap-2 text-caption text-fg-3">
        <span>
          Sources:{' '}
          <a
            href={QUANT_SOURCES.quantize.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            llama.cpp quantize
          </a>{' '}
          (bits per weight),{' '}
          <a
            href={QUANT_SOURCES.perplexity.url}
            target="_blank"
            rel="noopener noreferrer"
            className="underline underline-offset-4"
          >
            perplexity scoreboard
          </a>{' '}
          (rise vs F16; *with importance matrix), model links (file sizes). Checked {QUANT_CHECKED}.
        </span>
        <span className="md:hidden">Swipe →</span>
      </p>
    </figure>
  )
}
