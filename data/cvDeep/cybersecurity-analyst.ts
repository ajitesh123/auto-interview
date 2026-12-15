import type { CvDeep } from './types'

// Keyword scan: 14 Cybersecurity / SOC / Security Operations Analyst posts opened on 15 Dec 2026
// (8 India, 6 US). Counts = number of posts that mention the term (or an obvious variant).
// Raw scan with every call made: docs/research/cv-scans/2026-12-15-cybersecurity-analyst.md
const cybersecurityAnalyst: CvDeep = {
  updated: '15 Dec 2026',
  lastmod: '2026-12-15',
  answer:
    'A Cybersecurity Analyst (SOC analyst) resume should prove you can watch alerts, tell a real incident from noise, and close it fast: how many alerts you triaged, which SIEM and EDR you used, what you contained and how you wrote it up. In the 14 live security analyst posts we read on 15 Dec 2026, alert triage and incident response appeared in all 14, a SIEM in 12 and EDR in 10, while ISO 27001, SOC 2, PCI DSS and Nessus appeared in none, so lead with triage and response numbers, not a list of frameworks.',
  firstSkim: [
    {
      tag: 'First line',
      title: 'Alerts, triage, response',
      body: 'Alert monitoring and incident response were in all 14 posts. Your top line should say it: "SOC Analyst L2 | [Splunk] + [CrowdStrike] | [60] alerts a shift triaged, [3] incidents a month contained".',
    },
    {
      tag: 'Next',
      title: 'The tools, inside bullets',
      body: 'A SIEM was named in 12 posts (Splunk 4, LogRhythm 3, Microsoft Sentinel 3) and EDR or XDR in 10. Name the ones you used in a bullet with a result, not in a 20-tool wall.',
    },
    {
      tag: 'Then',
      title: 'A certificate, if you apply in India',
      body: 'All 8 India posts named a certificate (CEH in 8, often as preferred); only 1 of the 6 US posts did. Put one line for Security+, CEH or CySA+ near the top for India applications.',
    },
    {
      tag: 'Last',
      title: 'How you write it up',
      body: 'Documentation and reporting were in 9 posts and playbooks in 6. One bullet on a report, a runbook you wrote or a handover you improved shows you can be trusted on a shift.',
    },
  ],
  scan: {
    date: '15 Dec 2026',
    n: 14,
    split:
      '8 in India (Bengaluru, Hyderabad, Pune, Mumbai, Noida: security and software product companies, Kroll, two Deloitte teams and an IT services SOC) and 6 in the US (including Citi and a hospital group)',
    method:
      'We opened each post and checked whether it mentions the term or a close variant (Sentinel or Splunk count as a SIEM, CrowdStrike or Defender as EDR, and so on). A count is the number of posts, not the number of times a word appears. Generic wording such as "networking fundamentals" or "relevant certification" was not counted. Closed, filled and year-old posts were left out; most pages were served as stored copies, so "open" means no closed or filled notice on the page.',
    terms: [
      { term: 'Alert triage / monitoring', count: 14 },
      { term: 'Incident response', count: 14, note: '12 say it by name.' },
      {
        term: 'SIEM',
        count: 12,
        note: 'Splunk 4, LogRhythm 3, Microsoft Sentinel 3, QRadar 1, Chronicle 1.',
      },
      {
        term: 'EDR / XDR',
        count: 10,
        note: 'Named: Microsoft Defender, CrowdStrike, SentinelOne, Sophos XDR, Cortex XDR, McAfee EDR.',
      },
      { term: 'A certificate named', count: 9, note: 'All 8 India posts, 1 of 6 US.' },
      { term: "Bachelor's degree", count: 9 },
      { term: 'Windows', count: 9 },
      { term: 'Documentation / reporting', count: 9 },
      { term: 'Communication', count: 9 },
      { term: 'Linux', count: 8 },
      { term: 'Network security (firewalls, IDS/IPS)', count: 8 },
      { term: 'Cloud', count: 7, note: 'AWS 7, Azure 6, GCP 4.' },
      { term: 'Automation', count: 7, note: 'SOAR by name in 3.' },
      { term: 'Forensics', count: 7 },
      { term: 'Threat hunting', count: 6 },
      { term: 'Threat intelligence', count: 6 },
      { term: 'Vulnerability management', count: 6 },
      { term: 'Identity / IAM', count: 6 },
      { term: 'Phishing / email security', count: 6 },
      { term: 'Playbooks / runbooks', count: 6 },
      { term: 'Shifts, 24x7 or on-call', count: 6 },
      { term: 'Scripting', count: 6, note: 'Python 5, PowerShell 5, Bash 3.' },
      { term: 'MITRE ATT&CK', count: 5 },
      { term: 'Data loss prevention (DLP)', count: 3 },
    ],
    rare: 'NIST appeared in 1 post (no version named), QRadar, SentinelOne, Qualys, Active Directory and penetration testing in 1 each, and CISSP and CISM in 1 each (one long preferred list). ISO 27001, SOC 2, PCI DSS, Nessus, KQL and SPL appeared in none. List them only where you used them, inside a bullet.',
    posts: [
      {
        company: 'Saviynt',
        title: 'SOC Analyst I, Information Security',
        location: 'Bengaluru (hybrid)',
        url: 'https://jobs.lever.co/saviynt/6e8ebfe9-fbb2-40b4-8bf4-ec47caaea46f',
        asks: '2 years in a SOC (the page also says three years in incident response or a SOC)',
      },
      {
        company: 'Kroll',
        title: 'SOC Analyst',
        location: 'Bengaluru or Mumbai (hybrid)',
        url: 'https://careers.kroll.com/Job/Bangalore/SOC-Analyst/21013532',
        asks: '1–3 years in a SOC or cybersecurity operations role',
      },
      {
        company: 'Hyland',
        title: 'Cyber Security Analyst',
        location: 'Hyderabad (on-site)',
        url: 'https://careers-hyland.icims.com/jobs/14400/cyber-security-analyst/job',
        asks: 'Minimum 4+ years in a Security Operations Center (SOC)',
      },
      {
        company: 'Deloitte (USI)',
        title: 'Analyst – Cyber Engineering',
        location: 'Hyderabad',
        url: 'https://usijobs.deloitte.com/en_US/careersUSI/JobDetail/USI-EH27-MFNL-CYBER-SECURITY-ANALYST-L25-HYD/355643',
        asks: '2+ years in security operations, incident response and vulnerability management',
      },
      {
        company: 'Gurucul',
        title: 'SOC Analyst',
        location: 'Pune',
        url: 'https://gurucul.com/careers/product-engineering-development/soc-analyst-pune/',
        asks: 'Years not stated',
      },
      {
        company: 'Qualitest',
        title: 'SOC Analyst',
        location: 'Bengaluru',
        url: 'https://careers.qualitestgroup.com/job/Bangalore-SOC-Analyst-560045/55241044/',
        asks: '0–4 years',
      },
      {
        company: 'ION',
        title: 'Security Operations Analyst',
        location: 'Noida',
        url: 'https://jobs.lever.co/ion/369de424-186e-4f17-8971-2c7b4ed9f077',
        asks: 'Years not stated ("relevant working experience")',
      },
      {
        company: 'Deloitte (South Asia)',
        title: 'Senior Analyst, SOC – SIEM – Incident Response',
        location: 'Mumbai and Hyderabad',
        url: 'https://southasiacareers.deloitte.com/job/Mumbai-T&T-Cyber-D&R-Senior-Analyst-SOC-SIEM-Incident-Response-&-Handling-Mumbai%2C-Hyderabad/59537944/',
        asks: '1–3 years in SOC monitoring, incident triage or cybersecurity operations',
      },
      {
        company: 'Rapid7',
        title: 'Security Operations Analyst',
        location: 'United States',
        url: 'https://careers.rapid7.com/jobs/security-operations-analyst-united-states',
        asks: '1–3 years in cyber security operations',
      },
      {
        company: 'Iterable',
        title: 'Security Operations Analyst',
        location: 'Atlanta, Austin, Boston, Denver',
        url: 'https://job-boards.greenhouse.io/iterable/jobs/7586168',
        asks: '2+ years in a NOC or SOC',
      },
      {
        company: 'Citi',
        title: 'SOC Analyst – L1',
        location: 'Irving, TX',
        url: 'https://jobs.citi.com/job/irving/soc-analyst-l1/287/94768506992',
        asks: '1–3 years in a SOC, security operations or hands-on cybersecurity role',
      },
      {
        company: 'Huntress',
        title: 'Security Operations Analyst – West Coast',
        location: 'US, remote (Pacific time)',
        url: 'https://job-boards.greenhouse.io/huntress/jobs/7538053003',
        asks: '2+ years in a SOC or digital forensics (DFIR) role',
      },
      {
        company: 'Fortra',
        title: 'SOC Analyst',
        location: 'United States',
        url: 'https://job-boards.greenhouse.io/fortra/jobs/4565348006',
        asks: 'Years not stated',
      },
      {
        company: 'Kettering Health',
        title: 'Security Analyst II',
        location: 'Southwest Ohio',
        url: 'https://careers-ketteringhealth.icims.com/jobs/60807/security-analyst-ii---is-info-security/job',
        asks: '3–5 years in information security, security operations or related IT roles',
      },
    ],
    years:
      'Most posts were early-career: the stated asks run from 0–4 years (Qualitest) and 1–3 years (Kroll, Deloitte South Asia, Rapid7, Citi) to 3–5 years (Kettering Health) and 4+ (Hyland). A bachelor’s degree was named in 9 of 14. None of the 8 India posts stated pay; 5 of the 6 US posts did.',
    stated: [
      {
        label: 'US SOC analyst',
        value: '$60,000–$75,000',
        source: 'Fortra, SOC Analyst',
        url: 'https://job-boards.greenhouse.io/fortra/jobs/4565348006',
      },
      {
        label: 'US, 1–3 years',
        value: '$81,500–$110,300 a year',
        source: 'Rapid7, Security Operations Analyst',
        url: 'https://careers.rapid7.com/jobs/security-operations-analyst-united-states',
      },
      {
        label: 'US, 2+ years',
        value: '$92,000–$149,000 base',
        source: 'Iterable, Security Operations Analyst',
        url: 'https://job-boards.greenhouse.io/iterable/jobs/7586168',
      },
      {
        label: 'US L1, 1–3 years',
        value: '$96,400–$144,600',
        source: 'Citi, SOC Analyst – L1 (Irving, TX)',
        url: 'https://jobs.citi.com/job/irving/soc-analyst-l1/287/94768506992',
      },
      {
        label: 'US, 2+ years',
        value: '$100,000–$120,000 base plus bonus and equity',
        source: 'Huntress, Security Operations Analyst',
        url: 'https://job-boards.greenhouse.io/huntress/jobs/7538053003',
      },
    ],
  },
  levels: [
    {
      id: 'fresher',
      label: 'Fresher / L1',
      who: 'First SOC job: a degree, a home lab and a certificate',
      headline: 'SOC Analyst (L1) | Splunk, Microsoft Defender | CompTIA Security+',
      summary:
        'B.Tech graduate ([2025]) with CompTIA Security+ and a [6]-month SOC internship at a [managed security provider]: triaged alerts on a 24x7 shift, wrote ticket notes and built a home lab to practise detections.',
      bullets: [
        'Triaged [35] alerts a shift in [Splunk] during a [6]-month SOC internship; escalated [22] true positives to L2 with full ticket notes',
        'Built a home lab ([Windows] domain, [Linux] server, [Sysmon] + [Splunk Free]); wrote [8] detections mapped to MITRE ATT&CK techniques',
        'Analysed [120] reported phishing emails; [14] confirmed malicious and the senders blocked within [30] minutes',
        'Wrote a [Python] script that pulls IP reputation for [50] indicators at once; lookup time per ticket from [6] to [1] minute',
      ],
      skills:
        'Alert triage · Splunk · Microsoft Defender · Phishing analysis · Windows / Linux · Python · MITRE ATT&CK basics',
    },
    {
      id: 'mid',
      label: 'SOC analyst L2',
      who: '2–4 years, investigates and contains incidents',
      headline:
        'SOC Analyst L2 | Microsoft Sentinel, CrowdStrike | Incident response and threat hunting',
      summary:
        'SOC analyst with [4] years in a 24x7 SOC for a [bank]: investigates escalated alerts, contains incidents on endpoints and in the cloud, runs weekly threat hunts and keeps the runbooks current.',
      bullets: [
        'Investigate [15–20] escalated alerts a shift across [9,000] endpoints with [Microsoft Sentinel] and [CrowdStrike]; contained [38] confirmed incidents in [2025]',
        'Cut false positives on the [top 10] noisiest rules by [45]% after tuning thresholds with the detection team; L1 queue down from [600] to [340] alerts a day',
        'Ran [24] hypothesis-led threat hunts mapped to MITRE ATT&CK; [3] found live issues ([1] beaconing host, [1] dormant admin account)',
        'Wrote [11] incident response runbooks (phishing, account takeover, ransomware first hour); new L1 analysts close tickets on their own after [3] weeks instead of [6]',
      ],
      skills:
        'Incident response · Microsoft Sentinel (KQL) · CrowdStrike Falcon · Threat hunting · MITRE ATT&CK · Azure / AWS logs · PowerShell',
    },
    {
      id: 'senior',
      label: 'Senior / lead analyst',
      who: '5+ years, leads incidents and improves the SOC',
      headline: 'Senior Security Analyst | Incident lead | Detection engineering and SOAR',
      summary:
        'Senior security analyst with [7] years: incident lead for a [SaaS] company with [3] cloud accounts, owns detection quality and SOAR automation, and mentors a team of [5] analysts across [2] shifts.',
      bullets: [
        'Led response on [12] high-severity incidents in [2025], from first call to the written report; median time to contain [3.5] hours',
        'Automated [6] SOAR playbooks (phishing triage, IP enrichment, user lock-out); [40]% of L1 tickets phishing tickets now close automatically, with no analyst touch',
        'Own [140] detections: review, test and retire; coverage of the team’s top [20] MITRE ATT&CK techniques from [9] to [17]',
        'Mentor [5] analysts; [2] moved up to L2 in [2025]; run a monthly tabletop exercise with the IT and legal teams',
      ],
      skills:
        'Incident command · Detection engineering · SOAR · Splunk / Sentinel · Cloud forensics (AWS, Azure) · Mentoring · Reporting to leadership',
    },
  ],
  bulletBank: [
    {
      area: 'Triage and monitoring',
      bullets: [
        'Triaged [X] alerts a shift in [SIEM] across [X] endpoints / users; escalated [X] true positives',
        'Tuned [X] noisy rules with the [detection / engineering] team; false positives down [X]%',
        'Kept [X]% of tickets inside the [X]-minute triage target over [X] months',
      ],
    },
    {
      area: 'Incident response',
      bullets: [
        'Contained [X] incidents ([phishing / malware / account takeover]) in [period]; median time to contain [X] hours',
        'Isolated [X] hosts with [EDR] and reset [X] accounts during [incident]; no data left the network ([how you checked])',
        'Wrote the post-incident report for [incident]; [X] fixes agreed and closed in [X] weeks',
      ],
    },
    {
      area: 'Hunting, vulnerabilities and cloud',
      bullets: [
        'Ran [X] threat hunts mapped to MITRE ATT&CK; [X] found real issues ([what])',
        'Tracked [X] critical vulnerabilities to closure with [IT / app teams]; [X]% closed inside the [X]-day target',
        'Reviewed [AWS / Azure] logs for [X] accounts; [X] risky settings fixed ([public bucket, old keys])',
      ],
    },
    {
      area: 'Home lab and projects (freshers)',
      bullets: [
        'Built a home lab ([Windows] + [Linux] sending logs to [Splunk Free / Wazuh / Elastic]); [X] detections written and tested with [Atomic Red Team]',
        'Published [X] write-ups of [phishing / malware triage] investigations on [GitHub / blog] (link in the header)',
        'Completed [X] SOC investigation labs on [practice platform]; [what you found in one of them]',
      ],
    },
    {
      area: 'Automation, writing and team',
      bullets: [
        'Wrote a [Python / PowerShell] script / [SOAR] playbook that [does what]; [X] minutes saved per ticket',
        'Wrote [X] runbooks; new analysts work alone after [X] weeks instead of [X]',
        'Trained [X] staff on phishing; click rate in the next phishing test down from [X]% to [X]%',
      ],
    },
  ],
  mistakes: [
    {
      mistake: 'A framework wall ("NIST, ISO 27001, SOC 2, PCI DSS, HIPAA, GDPR").',
      fix: 'In the 14 analyst posts we read, ISO 27001, SOC 2 and PCI DSS appeared in none and NIST in 1. Analyst posts ask about alerts and incidents. Keep frameworks to a bullet where you did audit or compliance work.',
    },
    {
      mistake: '"Monitored security alerts" with no number.',
      fix: 'Every post asked for monitoring, so the line says nothing on its own. Give the volume, the tool and what came of it: "[35] alerts a shift in Splunk, [22] escalated true positives".',
    },
    {
      mistake: 'A 25-tool list from a training course.',
      fix: 'Name the SIEM and EDR you actually used (12 posts named a SIEM, 10 an EDR) inside bullets. Tools you only saw in a lab go under a "Home lab" line, honestly labelled.',
    },
    {
      mistake: 'Writing about incidents in a way that breaks confidentiality.',
      fix: 'Never name the client, the breached system or internal hostnames. Describe the type ("account takeover at a bank client") and your result.',
    },
    {
      mistake: 'No certificate line on an India application.',
      fix: 'All 8 India posts named a certificate (CEH in all 8, Security+ often next to it). If you have one, put it in the headline or the first lines; if you are studying for it, say "exam booked [month]".',
    },
  ],
  check: {
    q: 'In the 14 live security analyst posts we read on 15 Dec 2026, which of these appeared in none of them?',
    options: ['A SIEM', 'Incident response', 'ISO 27001', 'EDR / XDR'],
    answer: 2,
    why: 'ISO 27001 was in 0 of 14 (as were SOC 2 and PCI DSS). Incident response was in all 14, a SIEM in 12 and EDR in 10. Lead with triage and response numbers.',
  },
  faqs: [
    {
      q: 'What should a cybersecurity analyst put on their resume?',
      a: 'How many alerts you triaged and in which SIEM, the incidents you investigated and contained, the EDR and cloud tools you used, a hunt or detection you built, how you wrote things up, and one certificate if you have it. In the 14 posts we read on 15 Dec 2026, alert triage and incident response appeared in all 14, a SIEM in 12 and EDR in 10.',
    },
    {
      q: 'How do I write a SOC analyst resume with no experience?',
      a: 'Lead with a home lab (a Windows and Linux machine sending logs to a free SIEM), detections you wrote, phishing emails you analysed, a certificate such as Security+ or CEH, and any internship or IT support work. Put numbers on each. Even the entry posts we read asked for 0–4 years (Qualitest) or 1–3 years (Kroll, Deloitte South Asia, Rapid7, Citi), so your internship, helpdesk work and lab must carry the numbers.',
    },
    {
      q: 'Which keywords matter most on a cybersecurity analyst resume?',
      a: 'Use the words in the post you are applying to. Across the 14 live posts we read: alert triage and monitoring (14), incident response (14), SIEM (12), EDR or XDR (10), a named certificate (9), Windows (9), documentation (9), Linux (8), network security (8), cloud (7), automation (7) and forensics (7).',
    },
    {
      q: 'Which certification is best for a cybersecurity analyst resume?',
      a: 'In our scan CEH was named in 8 posts (all in India) and CompTIA Security+ in 7, then GCIH in 3. CEH was in all 8 India posts and in no US post. Only one post clearly made a certificate a must (Deloitte South Asia: at least one of Security+, CEH, ECSA or a SIEM vendor certificate); Qualitest asks for a "Bachelor’s degree with CEH certification" without saying whether it is required. Only 1 of the 6 US posts named any certificate, so for US applications experience bullets matter more.',
    },
    {
      q: 'Can I move from IT support or a NOC to a SOC analyst job?',
      a: 'Yes, and some posts say so: Iterable asks for "2+ years experience in a Network Operations Center (NOC), Security Operations Center (SOC)". Turn helpdesk or NOC work into triage bullets with numbers: tickets a day, escalations, phishing reports handled, account lockouts and resets, and the monitoring tools you watched.',
    },
    {
      q: 'How do I list certifications on a cybersecurity resume?',
      a: 'Give the full name, the issuer and the year ("CompTIA Security+, 2025"). If you are still studying, write "in progress, exam booked [month]" and never more than that. Freshers can put certificates above education; experienced analysts keep them in one line near the top for India applications, where all 8 posts we read named a certificate.',
    },
    {
      q: 'Should I list NIST, ISO 27001 and SOC 2 on a SOC analyst resume?',
      a: 'Only if you did the work. In our scan NIST appeared once and ISO 27001, SOC 2 and PCI DSS not at all: analyst posts are about alerts, incidents and tools. If you supported an audit, write it as one bullet with what you produced.',
    },
    {
      q: 'How long should a cybersecurity analyst resume be?',
      a: 'One page for under about eight years. Short bullets with a number each (alerts, incidents, time to contain, rules tuned, runbooks written) read better than long tool lists.',
    },
    {
      q: 'What does a cybersecurity analyst earn?',
      a: 'None of the 8 India posts we read stated pay. Five US posts did: $60,000–$75,000 (Fortra), $81,500–$110,300 for 1–3 years (Rapid7), $92,000–$149,000 base (Iterable), $96,400–$144,600 for an L1 role (Citi, Irving TX) and $100,000–$120,000 base plus bonus and equity (Huntress).',
    },
  ],
  sample: {
    name: 'Kavya Menon (sample)',
    headline: 'SOC Analyst L2 | Microsoft Sentinel, CrowdStrike',
    contact: 'Hyderabad · kavya.menon@example.com · linkedin.com/in/example',
    summary:
      'SOC analyst with 5 years in 24x7 SOCs (L1, then L2 for a managed security provider): investigates escalated alerts, contains incidents on endpoints and in the cloud, and keeps the runbooks current. CompTIA Security+.',
    experience: [
      {
        role: 'SOC Analyst L2',
        org: 'Northgate Secure Services (fictional)',
        dates: "Apr '23 – Present",
        bullets: [
          'Investigate 15–20 escalated alerts a shift across 9,000 endpoints with Microsoft Sentinel and CrowdStrike; contained 38 incidents in 2025',
          'Tuned the 10 noisiest rules with the detection team; false positives down 45%, L1 queue from 600 to 340 alerts a day',
          'Ran 24 threat hunts mapped to MITRE ATT&CK; 3 found live issues, including a beaconing host',
          'Wrote 11 response runbooks; new L1 analysts work alone after 3 weeks instead of 6',
        ],
      },
      {
        role: 'SOC Analyst L1',
        org: 'Bluefort IT Services (fictional)',
        dates: "Jul '21 – Mar '23",
        bullets: [
          'Triaged 35 alerts a shift in Splunk on a 24x7 rota; escalated true positives with full ticket notes',
          'Analysed 120 reported phishing emails a month; confirmed senders blocked within 30 minutes',
        ],
      },
    ],
    skills: [
      'Incident response',
      'Microsoft Sentinel (KQL)',
      'Splunk',
      'CrowdStrike Falcon',
      'MITRE ATT&CK',
      'Azure / AWS logs',
      'PowerShell, Python',
    ],
    education: 'B.Tech, Computer Science, Lakeview Institute of Technology (fictional), 2021',
  },
  statedTitle: 'Pay the posts state (US posts only; no India post stated pay)',
  ctaWhy: 'Walk me through the last incident you handled, from the first alert.',
  docx: '/downloads/resume-templates/cybersecurity-analyst-resume-template.docx',
  related: [
    {
      href: '/interview-questions/cybersecurity-analyst',
      title: 'Cybersecurity analyst interview questions',
      body: 'SOC, incident response and network questions, with answers.',
    },
    {
      href: '/cv-templates/devops-engineer',
      title: 'DevOps Engineer resume',
      body: 'Next door to security: cloud, CI/CD and on-call bullets.',
    },
    {
      href: '/salary-negotiation',
      title: 'Negotiate the offer',
      body: 'Fixed, variable and joining bonus: what to ask for and how to say it.',
    },
  ],
}

export default cybersecurityAnalyst
