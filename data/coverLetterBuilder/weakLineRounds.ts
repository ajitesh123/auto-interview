// "Spot the weak line" game on /cover-letter (25 Dec 2026).
// Every sentence here is OUR OWN practice example. The people, projects and numbers are made up
// and the page says so. No statistic in this file is a claim about the real world.

export interface WeakLineRound {
  id: string
  part: string // which part of the letter the line belongs to
  weak: string // the generic line
  strong: string // the specific line
  why: string // shown after the pick
  rule: string // one line to remember, shown again on the score card
}

export const WEAK_LINE_ROUNDS: WeakLineRound[] = [
  {
    id: 'opening',
    part: 'Opening',
    weak: 'With great enthusiasm, I am writing to apply for a suitable position in your reputed company, where I can use my skills and grow.',
    strong:
      'I’m applying for the Support Engineer role on your careers page. My college ran its helpdesk on your product, and I want to work on the tool I used every week.',
    why: 'The first line could be sent to any company for any job, so it tells the reader nothing. The other names the role, says where it was posted and gives one reason that fits only this company.',
    rule: 'Name the role, where you saw it, and one reason for this company.',
  },
  {
    id: 'proof',
    part: 'Proof',
    weak: 'I am a highly motivated, detail-oriented and passionate professional with excellent communication skills and a proven record of delivering results.',
    strong:
      'I cut our lab’s booking time from 40 minutes to 6 by building a waitlist that texts the next student.',
    why: 'Longer is not stronger. Five adjectives are claims anyone can type. One short story with a before and an after is something only you can write, and it hands the interviewer a question to ask you.',
    rule: 'One story with a number beats five adjectives.',
  },
  {
    id: 'skills',
    part: 'Skills from the job post',
    weak: 'I have good knowledge of Excel, SQL and Power BI.',
    strong:
      'I used SQL to join three sales tables and built the Power BI report our store managers open every Monday.',
    why: 'A list shows you know the names of the tools. The stronger line shows each tool doing a job, so the reader can believe it. Your resume carries the full list; the letter shows one in use.',
    rule: 'Put the skill inside a sentence about what you built.',
  },
  {
    id: 'fit',
    part: 'Why you, why them',
    weak: 'I believe I am the perfect fit for this role and will be a valuable asset to your company.',
    strong:
      'Your post says the team opens two new cities this year. In my first month I would list the delivery partners in both and call the first twenty.',
    why: '“Perfect fit” is your opinion of yourself. The stronger line repeats something from the job post and says what you would do first, which proves you read it.',
    rule: 'Quote the post, then say what you would do first.',
  },
  {
    id: 'close',
    part: 'Close',
    weak: 'I would be extremely grateful if you could kindly consider my application, and I eagerly look forward to hearing from you at your earliest convenience.',
    strong: 'I would welcome a 15-minute call about the role this week. Thank you for your time.',
    why: 'The weak close begs and then waits. The stronger one asks for one clear next step and thanks the reader, in two short sentences.',
    rule: 'Ask for a call, say thank you, stop.',
  },
]
