'use client'

import React, { useState, useEffect, useRef } from 'react'

interface ObjectionScenario {
  id: string
  title: string
  buyerPersona: string
  difficulty: 'Moderate' | 'Hard' | 'Extreme'
  prompt: string
  context: string
  benchmarkResponse: string
  frameworkTip: string
  keywordsToInclude: string[]
  fillerWordsToAvoid: string[]
}

const SCENARIOS: ObjectionScenario[] = [
  {
    id: 'competitor-lock',
    title: 'Competitor Lock-In',
    buyerPersona: 'VP of Engineering / Sales Leader',
    difficulty: 'Hard',
    prompt:
      '"Look, we signed an annual enterprise contract with our incumbent vendor six months ago and we\'re completely satisfied. There\'s zero reason for us to switch right now."',
    context:
      'The prospect feels committed and fears the switching cost of new software. They want to shut down the cold call immediately.',
    benchmarkResponse:
      '"Totally respect that, Sarah—they run a solid platform and most teams we work with were actually using them before talking with us. We\'re definitely not asking you to rip and replace anything today. The main reason VP of Sales chat with us mid-contract is to benchmark their call connect rates and turn-taking latency before renewal season. Out of curiosity, when you look at your team\'s outbound dials, are reps experiencing any awkward audio lag?"',
    frameworkTip:
      'A.D.D. Framework: Acknowledge & Validate vendor choice -> Deflect away from rip-and-replace -> Differentiate on specific workflow friction.',
    keywordsToInclude: [
      'respect',
      'rip and replace',
      'benchmark',
      'renewal',
      'latency',
      'connect rate',
    ],
    fillerWordsToAvoid: [
      'um',
      'uh',
      'honestly',
      'cheap',
      'better than them',
      'sorry to bother you',
    ],
  },
  {
    id: 'brush-off-email',
    title: 'The "Send Me An Email" Brush-Off',
    buyerPersona: 'Head of Operations / Director',
    difficulty: 'Moderate',
    prompt:
      '"I\'m jumping between back-to-back meetings right now. Just email me your deck and one-pager, and I\'ll take a look when I get a chance."',
    context: 'A polite brush-off designed to get off the phone..',
    benchmarkResponse:
      '"I\'d be happy to shoot over our 1-pager, John. But to make sure I don\'t clutter your inbox with irrelevant slides—we have separate playbooks for outbound SDR ramp and inbound qualification. Which of those two is a higher priority for your revenue team this quarter?"',
    frameworkTip:
      'Agree to the request, then immediately ask a qualifying binary question to earn conversational permission.',
    keywordsToInclude: ['happy to', 'clutter', 'irrelevant', 'priority', 'quarter', 'specific'],
    fillerWordsToAvoid: ['just checking in', 'touching base', 'can i have 15 minutes', 'please'],
  },
  {
    id: 'budget-freeze',
    title: 'Quarterly Budget Freeze',
    buyerPersona: 'Chief Financial Officer / RevOps Lead',
    difficulty: 'Hard',
    prompt:
      '"We\'re on a complete software and hiring budget freeze until next fiscal year. We literally have zero discretionary dollars allocated right now."',
    context:
      'The prospect is using macro-economic budget constraints as a defensive shield before discovering the ROI proposition.',
    benchmarkResponse:
      "\"Completely understand, Mark—with macroeconomic headwinds right now, virtually every CFO has strict budget caps in place. That's actually why we reached out: our customers aren't taking on new CapEx budget—they're consolidating 3 separate telephony and coaching tools into one, saving $38k in operating costs within 60 days. If we could show you a cash-flow positive model that pays for itself in month one, would you be open to seeing a 5-minute math breakdown?\"",
    frameworkTip: 'Reframe cost from an expense to an immediate cash-flow consolidation lever.',
    keywordsToInclude: [
      'completely understand',
      'consolidate',
      'operating cost',
      'cash-flow',
      'pays for itself',
      'math breakdown',
    ],
    fillerWordsToAvoid: ['discount', 'special price', 'cheap', 'free trial', 'please consider'],
  },
  {
    id: 'not-interested',
    title: 'Immediate Reflex "Not Interested"',
    buyerPersona: 'Senior Executive / Busy Founder',
    difficulty: 'Extreme',
    prompt: '"Not interested. Please take me off your call list."',
    context:
      'The prospect has reacted to your opening pattern with a knee-jerk reflex rejection within the first 6 seconds.',
    benchmarkResponse:
      '"Fair enough, Alex. Totally get that I caught you completely out of the blue. Before I hang up, is it that you\'re not interested because your outbound dials are already converting above 8%, or are you just swamped with back-to-back calls right now?"',
    frameworkTip:
      'Disarm with a calm "Fair enough" and give them an easy out between a positive performance benchmark and bad timing.',
    keywordsToInclude: ['fair enough', 'out of the blue', 'converting', 'swamped', 'timing'],
    fillerWordsToAvoid: ['wait', 'give me 30 seconds', 'why not', 'are you sure'],
  },
]

export default function ColdCallSimulator() {
  const [selectedScenario, setSelectedScenario] = useState<ObjectionScenario>(SCENARIOS[0])
  const [userResponse, setUserResponse] = useState('')
  const [isListening, setIsListening] = useState(false)
  const [speechSupported, setSpeechSupported] = useState(true)
  const [score, setScore] = useState<number | null>(null)
  const [scoreDetails, setScoreDetails] = useState<{
    disarmScore: number
    pivotScore: number
    ctaScore: number
    detectedKeywords: string[]
    detectedFillers: string[]
    feedbackSummary: string
  } | null>(null)
  const [isPlayingAudio, setIsPlayingAudio] = useState(false)
  const [activeTab, setActiveTab] = useState<'practice' | 'benchmark'>('practice')

  const recognitionRef = useRef<any>(null)
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null)

  useEffect(() => {
    if (
      typeof window !== 'undefined' &&
      ('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)
    ) {
      const SpeechRecognition =
        (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition
      try {
        const recognition = new SpeechRecognition()
        recognition.continuous = true
        recognition.interimResults = true
        recognition.lang = 'en-US'

        recognition.onresult = (event: any) => {
          let transcript = ''
          for (let i = 0; i < event.results.length; i++) {
            transcript += event.results[i][0].transcript + ' '
          }
          setUserResponse(transcript.trim())
        }

        recognition.onerror = (e: any) => {
          console.warn('Speech recognition warning:', e)
          setIsListening(false)
        }

        recognition.onend = () => {
          setIsListening(false)
        }

        recognitionRef.current = recognition
      } catch (err) {
        console.warn('Speech recognition init error:', err)
        setSpeechSupported(false)
      }
    } else {
      setSpeechSupported(false)
    }
  }, [])

  const toggleListening = () => {
    if (!recognitionRef.current) {
      alert(
        'Speech-to-Text is not supported or microphone access is restricted in this browser. You can type your response directly or click "Load Sample Answer"!'
      )
      return
    }

    if (isListening) {
      try {
        recognitionRef.current.stop()
      } catch (err) {
        console.warn(err)
      }
      setIsListening(false)
    } else {
      try {
        setUserResponse('')
        recognitionRef.current.start()
        setIsListening(true)
      } catch (err) {
        console.warn('Speech start error:', err)
        setIsListening(false)
      }
    }
  }

  const playProspectAudio = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel()
      const textToSpeak = selectedScenario.prompt.replace(/["']/g, '')
      const utterance = new SpeechSynthesisUtterance(textToSpeak)
      utterance.rate = 1.0
      utterance.pitch = 1.0

      const voices = window.speechSynthesis.getVoices()
      const preferredVoice =
        voices.find(
          (v) =>
            v.lang.startsWith('en') &&
            (v.name.includes('Natural') ||
              v.name.includes('Google') ||
              v.name.includes('Samantha') ||
              v.name.includes('David'))
        ) || voices.find((v) => v.lang.startsWith('en'))

      if (preferredVoice) {
        utterance.voice = preferredVoice
      }

      utterance.onstart = () => setIsPlayingAudio(true)
      utterance.onend = () => setIsPlayingAudio(false)
      utterance.onerror = () => setIsPlayingAudio(false)

      utteranceRef.current = utterance
      window.speechSynthesis.speak(utterance)
    } else {
      alert(
        'Audio playback is not supported on this device. Please read the objection text on screen.'
      )
    }
  }

  const fillSampleAnswer = () => {
    setUserResponse(selectedScenario.benchmarkResponse)
    setActiveTab('practice')
  }

  const handleEvaluate = () => {
    if (!userResponse.trim()) return

    const lowerResponse = userResponse.toLowerCase()
    const words = lowerResponse.split(/\s+/).filter(Boolean)
    const wordCount = words.length

    // 1. Disarming score (Pacing and tone)
    let disarmScore = 20
    if (wordCount >= 25 && wordCount <= 85) disarmScore += 15
    else if (wordCount > 85) disarmScore += 5

    // 2. Keyword detection
    // A word counts in any form: "consolidate" also matches "consolidating".
    const detectedKeywords = selectedScenario.keywordsToInclude.filter((kw) => {
      const k = kw.toLowerCase()
      const stem = /^[a-z]{6,}$/.test(k) ? k.replace(/(e|ing|ed|s)$/, '') : k
      return lowerResponse.includes(stem)
    })
    const keywordScore = Math.min(35, detectedKeywords.length * 10)

    // 3. Filler word detection
    // Whole words only: "um" must not be found inside "number", or "wait" inside "await".
    const detectedFillers = selectedScenario.fillerWordsToAvoid.filter((fw) =>
      new RegExp(
        `(^|[^a-z0-9])${fw.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}($|[^a-z0-9])`
      ).test(lowerResponse)
    )
    const fillerPenalty = detectedFillers.length * 8

    // 4. Question mark pivot (open discovery probe)
    const hasQuestionMark = userResponse.includes('?')
    const pivotScore = hasQuestionMark ? 25 : 10

    // 5. CTA baseline
    const ctaScore = 15

    // Without at least two of the phrases this reply works on, length and a question mark alone
    // cannot reach "Good".
    const uncapped = Math.max(
      25,
      Math.min(98, disarmScore + keywordScore + pivotScore + ctaScore - fillerPenalty)
    )
    const rawScore = detectedKeywords.length < 2 ? Math.min(uncapped, 65) : uncapped

    let feedback = ''
    if (rawScore >= 85) {
      feedback =
        'Strong. Your reply is a good length, uses the phrases that work on this objection, ends on a question and avoids the weak words. Now say it out loud until it sounds like you.'
    } else if (rawScore >= 70) {
      feedback =
        'Good start. To lift it, use more of the suggested phrases and end on one specific question about how they work today, not on your product.'
    } else {
      feedback =
        'Needs practice. Keep it to 25 to 85 words, use the suggested phrases, and end on a question. Follow A.D.D.: 1) Acknowledge warmly, 2) Deflect away from switching costs, 3) Differentiate on one concrete number.'
    }

    setScore(rawScore)
    setScoreDetails({
      disarmScore,
      pivotScore,
      ctaScore,
      detectedKeywords,
      detectedFillers,
      feedbackSummary: feedback,
    })
  }

  const focusRing =
    'focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal'
  const chipBtn = `inline-flex min-h-11 items-center justify-center rounded-full bg-surface px-5 text-small font-semibold text-fg ring-1 ring-inset ring-border-strong transition-colors duration-fast hover:bg-sun-soft ${focusRing}`

  return (
    <div className="space-y-4">
      {/* Step 1: pick the objection */}
      <div>
        <p className="text-small font-bold text-fg">
          1. Pick the objection{' '}
          <span className="font-normal text-fg-2">({SCENARIOS.length} to choose from)</span>
        </p>
        <div
          role="group"
          aria-label="Prospect objection"
          className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4"
        >
          {SCENARIOS.map((s) => {
            const isSelected = selectedScenario.id === s.id
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  setSelectedScenario(s)
                  setScore(null)
                  setScoreDetails(null)
                  setUserResponse('')
                  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
                    window.speechSynthesis.cancel()
                    setIsPlayingAudio(false)
                  }
                }}
                className={`flex min-h-11 flex-col items-start rounded-3xl p-4 text-left transition-colors duration-fast ${focusRing} ${
                  isSelected
                    ? 'bg-sun-soft ring-2 ring-fg'
                    : 'bg-surface ring-1 ring-border hover:bg-sun-soft'
                }`}
              >
                <span className="flex w-full items-start justify-between gap-2">
                  <span className="text-small font-bold text-fg">{s.title}</span>
                  <span className="shrink-0 rounded-full bg-surface px-2.5 py-0.5 text-caption font-semibold text-fg-2 ring-1 ring-border">
                    {s.difficulty}
                  </span>
                </span>
                <span className="mt-1 text-caption text-fg-2">{s.buyerPersona}</span>
              </button>
            )
          })}
        </div>
      </div>

      {/* Step 2: what the prospect says */}
      <div className="rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-caption font-semibold uppercase tracking-[0.08em] text-signal">
            The prospect says · {selectedScenario.buyerPersona}
          </p>
          <button
            type="button"
            onClick={playProspectAudio}
            disabled={isPlayingAudio}
            className={chipBtn}
          >
            {isPlayingAudio ? 'Playing…' : 'Listen to prospect'}
          </button>
        </div>
        <p className="mt-4 text-h3 font-bold leading-snug tracking-[-0.01em] text-fg sm:text-h2">
          {selectedScenario.prompt}
        </p>
        <p className="mt-3 text-small leading-relaxed text-fg-2">
          <strong className="font-semibold text-fg">Buyer context:</strong>{' '}
          {selectedScenario.context}
        </p>
        <p className="mt-3 text-caption text-fg-2">
          Method to try: {selectedScenario.frameworkTip.split(':')[0]}
        </p>
      </div>

      {/* Step 3: your reply */}
      <div className="rounded-3xl bg-surface p-5 ring-1 ring-border sm:p-8">
        <p className="text-small font-bold text-fg">2. Say or type your reply</p>
        <div role="group" aria-label="Reply or sample answer" className="mt-3 flex flex-wrap gap-2">
          <button
            type="button"
            aria-pressed={activeTab === 'practice'}
            onClick={() => setActiveTab('practice')}
            className={`inline-flex min-h-11 items-center rounded-full px-5 text-small font-semibold transition-colors duration-fast ${focusRing} ${
              activeTab === 'practice'
                ? 'bg-fg text-white'
                : 'bg-bg text-fg-2 ring-1 ring-inset ring-border hover:bg-sun-soft hover:text-fg'
            }`}
          >
            Your reply
          </button>
          <button
            type="button"
            aria-pressed={activeTab === 'benchmark'}
            onClick={() => setActiveTab('benchmark')}
            className={`inline-flex min-h-11 items-center rounded-full px-5 text-small font-semibold transition-colors duration-fast ${focusRing} ${
              activeTab === 'benchmark'
                ? 'bg-fg text-white'
                : 'bg-bg text-fg-2 ring-1 ring-inset ring-border hover:bg-sun-soft hover:text-fg'
            }`}
          >
            Sample answer
          </button>
        </div>

        {activeTab === 'practice' ? (
          <div className="mt-4">
            <label htmlFor="cold-call-reply" className="sr-only">
              Your reply to the objection
            </label>
            <textarea
              id="cold-call-reply"
              rows={4}
              value={userResponse}
              onChange={(e) => setUserResponse(e.target.value)}
              placeholder="Type what you would say on the call, or tap Speak your reply."
              className="w-full rounded-2xl bg-bg px-4 py-3 text-body leading-relaxed text-fg ring-1 ring-border placeholder:text-fg-3 focus:outline-none focus:ring-2 focus:ring-signal"
            />
            <div className="mt-3 flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={toggleListening}
                aria-pressed={isListening}
                className={
                  isListening
                    ? `inline-flex min-h-11 items-center justify-center rounded-full bg-signal px-5 text-small font-semibold text-white ${focusRing}`
                    : chipBtn
                }
              >
                {isListening ? 'Recording… tap to stop' : 'Speak your reply'}
              </button>
              <button type="button" onClick={fillSampleAnswer} className={chipBtn}>
                Load sample answer
              </button>
              {userResponse && (
                <button type="button" onClick={() => setUserResponse('')} className={chipBtn}>
                  Clear
                </button>
              )}
            </div>

            <p className="mt-2 text-caption text-fg-2">
              Typing stays on this page. Speaking uses your browser&apos;s speech recognition, which
              may send the audio to the browser maker to turn it into text.
            </p>

            <div className="mt-5 flex flex-col gap-4 border-t border-border pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-[52ch] text-small text-fg-2">
                Tip: acknowledge the objection first, stay calm, and end with an easy question.
              </p>
              <button
                type="button"
                onClick={handleEvaluate}
                disabled={!userResponse.trim()}
                className={`inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-fg px-6 text-small font-semibold text-white transition-colors duration-fast hover:bg-fg/85 disabled:opacity-40 ${focusRing}`}
              >
                Check my reply →
              </button>
            </div>

            {/* Result */}
            <div aria-live="polite">
              {score !== null && scoreDetails && (
                <div className="mt-6 rounded-3xl bg-leaf-soft p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-caption font-semibold uppercase tracking-[0.08em] text-leaf-ink">
                        Quick check
                      </p>
                      <h3 className="mt-1 text-h3 font-bold tracking-[-0.01em] text-fg">
                        Your reply
                      </h3>
                    </div>
                    <div className="flex items-center gap-3">
                      <p className="text-fg">
                        <span className="text-h1 font-bold tabular-nums leading-none">{score}</span>
                        <span className="text-small text-fg-2">/100</span>
                      </p>
                      <span className="rounded-full bg-surface px-3 py-1 text-caption font-semibold text-fg">
                        {score >= 85 ? 'Strong' : score >= 70 ? 'Good' : 'Needs practice'}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 text-body leading-relaxed text-fg">
                    {scoreDetails.feedbackSummary}
                  </p>

                  <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-surface p-4">
                      <span className="text-caption font-semibold text-fg-2">Calm opening</span>
                      <p className="mt-1 text-small font-semibold text-fg">
                        {scoreDetails.disarmScore >= 30
                          ? '✓ Calm and unfazed'
                          : '⚠ Too rushed or defensive'}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-surface p-4">
                      <span className="text-caption font-semibold text-fg-2">The question</span>
                      <p className="mt-1 text-small font-semibold text-fg">
                        {scoreDetails.pivotScore >= 20
                          ? '✓ Open question asked'
                          : '⚠ A statement, not a question'}
                      </p>
                    </div>
                    <div className="rounded-2xl bg-surface p-4">
                      <span className="text-caption font-semibold text-fg-2">Key phrases</span>
                      <p className="mt-1 text-small font-semibold text-fg">
                        {scoreDetails.detectedKeywords.length >= 2
                          ? `✓ ${scoreDetails.detectedKeywords.length} key phrases used`
                          : '⚠ Add the key phrases'}
                      </p>
                    </div>
                  </div>
                  {scoreDetails.detectedFillers.length > 0 && (
                    <p className="mt-4 rounded-2xl bg-surface p-4 text-small text-fg-2">
                      <span className="font-semibold text-fg">Words to drop: </span>
                      {scoreDetails.detectedFillers.map((w) => `“${w}”`).join(', ')}. Each one takes
                      8 points off: it sounds unsure or pushy on a cold call.
                    </p>
                  )}
                </div>
              )}
            </div>
          </div>
        ) : (
          /* Sample answer */
          <div className="mt-4 rounded-3xl bg-sun-soft p-5 sm:p-6">
            <p className="text-caption font-semibold uppercase tracking-[0.08em] text-sun-ink">
              Sample answer
            </p>
            <p className="mt-3 text-body-lg leading-relaxed text-fg">
              {selectedScenario.benchmarkResponse}
            </p>
            <p className="mt-4 border-t border-fg/10 pt-3 text-small text-fg-2">
              <span className="font-semibold text-fg">Why it works: </span>
              {selectedScenario.frameworkTip}
            </p>
            <button type="button" onClick={fillSampleAnswer} className={`mt-4 ${chipBtn}`}>
              Copy into my reply →
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
