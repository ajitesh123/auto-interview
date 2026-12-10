// Vendors that Google showed on its first page for a local search, read with that country's own
// country and language settings on 10 Dec 2026 (log: docs/research/markets/keywords-by-country-2026-12-10.md).
// Sites are listed by the address Google showed. We name them; we have not tested, priced or rated them.
// Global platforms (already on every shortlist) and directories are left out.

export type Seen = { q: string; sites: string[] }

export const SEEN: Record<string, Seen> = {
  mexico: {
    q: 'agente ia para responder llamadas',
    sites: ['dapta.ai', 'cyberideas.com.mx', 'brilo.ai'],
  },
  colombia: {
    q: 'se pueden hacer llamadas con inteligencia artificial',
    sites: ['vozy.ai', 'atomchat.io', 'ventivaia.com'],
  },
  spain: { q: 'agente de voz ia', sites: ['gurusup.com', 'iberikatelecom.es', 'optimuscall.es'] },
  brazil: {
    q: 'ligações com ia',
    sites: ['ligacao.ai', 'cinndi.com', 'velip.com.br', 'twsolutions.com.br', 'pitchyes.com.br'],
  },
  'saudi-arabia': {
    q: 'وكيل ذكاء اصطناعي صوتي',
    sites: ['ecolor.com.sa', 'origami.sa', 'voho.ai'],
  },
  israel: {
    q: 'בוט קולי לעסקים',
    sites: [
      'callbot.co.il',
      'voicenter.co.il',
      'mrbot.ai',
      'connectop.co.il',
      'smartup.co.il',
      'peleg.ai',
    ],
  },
  france: {
    q: 'agent vocal ia prospection',
    sites: ['volubile.ai', 'youno.fr', 'airagent.fr', 'getalead.co'],
  },
  switzerland: {
    q: 'ki telefonassistent schweiz',
    sites: ['suisse-line.ch', 'kitelefonassistent.ch', 'sipcall.ch', 'infraone.ch'],
  },
  poland: { q: 'voicebot cena', sites: ['maikon.io', 'smart-asystenci.pl', 'hookai.pl'] },
  netherlands: {
    q: 'ai telefoniste',
    sites: ['anna-ai.nl', 'voicelabs.nl', 'najavo.nl', 'callingbird.nl'],
  },
  malaysia: {
    q: 'best ai voice agent malaysia',
    sites: ['airudder.com', 'advisoryapps.com', 'suarify.my'],
  },
  indonesia: { q: 'telepon ai indonesia', sites: ['miitel.com', 'prelulu.ai'] },
  philippines: {
    q: 'ai voice agent philippines',
    sites: ['seavoice.ai', 'yellow.ai', 'exotel.com', 'proto.cx'],
  },
  vietnam: { q: 'callbot là gì', sites: ['vnptai.io', 'ucall.vn', 'fpt.ai', 'omicall.com'] },
  thailand: { q: 'ai โทรหาลูกค้า', sites: ['skysealabs.com', 'onesuper.ai', 'gramickhouse.com'] },
  'hong-kong': {
    q: 'ai 客服 香港',
    sites: ['hkt-enterprise.com', 'omago.ai', 'omnichat.ai', 'sleekflow.io'],
  },
  japan: { q: 'ai コールセンター 導入 事例', sites: ['ivry.jp', 'transcosmos', 'PERSOL'] },
  'south-korea': { q: 'ai 콜센터 솔루션', sites: ['bigshift.kr', 'tryvox.co', 'LG CNS', 'KT'] },
  turkey: {
    q: 'yapay zeka çağrı merkezi',
    sites: ['sesla.ai', 'aicalls.com.tr', 'supsis.com', 'heypilot.com.tr', 'alotech.com.tr'],
  },
  kazakhstan: {
    q: 'ии оператор колл центра',
    sites: ['kompaas.kz', 'chatbot.kz', 'autocall.kz', 'twin24.ai', 'neuro.net'],
  },
  'new-zealand': { q: 'ai receptionist new zealand', sites: ['firstvoice.co.nz', 'aevaai.com'] },
  ireland: {
    q: 'ai voice agents ireland',
    sites: ['aigency.ie', 'tenzing.ie', 'midlandsai.ie', 'ai-receptionist.ie', 'callmeie.ie'],
  },
  bangladesh: {
    q: 'ai call assistant bangladesh',
    sites: ['ictbangladesh.com.bd', 'kothabot.ai.bd', 'powerinai.com'],
  },
  sweden: {
    q: 'ai telefonist',
    sites: ['lynes.io', 'telavox.se', 'techtell.se', 'callrealtalk.com'],
  },
  italy: {
    q: 'agente vocale ai',
    sites: ['bookli.ai', 'voicierge.ai', 'jovian.it', 'dring.ai', 'responsa.ai'],
  },
  hungary: {
    q: 'hangalapú ai asszisztens',
    sites: ['nexly.digital', 'aisquad.hu', 'aitrainer.hu'],
  },
  kuwait: {
    q: 'وكيل صوتي ذكاء اصطناعي الكويت',
    sites: ['fluid.ai', 'saifaisolutions.com', 'kuwaitai.net'],
  },
  qatar: {
    q: 'وكيل صوتي ذكاء اصطناعي قطر',
    sites: ['strike-studios.com', 'sourcecode.qa', 'cervanaai.com'],
  },
  bahrain: {
    q: 'ai voice agent bahrain',
    sites: ['jhsystems.net', 'dynavate.co', 'mmintelligence.ai', 'xs4arabia.com'],
  },
  oman: {
    q: 'ai voice agent oman',
    sites: ['omnidxp.com', 'kipps.ai', 'nexuraoman.com', 'customercare.om'],
  },
  argentina: { q: 'crear call center con ia', sites: ['anunzi.net', 'dapta.ai'] },
  kenya: { q: 'ai voice agent kenya', sites: ['wedialai.com', 'saidi.africa'] },
  chile: {
    q: 'agente de voz ia chile',
    sites: ['iautomatiza.cl', 'astradigital.lat', 'callbotia.com', 'softlogic.cl', 'woxi.cl'],
  },
  peru: {
    q: 'agente de voz ia peru',
    sites: [
      'alef.company',
      'vozia.com.pe',
      'automatasperu.com',
      'kom.pe',
      'solucionestakana.pe',
      'novaly.com.pe',
    ],
  },
  uruguay: {
    q: 'agente de voz ia uruguay',
    sites: ['converzia.uy', 'solvo.uy', 'enia.io', 'artificialmente.uy'],
  },
  belgium: {
    q: 'ai telefoniste belgië',
    sites: ['qureno.be', 'elevedia.be', 'assist-ia.io', 'allobob.be', 'askhannah.be'],
  },
  jordan: {
    q: 'وكيل صوتي ذكاء اصطناعي الأردن',
    sites: ['fluid.ai', 'start23.io', 'evokey.tech', 'mowazefai.com', 'devorise.com'],
  },
  uganda: { q: 'ai voice agent uganda', sites: ['ondial.ai', 'huskyvoice.ai', 'pawa-ai.com'] },
  portugal: {
    q: 'agente de voz ia portugal',
    sites: ['teclab.pt', 'vozia.pt', 'pulsifyai.com', 'thinkopen.solutions', 'aisolutions.pt'],
  },
  tanzania: {
    q: 'ai voice agent tanzania',
    sites: ['moranai.co.tz', 'pawa-ai.com', 'forgelabspro.com'],
  },
  ecuador: {
    q: 'agente de voz ia ecuador',
    sites: ['telconet.ec', 'simcod.ec', 'vreinn.com', 'innovacion.ec', 'nmtechstudio.com'],
  },
  'costa-rica': {
    q: 'agente de voz ia costa rica',
    sites: ['nubocr.com', 'flamiagroup.com', 'ring.cr', 'avantecds.com'],
  },
  'dominican-republic': {
    q: 'agente de voz ia república dominicana',
    sites: ['x-ianet.com', 'zypbx.com', 'gixai.do', 'gdt.do'],
  },
  panama: {
    q: 'agente de voz ia panamá',
    sites: ['inferencia.digital', 'datakorex.com', 'istmodigital.net', 'synergy.pa', 'eficsa.com'],
  },
}
