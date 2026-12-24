/**
 * Words people most often misspell on resumes, with the right spelling. A fixed list on purpose:
 * a full dictionary would flag names, company names and tools (Kubernetes, Razorpay, Umare) and mark
 * good resumes down. Every entry here is wrong in both British and American English, and is not a
 * word in French, German or Spanish that a resume could carry (so no "projet", "adress", "wich").
 */
export const MISSPELLINGS: Record<string, string> = {
  acheive: 'achieve',
  acheived: 'achieved',
  acheivement: 'achievement',
  acheivements: 'achievements',
  achived: 'achieved',
  achivement: 'achievement',
  achivements: 'achievements',
  accomodate: 'accommodate',
  accomodation: 'accommodation',
  acommodate: 'accommodate',
  accross: 'across',
  acquistion: 'acquisition',
  aquisition: 'acquisition',
  aquire: 'acquire',
  aquired: 'acquired',
  adminstration: 'administration',
  adminstrative: 'administrative',
  agressive: 'aggressive',
  alot: 'a lot',
  analsis: 'analysis',
  analysys: 'analysis',
  anaylsis: 'analysis',
  anual: 'annual',
  aplication: 'application',
  apllication: 'application',
  assesment: 'assessment',
  assitant: 'assistant',
  asistant: 'assistant',
  attendence: 'attendance',
  begining: 'beginning',
  beleive: 'believe',
  buisness: 'business',
  bussiness: 'business',
  busines: 'business',
  campain: 'campaign',
  campaing: 'campaign',
  carreer: 'career',
  catagory: 'category',
  certifcate: 'certificate',
  certificat: 'certificate',
  certfication: 'certification',
  collegue: 'colleague',
  collegues: 'colleagues',
  comittee: 'committee',
  commitee: 'committee',
  comunication: 'communication',
  communcation: 'communication',
  comunicate: 'communicate',
  competative: 'competitive',
  compitition: 'competition',
  concieve: 'conceive',
  concensus: 'consensus',
  consistant: 'consistent',
  consistantly: 'consistently',
  corperate: 'corporate',
  curriculm: 'curriculum',
  custmer: 'customer',
  cutomer: 'customer',
  definately: 'definitely',
  definitly: 'definitely',
  deliverd: 'delivered',
  desing: 'design',
  desinged: 'designed',
  develope: 'develop',
  developement: 'development',
  devlopment: 'development',
  developped: 'developed',
  diffrent: 'different',
  dissapoint: 'disappoint',
  documention: 'documentation',
  effeciency: 'efficiency',
  efficency: 'efficiency',
  effecient: 'efficient',
  embarass: 'embarrass',
  enviroment: 'environment',
  enviroments: 'environments',
  equiped: 'equipped',
  excelent: 'excellent',
  excellance: 'excellence',
  excutive: 'executive',
  exectuive: 'executive',
  exceution: 'execution',
  experiance: 'experience',
  experince: 'experience',
  expereince: 'experience',
  expierence: 'experience',
  experianced: 'experienced',
  familar: 'familiar',
  finacial: 'financial',
  financal: 'financial',
  foriegn: 'foreign',
  fullfil: 'fulfil',
  fullfilled: 'fulfilled',
  garantee: 'guarantee',
  goverment: 'government',
  gaurantee: 'guarantee',
  greatful: 'grateful',
  guidence: 'guidance',
  immediatly: 'immediately',
  implemention: 'implementation',
  implimented: 'implemented',
  impliment: 'implement',
  implmented: 'implemented',
  improvment: 'improvement',
  incresed: 'increased',
  increse: 'increase',
  independant: 'independent',
  independantly: 'independently',
  infomation: 'information',
  informtion: 'information',
  intiative: 'initiative',
  initative: 'initiative',
  initiaties: 'initiatives',
  intergrated: 'integrated',
  intergration: 'integration',
  intership: 'internship',
  internshp: 'internship',
  inteview: 'interview',
  knowlege: 'knowledge',
  knowledgable: 'knowledgeable',
  langauge: 'language',
  langauges: 'languages',
  leadeship: 'leadership',
  ledership: 'leadership',
  liason: 'liaison',
  liasion: 'liaison',
  maintainance: 'maintenance',
  maintenence: 'maintenance',
  managment: 'management',
  mangement: 'management',
  managemnt: 'management',
  mangaer: 'manager',
  mananger: 'manager',
  marketting: 'marketing',
  millenium: 'millennium',
  neccessary: 'necessary',
  necesary: 'necessary',
  negociate: 'negotiate',
  negociation: 'negotiation',
  occassion: 'occasion',
  occured: 'occurred',
  occurence: 'occurrence',
  oppurtunity: 'opportunity',
  oportunity: 'opportunity',
  oppertunity: 'opportunity',
  opportunites: 'opportunities',
  optimzation: 'optimization',
  orgainzation: 'organization',
  organistion: 'organisation',
  orginal: 'original',
  perfomance: 'performance',
  performace: 'performance',
  peformance: 'performance',
  permanant: 'permanent',
  personel: 'personnel',
  persue: 'pursue',
  posession: 'possession',
  prefered: 'preferred',
  presentaion: 'presentation',
  priviledge: 'privilege',
  proccess: 'process',
  procces: 'process',
  proceses: 'processes',
  profesional: 'professional',
  proffesional: 'professional',
  proffessional: 'professional',
  proficent: 'proficient',
  proficency: 'proficiency',
  progam: 'program',
  recieve: 'receive',
  recieved: 'received',
  recomend: 'recommend',
  reccomend: 'recommend',
  recomendation: 'recommendation',
  refered: 'referred',
  relevent: 'relevant',
  reponsible: 'responsible',
  responsable: 'responsible',
  responsibilty: 'responsibility',
  responsiblity: 'responsibility',
  responsibilites: 'responsibilities',
  resposibilities: 'responsibilities',
  resturant: 'restaurant',
  revenu: 'revenue',
  saftey: 'safety',
  scedule: 'schedule',
  schedual: 'schedule',
  seperate: 'separate',
  seperately: 'separately',
  sevice: 'service',
  sincerly: 'sincerely',
  skilss: 'skills',
  softwear: 'software',
  stategy: 'strategy',
  stratergy: 'strategy',
  strategey: 'strategy',
  succesful: 'successful',
  successfull: 'successful',
  sucessful: 'successful',
  succesfully: 'successfully',
  sucessfully: 'successfully',
  successfuly: 'successfully',
  sucess: 'success',
  supervisior: 'supervisor',
  supervison: 'supervision',
  suport: 'support',
  techincal: 'technical',
  technicial: 'technical',
  tecnical: 'technical',
  techonology: 'technology',
  technolgy: 'technology',
  teh: 'the',
  thier: 'their',
  throught: 'through',
  tommorow: 'tomorrow',
  trainning: 'training',
  transfered: 'transferred',
  univeristy: 'university',
  universtiy: 'university',
  unversity: 'university',
  untill: 'until',
  utlize: 'utilize',
  volunter: 'volunteer',
  voluntered: 'volunteered',
  writting: 'writing',
  wroking: 'working',
}
const CAP = /^[A-Z][a-z]+$/
/** Entries that are also surnames or brand words: only these are skipped next to a capital. */
const NAME_LIKE = new Set(['teh', 'alot', 'wich', 'manger'])
/**
 * Misspelled words found in the text, each once, with the fix.
 * Names are not spelling mistakes: email addresses and links are removed first, and a short list of
 * entries that are also surnames ("Daniel Teh", "Mr. Alot Banerjee") is skipped in the middle of a
 * line next to another capitalised word. Every other entry is a typo wherever it sits, so a resume
 * written in Title Case ("Worked With Managment Team") is still checked.
 */
export function findMisspellings(text: string): { wrong: string; right: string }[] {
  const seen = new Set<string>()
  const out: { wrong: string; right: string }[] = []
  // a very long unbroken run is not a word, and it makes the patterns below slow
  const clean = text
    .replace(/\S{200,}/g, ' ')
    .replace(/\S+@\S+/g, ' ')
    .replace(
      /\bhttps?:\/\/\S+|\bwww\.\S+|\b[\w-]+(\.[\w-]+)*\.(com|in|org|net|io|co|dev|me|ai)\b\S*/gi,
      ' '
    )
  for (const line of clean.split('\n')) {
    const tokens = [...line.matchAll(/[A-Za-z]+/g)]
    tokens.forEach((m, i) => {
      const word = m[0]
      const w = word.toLowerCase()
      // hasOwn: a plain object also answers for "constructor", "toString" and the like
      const right = Object.prototype.hasOwnProperty.call(MISSPELLINGS, w)
        ? MISSPELLINGS[w]
        : undefined
      if (!right || seen.has(w)) return
      if (i > 0 && CAP.test(word) && NAME_LIKE.has(w)) {
        const between = (a: number, b: number) => line.slice(a, b)
        const prev = tokens[i - 1]
        const next = tokens[i + 1]
        const nearPrev =
          /^[A-Z]/.test(prev[0]) &&
          /^[\s.&]+$/.test(between(prev.index! + prev[0].length, m.index!))
        const nearNext =
          !!next &&
          /^[A-Z]/.test(next[0]) &&
          /^[\s&]+$/.test(between(m.index! + word.length, next.index!))
        // "Mr. Alot Banerjee", "Daniel Teh": part of a name. The first word of a line is exempt
        // from this rule only as a neighbour when it is itself a sentence opener followed by a name.
        if (nearNext || (nearPrev && (i > 1 || !next || !/^[a-z]/.test(next[0])))) return
      }
      seen.add(w)
      out.push({ wrong: w, right })
    })
  }
  return out
}
