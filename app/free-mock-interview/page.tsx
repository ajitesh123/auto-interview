import { Metadata } from 'next'
import Link from 'next/link'
import DomainLayout from '@/components/domain/DomainLayout'
import { ROLE_HUB_LIST } from '@/data/roleHubs'
import MockLoopSteps from '@/components/ai/MockLoopSteps'
import MockInterviewPicker, { type MockOption } from '@/components/ai/MockInterviewPicker'
import PracticeDeck, { type DeckCard } from '@/components/lessonCards/PracticeDeck'
import { deckFor } from '@/components/lessonCards/deck'
import SpeakWarmup from '@/components/speakWarmup/SpeakWarmup'
import { SPEAK_ROLES } from '@/data/speakWarmup/questions'

export const metadata: Metadata = {
  title: 'AI Mock Interview: Free AI Interview Practice Online',
  description:
    'Free AI mock interview practice. Say your answers out loud with no sign-in, then talk to a voice interviewer who asks follow-ups: PM, consulting, AI engineer.',
  keywords:
    'AI mock interview, AI interview practice, free mock interview, mock interview practice, behavioral interview practice, coding interview prep, technical mock interview, Tough Tongue AI',
  alternates: {
    canonical: 'https://www.autointerviewai.com/free-mock-interview',
  },
  openGraph: {
    title: 'AI Mock Interview: Free AI Interview Practice Online',
    description:
      'Free AI mock interview practice. Say your answers out loud with no sign-in, then talk to a voice interviewer who asks follow-ups: PM, consulting, AI engineer.',
    url: 'https://www.autointerviewai.com/free-mock-interview',
    siteName: 'Auto Interview AI',
    images: [
      {
        url: 'https://www.autointerviewai.com/static/images/og-interview-ready.png',
        width: 1200,
        height: 630,
        alt: 'Free Mock Interview Practice',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'AI Mock Interview: Free AI Interview Practice Online',
    description:
      'Free AI mock interview practice. Say your answers out loud with no sign-in, then talk to a voice interviewer who asks follow-ups: PM, consulting, AI engineer.',
    images: ['https://www.autointerviewai.com/static/images/og-interview-ready.png'],
    creator: '@ajiteshleo',
  },
}

const OPTIONS: MockOption[] = [
  {
    id: '6aba95442769e5d6d5ea0eb0',
    label: 'Product manager case',
    title: 'Product manager: product case interview',
    forWho: 'PM, APM, AI PM',
    about:
      'A structured product case modelled on Google’s PM (MBA graduate) role. The interviewer presents a case and probes your reasoning one question at a time, like a real round: no hints during the interview.',
  },
  {
    id: '6a6837587fcb88ed6a68d18c',
    label: 'Consulting case',
    title: 'Consulting: MBB-style case interview',
    forWho: 'Consulting, strategy, S&O, founder’s office',
    about:
      'A case interview with a senior consultant who evaluates your structure, your maths and your business judgment.',
  },
  {
    id: '6a2ada4581e9e2e761f9a715',
    label: 'AI engineer technical',
    title: 'AI engineer: technical interview',
    forWho: 'AI engineer, ML, FDE',
    minutes: 'about 25 min',
    about:
      'Data structures, ML fundamentals and system design, with a live notepad that tracks your progress through the round.',
  },
  {
    id: '6964fe0b8b51ea70930a6c05',
    label: 'Speaking clarity coach',
    title: 'Speaking clarity: American English pronunciation coach',
    forWho: 'Anyone interviewing in English',
    minutes: 'about 20 min',
    about:
      'Not an interview: a coach who picks one sound and one rhythm pattern you can fix, drills it, then has you answer a short interview-style prompt.',
  },
]

const FAQS = [
  {
    q: 'Is the AI mock interview free?',
    a: 'Yes, it is free to start and runs in your browser. The interviews run on Tough Tongue AI, the product behind this site. The “Say it out loud” warm-up, the question cards and the answer checklist on this page need no sign-in at all.',
  },
  {
    q: 'Can I use AI for interview practice?',
    a: 'Yes. It is good for answering out loud, handling follow-up questions and repeating the same round until it feels normal. It cannot tell you how one company really scores people, so check your facts against the role guide and, if you can, do one round with a person who does the job.',
  },
  {
    q: 'Do I need to install anything or create an account?',
    a: 'Nothing to install. The “Say it out loud” warm-up needs no account. For the voice interview, Tough Tongue AI may ask you to sign in before the session starts. Allow microphone access when your browser asks, use headphones if you can, and start talking.',
  },
  {
    q: 'How does the “Say it out loud” feedback work?',
    a: 'Fixed rules, not AI. After you stop, the page counts your length, words a minute and filler words, and looks for a number, a result, and “I” compared with “we”. For “tell me about a time” questions it also looks for words that usually mark the situation, task, action and result. These are simple counts. They cannot tell if your answer is right, so you tick the points interviewers listen for yourself.',
  },
  {
    q: 'Where does my voice go in the warm-up?',
    a: 'We receive none of it: no audio and no text. Your browser turns speech into text, and some browsers use their maker’s servers for that, so Chrome may send the audio to Google. The feedback is worked out on your device. We save your counts and your place in the round in this browser, never your words. If you do not want to use speech-to-text, type your answer and you get the same feedback.',
  },
  {
    q: 'Which interviews can I practise here?',
    a: 'In the voice interview: a product manager case, a consulting case, an AI engineer technical round, and a speaking-clarity coach. For every other role, use the “Say it out loud” warm-up and the role’s question bank below, and check each answer against the five points on this page.',
  },
  {
    q: 'My role is not one of the four. Which round should I pick?',
    a: 'Strategy, business analyst, founder’s office and chief of staff interviews are close to the consulting case. Product analyst, growth and AI PM interviews are close to the product case. Data and software roles can use the AI engineer round for the technical half. Behavioural questions are scored the same way in every role, so the five points below apply everywhere.',
  },
  {
    q: 'How should I prepare before I start?',
    a: 'Pick one interview, read 5 questions from the matching role guide, and give yourself 20–30 quiet minutes. Answer the way you would in the real room: out loud, in full sentences, without notes.',
  },
  {
    q: 'How many mock interviews should I do?',
    a: 'Fewer than you think, done properly. Repeat the same round until your weakest answer gets better, rather than moving on after one try. In the week before a real interview, one round a day with a retry of your weakest answer is a sensible rhythm.',
  },
]

/* Every role guide, the three that match the interview types first, then the rest. */
const FIRST = ['product-manager', 'management-consultant', 'ai-engineer']
const HUBS = [...ROLE_HUB_LIST].sort((a, b) => {
  const ia = FIRST.indexOf(a.slug)
  const ib = FIRST.indexOf(b.slug)
  return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib)
})

/* One real, reported-first question from every role guide, tagged with the role. */
const WARM_UP: DeckCard[] = HUBS.map((h) => deckFor(h, 1, true)[0]).filter(Boolean)

/* Two questions per role for the server-rendered question list. */
const BY_ROLE = HUBS.map((h) => ({
  href: `/${h.slug}`,
  role: h.roleName,
  total: h.questionGroups.reduce((n, g) => n + g.questions.length, 0),
  questions: deckFor(h, 2),
}))

/* Our own rubric: what a strong spoken answer has, in any role. */
const RUBRIC = [
  {
    title: 'The first sentence answers the question',
    body: 'Say your answer, then explain it. "I would cut the free tier, and here is why" beats two minutes of context before the point.',
  },
  {
    title: 'A shape the listener can follow',
    body: 'Behavioural: situation, what you did, result. Case: clarify, structure, numbers, recommendation. Say the shape out loud ("three things…") so they can keep up.',
  },
  {
    title: 'Your part, in detail',
    body: '"I", not "we". The decision you made, the option you rejected, and one detail only someone who was there would know.',
  },
  {
    title: 'A result and what you learned',
    body: 'A number or a clear before and after, then one line on what you would do differently. Without it the story just stops.',
  },
  {
    title: 'It survives the follow-up',
    body: 'Real interviewers ask "why?" and "what if…?". If your answer falls apart on the second question, it was memorised, not understood.',
  },
]

/* A 30-minute session: the order that gets the most out of one sitting. */
const SESSION = [
  {
    min: '5 min',
    title: 'Read',
    body: 'Five questions from your role’s guide. Do not write answers.',
  },
  {
    min: '15–20 min',
    title: 'Talk',
    body: 'One mock round out loud, no notes, as if it were the real room.',
  },
  {
    min: '5 min',
    title: 'Score',
    body: 'Take your weakest answer and check it against the five points.',
  },
  { min: '5 min', title: 'Retry', body: 'Say that one answer again. This is where you improve.' },
]

export default function FreeMockInterviewPage() {
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Free AI Mock Interview (Tough Tongue AI)',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web',
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    description:
      'Practise a mock interview out loud with an AI voice interviewer: product manager case, consulting case, AI engineer technical round, or a speaking-clarity coach.',
  }
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQS.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  }

  return (
    <DomainLayout currentPath="/free-mock-interview">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="mx-auto w-full max-w-[1200px] px-5 py-10 md:px-8 md:py-16">
        <header className="max-w-3xl">
          <p className="text-small font-semibold text-fg-3">
            Free to start · runs in your browser · by Tough Tongue AI (our product)
          </p>
          <h1 className="mt-2 text-[clamp(1.9rem,1.4rem+2vw,3rem)] font-bold leading-[1.05] tracking-[-0.03em] text-fg">
            Free AI mock interview practice, out loud
          </h1>
          <p className="mt-4 max-w-[60ch] text-body-lg text-fg-2">
            Say your answer, see what to fix, say it again. No sign-in for the warm-up. When you are
            ready,{' '}
            <a
              href="#mock"
              className="font-semibold text-signal-strong underline decoration-signal/30 underline-offset-4 hover:decoration-signal"
            >
              talk to the AI interviewer
            </a>
            , who asks follow-up questions.
          </p>
        </header>

        <section
          id="say-it"
          aria-labelledby="say-it-title"
          className="mt-8 grid scroll-mt-28 gap-8 lg:grid-cols-12"
        >
          <div className="lg:col-span-8">
            <h2 id="say-it-title" className="mb-4 text-h3 font-bold tracking-[-0.01em] text-fg">
              Say it out loud: 5 questions, no sign-in
            </h2>
            <SpeakWarmup roles={SPEAK_ROLES} />
          </div>
          <div className="space-y-3 lg:col-span-4 lg:pt-11">
            <div className="rounded-3xl bg-leaf-soft p-5">
              <h3 className="text-body font-semibold text-fg">What the feedback is</h3>
              <p className="mt-1.5 text-small leading-relaxed text-fg-2">
                Simple counts by fixed rules, no AI: length, words a minute, filler words, a number,
                “I” or “we”, and a result. They do not judge your answer. The points interviewers
                listen for are there for you to tick.
              </p>
            </div>
            <div className="rounded-3xl bg-surface p-5 ring-1 ring-border">
              <h3 className="text-body font-semibold text-fg">Where your voice goes</h3>
              <p className="mt-1.5 text-small leading-relaxed text-fg-2">
                Your browser turns speech into text. Chrome may send the audio to Google to do that.
                We receive nothing: no audio, no text. Only your counts are saved, in this browser.
              </p>
            </div>
          </div>
        </section>

        <details className="group mt-6 rounded-3xl bg-surface ring-1 ring-border">
          <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 text-body font-semibold text-fg [&::-webkit-details-marker]:hidden">
            See every question in the warm-up, by role
            <span aria-hidden="true" className="transition-transform group-open:rotate-45">
              +
            </span>
          </summary>
          <div className="grid gap-6 px-5 pb-6 sm:grid-cols-2 lg:grid-cols-3">
            {SPEAK_ROLES.map((r) => (
              <div key={r.slug}>
                <h3 className="text-body font-semibold text-fg">{r.name}</h3>
                <ol className="mt-2 list-decimal space-y-1.5 pl-5 text-small leading-snug text-fg-2">
                  {r.questions.map((q) => (
                    <li key={q.q}>{q.q}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </details>

        <section id="mock" aria-labelledby="mock-title" className="mt-16 scroll-mt-28">
          <h2 id="mock-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
            Next step: talk to the AI interviewer
          </h2>
          <p className="mb-5 mt-2 max-w-[68ch] text-body text-fg-2">
            Pick an interview, allow your microphone, and answer the way you would in the real room.
            The interviewer follows up on what you actually said. It may ask you to sign in.
          </p>
          <MockInterviewPicker options={OPTIONS} />
        </section>

        <MockLoopSteps className="mt-6 max-w-4xl" />

        <section aria-labelledby="what-title" className="mt-16">
          <div className="max-w-[68ch]">
            <h2 id="what-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              What is AI interview practice?
            </h2>
            <p className="mt-2 text-body text-fg-2">
              You talk to an AI voice interviewer instead of a person. It asks a question, listens
              to your answer, asks a follow-up about what you said, and gives you feedback at the
              end. The interviews on this page are run by Tough Tongue AI, which is our own product.
            </p>
          </div>
          <div className="mt-6 grid gap-3 md:grid-cols-3">
            <div className="rounded-3xl bg-leaf-soft p-5">
              <h3 className="text-body font-semibold text-fg">What it is good for</h3>
              <p className="mt-1.5 text-small leading-relaxed text-fg-2">
                Saying answers out loud, getting used to follow-ups, and repeating a round as often
                as you like without booking anyone.
              </p>
            </div>
            <div className="rounded-3xl bg-surface p-5 ring-1 ring-border">
              <h3 className="text-body font-semibold text-fg">What it cannot do</h3>
              <p className="mt-1.5 text-small leading-relaxed text-fg-2">
                It does not know how your company scores people, and its feedback can be wrong.
                Treat it as practice, not as a forecast of the result.
              </p>
            </div>
            <div className="rounded-3xl bg-sun-soft p-5">
              <h3 className="text-body font-semibold text-fg">
                Have an AI job interview coming up?
              </h3>
              <p className="mt-1.5 text-small leading-relaxed text-fg-2">
                If the employer says an AI will interview you, practise the same way: quiet room,
                headphones, one clear point per answer. Finish your sentence, then stop, so it knows
                you are done. Ask the recruiter how long it runs and who reads the result.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="warmup-title" className="mt-16 grid gap-8 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 id="warmup-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              Can’t talk right now? Think it through
            </h2>
            <p className="mt-2 text-body text-fg-2">
              One question from each of our {HUBS.length} role guides, reported ones first. Answer
              in your head or out loud, reveal what interviewers listen for, and tick what you
              covered. No sign-in, nothing saved.
            </p>
            <p className="mt-3 text-small text-fg-3">
              Each question comes from its role guide, where the source and a model answer are
              shown.
            </p>
          </div>
          <div className="md:col-span-7">
            <PracticeDeck cards={WARM_UP} title="Mixed warm-up" outLoudHref="#say-it" />
          </div>
        </section>

        <section aria-labelledby="rubric-title" className="mt-16">
          <div className="max-w-2xl">
            <h2 id="rubric-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              How to tell if your answer was good
            </h2>
            <p className="mt-2 text-body text-fg-2">
              Five points we use to check any spoken answer, in any role. After a mock round, take
              your weakest answer and go down the list.
            </p>
          </div>
          <ol className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {RUBRIC.map((r, k) => (
              <li
                key={r.title}
                className={`rounded-3xl p-5 shadow-lift ${k === 0 ? 'bg-sun-soft' : 'bg-surface ring-1 ring-border'}`}
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-fg text-caption font-bold text-white">
                  {k + 1}
                </span>
                <h3 className="mt-3 text-body font-semibold leading-snug text-fg">{r.title}</h3>
                <p className="mt-1.5 text-small leading-relaxed text-fg-2">{r.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="example-title" className="mt-16">
          <div className="max-w-2xl">
            <h2 id="example-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              Worked example: the same answer, before and after
            </h2>
            <p className="mt-2 text-body text-fg-2">
              Our own example, so you can see the five points at work. The question is one of the
              most common behavioural questions in every role.
            </p>
          </div>
          <div className="mt-6 rounded-3xl bg-surface p-5 shadow-lift ring-1 ring-border sm:p-7">
            <p className="text-caption font-semibold text-signal-strong">Behavioural · any role</p>
            <p className="mt-1 text-h4 font-semibold leading-snug text-fg">
              “Tell me about a time you could not meet a deadline.”
            </p>
            <div className="mt-5 grid gap-4 md:grid-cols-2">
              <div className="rounded-2xl bg-muted/70 p-4">
                <p className="text-caption font-bold uppercase tracking-[0.06em] text-fg-3">
                  First try
                </p>
                <p className="mt-2 text-small leading-relaxed text-fg">
                  “We had a big launch last year and the timeline was really tight. There were a lot
                  of dependencies and the team was stretched, so we ended up slipping a bit. In the
                  end it went fine and the client was happy. I think communication is really
                  important in those situations.”
                </p>
                <p className="mt-3 text-caption leading-relaxed text-fg-2">
                  Misses 1, 3, 4 and 5: no point up front, all “we”, no number, and the obvious
                  follow-up (“what did <em>you</em> do?”) has no answer.
                </p>
              </div>
              <div className="rounded-2xl bg-leaf-soft p-4">
                <p className="text-caption font-bold uppercase tracking-[0.06em] text-fg-3">
                  After the checklist
                </p>
                <p className="mt-2 text-small leading-relaxed text-fg">
                  “I missed a client report deadline by four days, and I told the client a week
                  ahead instead of on the day. Situation: the data feed we depended on broke two
                  weeks before the date. I listed what could still ship on time, offered the client
                  the summary pages on the original date and the full detail four days later, and
                  they agreed. Result: they got the part they needed for their board meeting on
                  time. What I changed afterwards: I now check every outside dependency in the first
                  week, not the last.”
                </p>
                <p className="mt-3 text-caption leading-relaxed text-fg-2">
                  Answer first, a clear shape, “I” throughout, a result, and a lesson the
                  interviewer can probe.
                </p>
              </div>
            </div>
            <details className="group mt-4 rounded-2xl ring-1 ring-border open:bg-sun-soft">
              <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 px-4 py-3 text-small font-semibold text-fg [&::-webkit-details-marker]:hidden">
                The follow-up a real interviewer would ask next
                <span aria-hidden="true" className="transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="px-4 pb-4 text-small leading-relaxed text-fg-2">
                “Why did you only find out two weeks before?” A good answer owns it: “Because I
                trusted the feed without testing it end to end. That is the habit I changed.” This
                is point 5: the story still stands on the second question. The AI interviewer above
                asks follow-ups like this, which is what reading answers on a page cannot do.
              </p>
            </details>
          </div>
        </section>

        <section aria-labelledby="session-title" className="mt-16">
          <h2 id="session-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
            A 30-minute practice session
          </h2>
          <ol className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {SESSION.map((st, k) => (
              <li key={st.title} className="rounded-3xl bg-surface p-5 ring-1 ring-border">
                <p className="text-caption font-semibold tabular-nums text-signal-strong">
                  {String(k + 1).padStart(2, '0')} · {st.min}
                </p>
                <h3 className="mt-1 text-body font-semibold text-fg">{st.title}</h3>
                <p className="mt-1 text-small text-fg-2">{st.body}</p>
              </li>
            ))}
          </ol>
        </section>

        <section aria-labelledby="before-title" className="mt-16">
          <div className="max-w-2xl">
            <h2 id="before-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
              Read the questions first
            </h2>
            <p className="mt-2 text-body text-fg-2">
              A mock interview is most useful when you have already seen the questions for your
              role. Two from each guide below; every guide has the full list with model answers,
              sources and what interviewers listen for.
            </p>
          </div>
          <ul className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {BY_ROLE.map((r) => (
              <li
                key={r.href}
                className="flex flex-col rounded-3xl bg-surface p-5 ring-1 ring-border"
              >
                <h3 className="text-body font-semibold text-fg">{r.role}</h3>
                <ul className="mt-2 flex-1 space-y-2">
                  {r.questions.map((q) => (
                    <li key={q.q} className="text-small leading-snug text-fg-2">
                      “{q.q}”
                      {q.company && (
                        <span className="text-caption text-fg-3"> · asked at {q.company}</span>
                      )}
                    </li>
                  ))}
                </ul>
                <Link
                  href={r.href}
                  className="mt-4 text-small font-semibold text-signal-strong hover:underline"
                >
                  All {r.total} {r.role} questions →
                </Link>
              </li>
            ))}
            <li className="flex flex-col justify-center rounded-3xl bg-sun-soft p-5">
              <h3 className="text-body font-semibold text-fg">Any role</h3>
              <Link
                href="/interview-questions"
                className="mt-2 text-small font-semibold text-signal-strong hover:underline"
              >
                Behavioural questions →
              </Link>
            </li>
          </ul>
        </section>

        <section aria-labelledby="faq-title" className="mt-16 border-t border-border pt-10">
          <h2 id="faq-title" className="text-h3 font-bold tracking-[-0.01em] text-fg">
            Mock interview FAQ
          </h2>
          <div className="mt-6 space-y-3">
            {FAQS.map((f, i) => (
              <details
                key={f.q}
                open={i < 2}
                className="group rounded-2xl border border-border bg-surface open:shadow-e1"
              >
                <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 font-medium text-fg [&::-webkit-details-marker]:hidden">
                  {f.q}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 16 16"
                    className="h-4 w-4 shrink-0 text-fg-3 transition-transform duration-base group-open:rotate-180"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                  >
                    <path d="m4 6 4 4 4-4" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </summary>
                <p className="max-w-prose px-5 pb-5 text-body text-fg-2">{f.a}</p>
              </details>
            ))}
          </div>
        </section>
      </div>
    </DomainLayout>
  )
}
