# Rank check on Bing, Brave and DuckDuckGo (browser pane)

Baseline written 28 Dec 2026: `docs/research/2026-12-28-other-engines-baseline.md`.
Query list: `queries-2026-12-28.txt` (one `intent<TAB>query` per line; lines starting with `#` are comments).
Copy it to `queries-YYYY-MM-DD.txt` when you change the list, so old baselines stay comparable.

How it works: open ONE tab in the built-in browser on the engine's own site, then run the snippet with the
javascript tool. It fetches the result pages from that same origin (same cookies as a person searching),
parses them with DOMParser, and keeps our position in the top ~50 plus the first results for each query.
It waits 2 to 4 seconds between requests. It never clicks results or ads, signs in nowhere, and stops at the
first sign of a captcha or block. If an engine blocks you: stop using it for the day and write that down;
never try to get around a captcha.

## Rules learnt on 28 Dec 2026

- Bing: a plain `/search?q=...` fetched from script returns junk (only the first word is searched). Add
  `FORM=QBRE` on page 1 and `FORM=PERE`, `PERE1`, `PERE2`, `PERE3` with `first=11/21/31/41` on later pages.
  Results are `#b_results li.b_algo`; the real URL is the base64 `u=a1...` parameter of the bing.com/ck link
  (the `cite` text is shortened with "›"). Bing shows 7 to 10 organic results a page, so 5 pages is about
  40 to 46 results, not exactly 50. Bing results also vary a little from one request to the next.
- Brave and DuckDuckGo: see the notes in the baseline doc for what worked and whether they blocked us.

## Snippet (Bing). Open https://www.bing.com/?setlang=en-IN&cc=IN first

```js
// 1. paste the query list (intent<TAB>query per line) between the backticks
window.__Q = `brand	autointerviewai
resume	free resume builder`
  .split('\n')
  .filter((l) => l && !l.startsWith('#'))
  .map((l) => {
    const [i, q] = l.split('\t')
    return { i, q }
  })

const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const realUrl = (li) => {
  let u = li.querySelector('h2 a')?.getAttribute('href') || ''
  try {
    const p = new URL(u, location.origin).searchParams.get('u')
    if (p && p.startsWith('a1')) {
      let b = p.slice(2).replace(/-/g, '+').replace(/_/g, '/')
      while (b.length % 4) b += '='
      u = atob(b)
    }
  } catch (e) {}
  return /^https?:/.test(u) ? u : li.querySelector('cite')?.innerText || u
}

window.__out = {}
;(async () => {
  for (const { i, q } of window.__Q) {
    const res = { q, i, items: [], pos: null, url: null, err: null }
    for (const [n, first] of [1, 11, 21, 31, 41].entries()) {
      const form = n === 0 ? 'QBRE' : 'PERE' + (n > 1 ? n - 1 : '')
      const r = await fetch(
        `/search?q=${encodeURIComponent(q)}${n ? '&first=' + first : ''}&FORM=${form}&setlang=en-IN&cc=IN`
      )
      const t = await r.text()
      if (r.status !== 200 || (/captcha/i.test(t) && !/b_algo/.test(t))) {
        res.err = 'blocked ' + r.status
        break
      }
      const d = new DOMParser().parseFromString(t, 'text/html')
      const lis = [...d.querySelectorAll('#b_results li.b_algo')]
      if (!lis.length) break
      for (const li of lis) {
        const u = realUrl(li)
        if (!res.items.some((x) => x.u === u))
          res.items.push({ u, t: li.querySelector('h2')?.innerText })
      }
      const k = res.items.findIndex((x) => /autointerviewai\.com/.test(x.u))
      if (k >= 0) {
        res.pos = k + 1
        res.url = res.items[k].u
        break
      }
      await sleep(2000 + Math.random() * 2000)
    }
    window.__out[q] = res
    if (res.err) break // stop at the first block
    await sleep(2000 + Math.random() * 2000)
  }
  window.__done = true
})()
;('started')
```

Then, every few minutes, read the results (copy them into the dated baseline doc):

```js
;[
  window.__done,
  Object.values(window.__out).map((r) =>
    [
      r.i,
      r.q,
      r.pos ?? '-',
      r.url ?? '',
      r.items
        .slice(0, 3)
        .map((x) => new URL(x.u).hostname)
        .join(' | '),
      r.err ?? '',
    ].join('\t')
  ),
]
```

## Brave and DuckDuckGo

Same loop, different fetch and selectors (open the engine's own page in the same tab first; a script started
on one origin stops when the tab navigates, so run the engines one after another):

- Brave (https://search.brave.com/): `fetch('/search?q=' + encodeURIComponent(q) + '&source=web' + (page ? '&offset=' + page : ''))`,
  page = 0, 1, 2 (about 20 web results a page). Results: `.snippet[data-type="web"]`; links are hashed
  `/go/v1/...` redirects, so read the `cite` text (`https://host › path › words`) for the domain. On 28 Dec 2026
  Brave answered HTTP 429 after 7 requests at 3 to 4.5 s spacing: page 1 only, one query a minute at most, and
  stop at the first 429.
- DuckDuckGo (https://html.duckduckgo.com/html/?q=...&kl=in-en): results `.result.web-result`, URL in
  `.result__url`. On 28 Dec 2026 the second request got a bot challenge (HTTP 202, "select all squares
  containing a duck"). Do not solve it; skip DDG and use Bing as the proxy (DDG's web results come mostly from Bing).
