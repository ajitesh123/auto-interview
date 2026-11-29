'use client'

import { useId, useState } from 'react'
import {
  CONTEXTS,
  GGUF_MODELS,
  GIB,
  HEADROOM_GB,
  KV_TYPES,
  QUANTS,
  bestQuant,
  fit,
  kvCacheGB,
  pplRisePct,
  weightsFromParams,
  type KvTypeId,
  type QuantId,
} from '@/data/learnAi/quantization'

// "Will it fit?" for a quantized (GGUF) model. No AI, no network: arithmetic in the browser.
// Memory = weights (the real Hugging Face file size for presets, params × bits per weight / 8 for
// custom) + KV cache (2 × layers × KV heads × head dim × bytes × tokens). Data and sources:
// data/learnAi/quantization.ts.

const fmt = (n: number) => n.toLocaleString('en-US', { maximumFractionDigits: 2 })

const fieldCls =
  'mt-1.5 h-11 w-full rounded-lg bg-surface px-3 text-body tabular-nums text-fg ring-1 ring-inset ring-border-strong focus:outline-none focus-visible:ring-2 focus-visible:ring-signal-strong'

const pill = (on: boolean) =>
  `h-10 whitespace-nowrap rounded-full px-3 text-small font-semibold ring-1 ring-inset transition-colors duration-fast ${
    on ? 'bg-ink text-ink-fg ring-ink' : 'bg-surface text-fg ring-border-strong hover:bg-muted'
  }`

const PRESETS = GGUF_MODELS.filter((m) => m.arch)

export default function QuantFitCalculator() {
  const id = useId()
  const [modelId, setModelId] = useState<string>('llama-3.1-8b')
  const [quant, setQuant] = useState<QuantId>('Q4_K_M')
  const [ctx, setCtx] = useState<number>(4096)
  const [kvType, setKvType] = useState<KvTypeId>('f16')
  const [mem, setMem] = useState('16')
  // custom model fields
  const [params, setParams] = useState('14')
  const [layers, setLayers] = useState('40')
  const [kvHeads, setKvHeads] = useState('8')
  const [headDim, setHeadDim] = useState('128')

  const preset = PRESETS.find((m) => m.id === modelId)
  const custom = !preset
  const q = QUANTS.find((x) => x.id === quant) ?? QUANTS[3]
  const kvBytes = KV_TYPES.find((k) => k.id === kvType)?.bytes ?? 2
  // Your system shows GiB; file sizes are GB (10^9 bytes), so convert before comparing.
  const memIn = Number(mem)
  const memGB = memIn * GIB

  const arch = preset?.arch ?? {
    layers: Number(layers),
    kvHeads: Number(kvHeads),
    headDim: Number(headDim),
  }
  const p = Number(params)
  const valid =
    memGB > 0 && arch.layers > 0 && arch.kvHeads > 0 && arch.headDim > 0 && (custom ? p > 0 : true)

  const weights = preset ? preset.sizesGB[quant] : valid ? weightsFromParams(p, q.bpw) : 0
  const kv = valid ? kvCacheGB(arch, ctx, kvBytes) : 0
  const res = fit(weights, kv, memGB)
  const best = preset ? bestQuant(preset, ctx, kvBytes, memGB) : null

  // Bar shares, against whichever is larger: your memory or what the model needs.
  const scale = Math.max(memGB, res.total) || 1
  const wPct = (weights / scale) * 100
  const kPct = (kv / scale) * 100
  const memPct = (memGB / scale) * 100

  const verdictCls =
    res.verdict === 'fits'
      ? 'bg-success-soft text-success-strong'
      : res.verdict === 'tight'
        ? 'bg-warn-soft text-warn'
        : 'bg-danger-soft text-danger'
  const verdictText =
    res.verdict === 'fits' ? 'Fits' : res.verdict === 'tight' ? 'Tight' : 'Does not fit'

  return (
    <div className="rounded-xl border border-border bg-surface p-5 md:p-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block text-small font-medium text-fg" htmlFor={`${id}-m`}>
          Model
          <select
            id={`${id}-m`}
            value={modelId}
            onChange={(e) => setModelId(e.target.value)}
            className={fieldCls}
          >
            {PRESETS.map((m) => (
              <option key={m.id} value={m.id}>
                {m.name}
              </option>
            ))}
            <option value="custom">Custom: numbers from any config.json</option>
          </select>
        </label>
        <label className="block text-small font-medium text-fg" htmlFor={`${id}-r`}>
          Your memory as your system shows it (GB)
          <input
            id={`${id}-r`}
            type="number"
            inputMode="decimal"
            min={0}
            step="any"
            value={mem}
            onChange={(e) => setMem(e.target.value)}
            className={fieldCls}
          />
        </label>

        {custom && (
          <div className="grid grid-cols-1 gap-4 rounded-lg bg-muted p-4 min-[420px]:grid-cols-2 sm:col-span-2 md:grid-cols-4">
            {(
              [
                ['Parameters (billions)', params, setParams, 'p'],
                ['num_hidden_layers', layers, setLayers, 'l'],
                ['num_key_value_heads', kvHeads, setKvHeads, 'k'],
                ['head_dim', headDim, setHeadDim, 'h'],
              ] as const
            ).map(([label, val, set, key]) => (
              <label
                key={key}
                className="block min-w-0 text-caption font-medium text-fg"
                htmlFor={`${id}-${key}`}
              >
                <span className={key === 'p' ? '' : 'break-all font-mono'}>{label}</span>
                <input
                  id={`${id}-${key}`}
                  type="number"
                  inputMode="decimal"
                  min={0}
                  step="any"
                  value={val}
                  onChange={(e) => set(e.target.value)}
                  className={fieldCls}
                />
              </label>
            ))}
            <p className="text-caption text-fg-2 min-[420px]:col-span-2 md:col-span-4">
              Open the model&rsquo;s <span className="font-mono">config.json</span> on Hugging Face.
              No <span className="font-mono">head_dim</span>? Use hidden_size ÷ num_attention_heads.
              Weights here are estimated from parameters × bits per weight; sliding-window or
              latent-attention models (Gemma, DeepSeek) need less KV cache than this; real files can
              differ by a few percent.
            </p>
          </div>
        )}

        <fieldset className="min-w-0 sm:col-span-2">
          <legend className="text-small font-medium text-fg">
            Quant type (the file you download)
          </legend>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {QUANTS.map((x) => (
              <button
                key={x.id}
                type="button"
                aria-pressed={quant === x.id}
                onClick={() => setQuant(x.id)}
                className={`${pill(quant === x.id)} font-mono`}
              >
                {x.id}
              </button>
            ))}
          </div>
        </fieldset>

        <fieldset className="min-w-0">
          <legend className="text-small font-medium text-fg">Context length (tokens)</legend>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {CONTEXTS.map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={ctx === c}
                onClick={() => setCtx(c)}
                className={pill(ctx === c)}
              >
                {c >= 1024 ? `${c / 1024}K` : c}
              </button>
            ))}
          </div>
          <p className="mt-1 text-caption text-fg-3">
            Ollama&rsquo;s default: 4K under 24 GiB VRAM, 32K up to 48 GiB, 256K above.
          </p>
        </fieldset>
        <fieldset className="min-w-0">
          <legend className="text-small font-medium text-fg">KV cache type</legend>
          <div className="mt-1.5 flex flex-wrap gap-2">
            {KV_TYPES.map((k) => (
              <button
                key={k.id}
                type="button"
                aria-pressed={kvType === k.id}
                onClick={() => setKvType(k.id)}
                className={pill(kvType === k.id)}
              >
                {k.label}
              </button>
            ))}
          </div>
          <p className="mt-1 text-caption text-fg-3">q8_0 and q4_0 need Flash Attention on.</p>
        </fieldset>
      </div>

      <div className="mt-6 border-t border-border pt-5">
        <p className="sr-only" aria-live="polite">
          {valid
            ? `${verdictText}: needs ${fmt(res.total)} GB of ${fmt(memGB)} GB (${fmt(memIn)} GiB).`
            : 'Enter numbers above zero.'}
        </p>
        {valid ? (
          <>
            <div className="flex flex-wrap items-baseline justify-between gap-3">
              <div>
                <div className="text-small text-fg-2">Needs about</div>
                <div className="text-h2 font-semibold tabular-nums text-fg">
                  {fmt(res.total)} GB
                  <span className="ml-2 text-body font-normal text-fg-2">
                    of {fmt(memIn)} GiB ({fmt(memGB)} GB)
                  </span>
                </div>
              </div>
              <span
                className={`inline-flex h-8 items-center rounded-full px-3 text-small font-semibold ${verdictCls}`}
              >
                {verdictText}
                {res.verdict !== 'no'
                  ? ` · ${fmt(res.left)} GB left`
                  : ` · ${fmt(-res.left)} GB short`}
              </span>
            </div>

            {/* Stacked bar: weights + KV cache against your memory (the marker). */}
            <div className="relative mt-4" aria-hidden="true">
              <div className="flex h-4 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-viz-s3 transition-[width] duration-slow ease-out motion-reduce:transition-none"
                  style={{ width: `${wPct}%` }}
                />
                <div
                  className="h-full bg-viz-s1 transition-[width] duration-slow ease-out motion-reduce:transition-none"
                  style={{ width: `${kPct}%` }}
                />
              </div>
              <div
                className="absolute -top-1 h-6 w-0.5 bg-ink transition-[left] duration-slow ease-out motion-reduce:transition-none"
                style={{ left: `calc(${Math.min(memPct, 100)}% - 1px)` }}
              />
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div>
                <dt className="flex items-center gap-1.5 text-caption text-fg-2">
                  <span className="inline-block h-2.5 w-2.5 rounded-sm bg-viz-s3" />
                  Weights
                </dt>
                <dd className="mt-0.5 text-body-lg font-semibold tabular-nums text-fg">
                  {fmt(weights)} GB
                </dd>
                <dd className="text-caption text-fg-3">
                  {preset ? 'real file size' : `${fmt(p)}B × ${q.bpw} bits ÷ 8`}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-caption text-fg-2">
                  <span className="inline-block h-2.5 w-2.5 rounded-sm bg-viz-s1" />
                  KV cache
                </dt>
                <dd className="mt-0.5 text-body-lg font-semibold tabular-nums text-fg">
                  {fmt(kv)} GB
                </dd>
                <dd className="text-caption text-fg-3">
                  {ctx.toLocaleString('en-US')} tokens, {kvType}
                </dd>
              </div>
              <div>
                <dt className="flex items-center gap-1.5 text-caption text-fg-2">
                  <span className="inline-block h-2.5 w-0.5 bg-ink" />
                  Your memory
                </dt>
                <dd className="mt-0.5 text-body-lg font-semibold tabular-nums text-fg">
                  {fmt(memIn)} GiB
                </dd>
                <dd className="text-caption text-fg-3">
                  = {fmt(memGB)} GB · keep {HEADROOM_GB} GB free
                </dd>
              </div>
              <div>
                <dt className="text-caption text-fg-2">Quality cost of {q.id}</dt>
                <dd className="mt-0.5 text-body-lg font-semibold tabular-nums text-fg">
                  +{pplRisePct(q.dPpl)}%
                </dd>
                <dd className="text-caption text-fg-3">perplexity vs F16, Llama 3 8B</dd>
              </div>
            </dl>

            <p className="mt-5 rounded-lg bg-muted px-4 py-3 text-small leading-relaxed text-fg">
              {res.verdict === 'fits' && (
                <>
                  <strong>This fits.</strong> {fmt(res.left)} GB stays free for your apps and the
                  runtime.
                </>
              )}
              {res.verdict === 'tight' && (
                <>
                  <strong>Tight.</strong> It squeezes in with {fmt(res.left)} GB spare, less than
                  the {HEADROOM_GB} GB margin. Expect slowdowns or a load error; pick one step
                  smaller or a shorter context.
                </>
              )}
              {res.verdict === 'no' && (
                <>
                  <strong>Too big</strong> by {fmt(-res.left)} GB.{' '}
                  {kv > weights * 0.5 && kvType === 'f16'
                    ? 'The KV cache is a big share: try a shorter context or a q8_0 KV cache before a smaller file.'
                    : 'Try a smaller quant or a smaller model. Tools can split a model between GPU and RAM, but the RAM part runs much slower.'}
                </>
              )}{' '}
              {preset &&
                (best ? (
                  best !== quant && (
                    <>
                      Best file for {fmt(memIn)} GiB at this context:{' '}
                      <button
                        type="button"
                        onClick={() => setQuant(best)}
                        className="inline-flex min-h-10 items-center px-1 font-mono font-semibold text-signal-strong underline underline-offset-4"
                      >
                        {best}
                      </button>
                      .
                    </>
                  )
                ) : (
                  <>No file of this model fits {fmt(memIn)} GiB at this context.</>
                ))}
            </p>
          </>
        ) : (
          <p className="text-small text-fg-2">
            Enter your memory and the model numbers, all above zero.
          </p>
        )}
        <p className="mt-4 text-caption leading-relaxed text-fg-3">
          File sizes are GB (10^9 bytes); the memory your system shows is GiB, about 7% more, so we
          convert it. On a Mac, macOS keeps part of unified memory for itself, so the GPU can use
          less than the total. Splitting a model between GPU and RAM works but runs slower.
        </p>
      </div>
    </div>
  )
}
