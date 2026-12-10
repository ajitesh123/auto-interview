// What people in each country type into Google, and a short summary of the page in their language.
// Source: docs/research/markets/keywords-by-country-2026-12-10.md (Google suggestions and first
// pages read with each country's settings on 10 Dec 2026).
// Rules: `terms` are real suggestions we saw, never invented. `text` restates facts already on the
// English page (same sources); it adds no new claim. Have a native speaker review a block before
// expanding it into a full local-language page.

export type LocalBlock = {
  /** BCP 47 language tag for the lang attribute. */
  lang: string
  dir?: 'rtl'
  /** Language name in English, for the section label. */
  label: string
  /** Search terms people use, as seen in Google suggestions. */
  terms: string[]
  /** Local-language heading, summary, one question and answer, and button label. Omitted for English-speaking markets. */
  h2?: string
  text?: string
  q?: string
  a?: string
  cta?: string
}

const PRICE_ES =
  'Tough Tongue AI (nuestro producto) cobra un precio único de 0,04 a 0,05 dólares por minuto según el volumen: 1.000 minutos al mes son entre 40 y 50 dólares.'
const ES_TERMS = [
  'agente de voz ia',
  'agente ia para responder llamadas',
  'llamadas con inteligencia artificial',
  'crear call center con ia',
  'bot de llamadas',
]
const es = (h2: string, text: string): LocalBlock => ({
  lang: 'es',
  label: 'Spanish',
  terms: ES_TERMS,
  h2,
  text,
  q: '¿Cuánto cuesta un agente de voz con IA?',
  a: PRICE_ES,
  cta: 'Agenda una demo gratis',
})

const PRICE_AR =
  'يقدّم Tough Tongue AI (منتجنا) سعرًا واحدًا من 0.04 إلى 0.05 دولار للدقيقة حسب حجم المكالمات، أي 40 إلى 50 دولارًا لكل 1000 دقيقة شهريًا.'
const AR_TERMS = [
  'وكيل ذكاء اصطناعي صوتي',
  'برنامج مكالمات الذكاء الاصطناعي',
  'الرد الآلي على المكالمات بالذكاء الاصطناعي',
  'كول سنتر ذكاء اصطناعي',
]
const ar = (h2: string, text: string, extra: string[] = []): LocalBlock => ({
  lang: 'ar',
  dir: 'rtl',
  label: 'Arabic',
  terms: [...AR_TERMS, ...extra],
  h2,
  text,
  q: 'كم تكلفة وكيل صوتي بالذكاء الاصطناعي؟',
  a: PRICE_AR,
  cta: 'احجز عرضًا تجريبيًا مجانيًا',
})

export const LOCAL: Record<string, LocalBlock> = {
  'saudi-arabia': ar(
    'وكيل صوتي بالذكاء الاصطناعي في السعودية: الأنظمة واللغات والأسعار',
    'يمكن استخدام وكيل صوتي بالذكاء الاصطناعي في المملكة للرد على المكالمات وإجرائها. التسويق الهاتفي يتطلب موافقة مسبقة من العميل وفق نظام حماية البيانات الشخصية الذي تشرف عليه سدايا، ولدى هيئة الاتصالات والفضاء والتقنية ضوابط للحد من المكالمات والرسائل الاقتحامية. لذلك يناسب الوكيل الصوتي العملاء الذين طلبوا التواصل: الاستفسارات، العملاء الحاليون، والمواعيد.',
    ['كول سنتر سحابي السعودية', 'voice ai saudi arabia']
  ),
  qatar: ar(
    'وكيل صوتي بالذكاء الاصطناعي في قطر',
    'تشترط المادة 22 من القانون رقم 13 لسنة 2016 موافقة مسبقة قبل التسويق المباشر عبر وسائل الاتصال، وأن تتضمن الرسالة هوية المرسل، وأنها تسويقية، وطريقة لإيقافها.',
    ['شركات ذكاء اصطناعي في قطر']
  ),
  kuwait: ar(
    'وكيل صوتي بالذكاء الاصطناعي في الكويت',
    'لا يوجد في الكويت قانون موحّد لحماية البيانات. لائحة حماية خصوصية البيانات الصادرة عن هيئة الاتصالات CITRA (القرار رقم 26 لسنة 2024) تطبّق على مزودي خدمات الاتصالات والإنترنت المرخّصين، وتصل التزاماتها إليك عبر شروط مزود الخدمة. اكتب الموافقة وخيار الإيقاف في عقودك.',
    ['شركات ذكاء اصطناعي في الكويت']
  ),
  bahrain: ar(
    'وكيل صوتي بالذكاء الاصطناعي في البحرين',
    'قانون حماية البيانات الشخصية (رقم 30 لسنة 2018) نافذ منذ 1 أغسطس 2019، وفي أكتوبر 2026 نبّهت هيئة حماية البيانات الشخصية الشركات إلى ضرورة الحصول على موافقة واضحة ومحددة قبل استخدام بيانات الأفراد في الإعلانات أو التسويق المباشر. وللفرد حق الاعتراض على التسويق المباشر.'
  ),
  oman: ar(
    'وكيل صوتي بالذكاء الاصطناعي في سلطنة عُمان',
    'يشترط قانون حماية البيانات الشخصية (المرسوم السلطاني 6/2022، النافذ بالكامل منذ 5 فبراير 2026) موافقة كتابية قبل إرسال مواد إعلانية أو تسويقية. وشدّدت هيئة تنظيم الاتصالات قواعد المكالمات والرسائل الترويجية بغرامات تصل إلى 30 ألف ريال عُماني في بعض المخالفات.'
  ),
  egypt: ar(
    'وكيل صوتي وكول سنتر بالذكاء الاصطناعي في مصر',
    'يشترط قانون حماية البيانات الشخصية رقم 151 لسنة 2020 موافقة مسبقة قبل التسويق الإلكتروني المباشر، مع ذكر هوية المرسل والغرض. ومنذ صدور اللائحة التنفيذية في 1 نوفمبر 2025 يحتاج التسويق الإلكتروني المباشر إلى ترخيص أو تصريح خاص من مركز حماية البيانات الشخصية، مع سجل إلكتروني يثبت الموافقات.',
    ['ai call center egypt', 'شركات تلي سيلز في مصر', 'صوت ذكاء اصطناعي مصري']
  ),
  jordan: ar(
    'وكيل صوتي بالذكاء الاصطناعي في الأردن',
    'قانون حماية البيانات الشخصية رقم 24 لسنة 2023 نافذ منذ 17 مارس 2024، ولا يجيز معالجة البيانات الشخصية إلا بموافقة مسبقة من صاحبها ما لم يسمح القانون بغير ذلك، ويشمل البيانات التي جُمعت قبل نفاذه. نقل البيانات لأغراض التسويق يحتاج إلى موافقة على ذلك الغرض.'
  ),
  israel: {
    lang: 'he',
    dir: 'rtl',
    label: 'Hebrew',
    terms: [
      'בוט קולי לעסקים',
      'בוט קולי בעברית',
      'סוכן קולי ai לעסקים בישראל',
      'שירות לקוחות בינה מלאכותית',
    ],
    h2: 'סוכן קולי AI לעסקים בישראל: חוקים, שפות ומחירים',
    text: 'מאז 1 בינואר 2023 פועל מאגר "אל תתקשרו אליי" של הרשות להגנת הצרכן והסחר ההוגן, ואסור לפנות בשיחות שיווק למספרים הרשומים בו. לפי חוק התקשורת ("חוק הספאם"), פרסום באמצעות מערכת חיוג אוטומטי מחייב הסכמה מראש. חשוב לדעת: ברשימת השפות הפומבית של Tough Tongue AI, עברית נתמכת כרגע בזיהוי דיבור בלבד; אנגלית, ערבית ורוסית נתמכות במלואן.',
    q: 'כמה עולה סוכן קולי AI?',
    a: 'Tough Tongue AI (המוצר שלנו) גובה מחיר אחד של 0.04 עד 0.05 דולר לדקה לפי היקף: 1,000 דקות בחודש הן 40 עד 50 דולר.',
    cta: 'קבעו הדגמה חינם',
  },
  morocco: {
    lang: 'fr',
    label: 'French',
    terms: [
      'agent vocal ia prospection',
      'agent vocal ia immobilier',
      'agent vocal ia gratuit',
      'cold calling maroc',
    ],
    h2: 'Agent vocal IA au Maroc : règles, langues et prix',
    text: 'L’article 10 de la loi 09-08 interdit la prospection directe par automate d’appel, fax ou courrier électronique sans le consentement préalable de la personne. Les traitements de données personnelles doivent être déclarés à la CNDP avant de commencer. Un agent vocal IA convient donc aux prospects qui ont demandé à être rappelés, aux clients existants et à l’accueil téléphonique.',
    q: 'Combien coûte un agent vocal IA ?',
    a: 'Tough Tongue AI (notre produit) applique un tarif unique de 0,04 à 0,05 dollar la minute selon le volume, soit 40 à 50 dollars pour 1 000 minutes par mois.',
    cta: 'Réserver une démo gratuite',
  },
  france: {
    lang: 'fr',
    label: 'French',
    terms: [
      'agent vocal ia prospection',
      'standard téléphonique ia',
      'accueil téléphonique ia',
      'loi démarchage téléphonique 2026',
      'démarchage téléphonique interdiction 2026',
    ],
    h2: 'Agent vocal IA et démarchage téléphonique en France : ce que dit la loi depuis 2026',
    text: 'Depuis le 11 août 2026, le démarchage téléphonique est interdit par défaut : une entreprise ne peut appeler un consommateur que s’il a donné son consentement préalable, sauf exceptions limitées, et Bloctel a cessé d’exister le même jour. Un contrat conclu après un appel non conforme n’est pas valable. Un agent vocal IA reste utile pour l’accueil téléphonique, les prospects qui ont donné leur accord et les clients existants.',
    q: 'Combien coûte un agent vocal IA ?',
    a: 'Tough Tongue AI (notre produit) applique un tarif unique de 0,04 à 0,05 dollar la minute selon le volume, soit 40 à 50 dollars pour 1 000 minutes par mois.',
    cta: 'Réserver une démo gratuite',
  },
  mexico: es(
    'Agente de voz con IA en México: reglas, idiomas y precios',
    'En México puedes usar un agente de voz con IA para hacer y contestar llamadas. Antes de llamar con ofertas, depura tu lista contra el REPEP de Profeco (las empresas tienen 30 días para dejar de llamar) y, si vendes servicios financieros, contra el REUS de Condusef. Usar datos personales para publicidad requiere un consentimiento específico.'
  ),
  colombia: es(
    'Agente de voz con IA en Colombia: reglas, idiomas y precios',
    'Sí se pueden hacer llamadas con inteligencia artificial en Colombia, dentro de los horarios y canales que fija la Ley 2300 de 2023 (“Dejen de Fregar”), sin contacto los domingos ni festivos. Desde el 10 de abril de 2024 debes respetar el Registro de Números Excluidos de la CRC, donde cada persona elige qué canales bloquea.'
  ),
  chile: es(
    'Agente de voz con IA en Chile: reglas, idiomas y precios',
    'Desde el 13 de agosto de 2025 las llamadas comerciales no solicitadas deben salir de un número con prefijo 809 y las dirigidas a clientes con contrato, de un prefijo 600. Las personas pueden bloquear a una empresa con la herramienta “No Molestar” del SERNAC, y la Ley 21.719 de datos personales entra en vigencia en diciembre de 2026.'
  ),
  argentina: es(
    'Agente de voz con IA en Argentina: reglas, idiomas y precios',
    'En Argentina no se puede llamar con publicidad a los números inscriptos en el Registro Nacional “No Llame” (Ley 26.951). Quien haga campañas debe consultar el registro al menos cada 30 días; la autoridad de aplicación es la Agencia de Acceso a la Información Pública.'
  ),
  peru: es(
    'Agente de voz con IA en Perú: reglas, idiomas y precios',
    'En Perú están prohibidas las llamadas comerciales sin consentimiento previo dado por iniciativa del propio consumidor: la empresa tampoco puede hacer un “primer contacto” para pedirlo. Indecopi puede multar con hasta 450 UIT. Por eso un agente de voz con IA se usa para contestar llamadas y para atender a quienes pidieron ser contactados.'
  ),
  uruguay: es(
    'Agente de voz con IA en Uruguay: reglas, idiomas y precios',
    'En Uruguay es obligatorio registrarse ante la URSEC y consultar el Registro Nacional “No llame” antes de cada contacto de venta o publicidad, también si llamas desde el exterior. La llamada debe salir de un número visible o identificar a la empresa.'
  ),
  ecuador: es(
    'Agente de voz con IA en Ecuador: reglas, idiomas y precios',
    'La Ley Orgánica de Protección de Datos Personales exige el consentimiento libre e informado para usar los datos de clientes, con sanciones de hasta el 1% de la facturación anual desde mayo de 2023. La Arcotel dispuso que las llamadas comerciales identifiquen al remitente.'
  ),
  'costa-rica': es(
    'Agente de voz con IA en Costa Rica: reglas, idiomas y precios',
    'Los datos personales se rigen por la Ley 8968 y la Prodhab. En junio de 2026 la Sutel aprobó medidas contra las llamadas fraudulentas que incluyen la autenticación de llamadas, así que llama solo desde números asignados a tu empresa. En cobranza, la Prodhab prohíbe contactar a terceros.'
  ),
  'dominican-republic': es(
    'Agente de voz con IA en República Dominicana: reglas, idiomas y precios',
    'El Indotel tiene una norma sobre el uso de las telecomunicaciones para el cobro de deudas que fija el horario y la cantidad de contactos permitidos, y considera uso indebido las llamadas en horas de la noche. Ha sancionado a gestoras de cobro por llamadas excesivas y a lugares de trabajo.'
  ),
  panama: es(
    'Agente de voz con IA en Panamá: reglas, idiomas y precios',
    'La Ley 81 de 2019, reglamentada por el Decreto Ejecutivo 285 de 2021, exige un consentimiento previo, informado y trazable para tratar datos personales. La ANTAI recibe las denuncias y puede ordenar que se deje de tratar los datos.'
  ),
  spain: {
    ...es(
      'Agente de voz con IA en España: qué dice la ley y cuánto cuesta',
      'En España, el artículo 66.1 de la Ley General de Telecomunicaciones prohíbe las llamadas comerciales no deseadas salvo consentimiento previo u otra base del RGPD, y las llamadas automáticas sin intervención humana necesitan siempre consentimiento previo. Hay que consultar la Lista Robinson, y desde junio de 2025 no se pueden usar números móviles corrientes para llamadas comerciales.'
    ),
    terms: [...ES_TERMS, 'voz ia española', 'ai voice agent spanish'],
  },
  brazil: {
    lang: 'pt-BR',
    label: 'Portuguese',
    terms: ['ligações com ia', 'agente virtual de voz', 'ia de voz brasil', 'atendente virtual'],
    h2: 'Agente de voz com IA no Brasil: regras, idiomas e preços',
    text: 'No Brasil, as ligações com IA seguem a LGPD e, para operadoras de telecomunicações e bancos (crédito consignado), a lista “Não Me Perturbe”. Atenção: o prefixo 0303 para telemarketing deixou de ser exigido pela Anatel em agosto de 2025, embora muitos guias ainda o citem. A Anatel também atua contra chamadas automáticas curtas em massa.',
    q: 'Quanto custa um agente de voz com IA?',
    a: 'O Tough Tongue AI (nosso produto) cobra um preço único de 0,04 a 0,05 dólar por minuto conforme o volume: 1.000 minutos por mês custam de 40 a 50 dólares.',
    cta: 'Agende uma demonstração gratuita',
  },
  portugal: {
    lang: 'pt-PT',
    label: 'Portuguese',
    terms: ['agente de voz ia', 'ia voz portuguesa', 'atendente virtual', 'ligações com ia'],
    h2: 'Agente de voz com IA em Portugal: regras, línguas e preços',
    text: 'Em Portugal, o artigo 13.º-A da Lei n.º 41/2004 exige consentimento prévio e expresso para marketing direto automatizado dirigido a pessoas singulares. Para pessoas coletivas aplica-se um regime de oposição, com uma lista nacional a cargo da DGC que as entidades devem consultar.',
    q: 'Quanto custa um agente de voz com IA?',
    a: 'O Tough Tongue AI (o nosso produto) cobra um preço único de 0,04 a 0,05 dólares por minuto consoante o volume: 1000 minutos por mês custam entre 40 e 50 dólares.',
    cta: 'Marcar uma demonstração gratuita',
  },
  italy: {
    lang: 'it',
    label: 'Italian',
    terms: [
      'voicebot cos’è',
      'assistente telefonico ai',
      'call center con intelligenza artificiale',
      'agente vocale ai',
    ],
    h2: 'Agente vocale AI e voicebot in Italia: regole, lingue e prezzi',
    text: 'In Italia i numeri iscritti al Registro Pubblico delle Opposizioni, cellulari compresi, non possono essere chiamati per telemarketing, né da operatori umani né con chiamate automatizzate. L’iscrizione annulla i consensi dati in precedenza. Gli operatori devono consultare il registro ogni mese e prima di ogni campagna.',
    q: 'Quanto costa un agente vocale AI?',
    a: 'Tough Tongue AI (il nostro prodotto) applica un prezzo unico da 0,04 a 0,05 dollari al minuto in base al volume: 1.000 minuti al mese costano da 40 a 50 dollari.',
    cta: 'Prenota una demo gratuita',
  },
  netherlands: {
    lang: 'nl',
    label: 'Dutch',
    terms: [
      'ai telefoniste',
      'ai voice agent nederland',
      'ai telefoonassistent',
      'ai laten bellen',
    ],
    h2: 'AI-telefoniste en AI voice agent in Nederland: regels, talen en prijzen',
    text: 'In Nederland mag je consumenten en zzp’ers sinds 1 juli 2021 alleen bellen voor verkoop als ze vooraf uitdrukkelijk toestemming hebben gegeven; het Bel-me-niet Register is toen afgeschaft. Sinds 1 juli 2026 geldt dat ook voor bestaande klanten. De ACM handhaaft en de bewijslast ligt bij de beller. Voor inkomende gesprekken is een AI-telefoniste gewoon toegestaan.',
    q: 'Wat kost een AI voice agent?',
    a: 'Tough Tongue AI (ons product) rekent één prijs van 0,04 tot 0,05 dollar per minuut, afhankelijk van het volume: 1.000 minuten per maand kost 40 tot 50 dollar.',
    cta: 'Plan een gratis demo',
  },
  belgium: {
    lang: 'nl',
    label: 'Dutch',
    terms: ['ai telefoniste', 'ai voice agent', 'agent vocal ia', 'voicebot'],
    h2: 'AI voice agent in België: regels, talen en prijzen',
    text: 'In België moet elk bedrijf dat telefonische verkoopcampagnes voert een licentie nemen op de Bel-me-niet-meer-lijst (Do Not Call Me) en de nummers op die lijst schrappen. Ook bedrijven kunnen hun nummer registreren, dus de regel geldt voor B2B én B2C. In het parlement ligt een voorstel voor een opt-in-systeem.',
    q: 'Wat kost een AI voice agent?',
    a: 'Tough Tongue AI (ons product) rekent één prijs van 0,04 tot 0,05 dollar per minuut, afhankelijk van het volume: 1.000 minuten per maand kost 40 tot 50 dollar.',
    cta: 'Plan een gratis demo',
  },
  switzerland: {
    lang: 'de-CH',
    label: 'German',
    terms: [
      'ki telefonassistent schweiz',
      'ki telefonassistent schweizerdeutsch',
      'ki telefonassistent kosten',
      'voicebot anbieter',
    ],
    h2: 'KI-Telefonassistent in der Schweiz: Regeln, Sprachen und Kosten',
    text: 'In der Schweiz sind Werbeanrufe an Nummern mit Sterneintrag und, seit dem 1. Januar 2021, an Nummern ohne Verzeichniseintrag unlauter, ausser es besteht eine Geschäftsbeziehung (Art. 3 Abs. 1 lit. u UWG). Automatisierte Werbeanrufe brauchen eine Einwilligung, und die angezeigte Nummer muss im Verzeichnis eingetragen sein. Für eingehende Anrufe ist ein KI-Telefonassistent ohne Weiteres einsetzbar.',
    q: 'Was kostet ein KI-Telefonassistent?',
    a: 'Tough Tongue AI (unser Produkt) verrechnet einen einzigen Preis von 0.04 bis 0.05 US-Dollar pro Minute je nach Volumen: 1000 Minuten im Monat kosten 40 bis 50 US-Dollar.',
    cta: 'Kostenlose Demo buchen',
  },
  poland: {
    lang: 'pl',
    label: 'Polish',
    terms: ['voicebot cena', 'voicebot co to', 'asystent głosowy ai po polsku', 'bot dzwoniący'],
    h2: 'Voicebot i asystent głosowy AI w Polsce: przepisy, języki i cena',
    text: 'Od 10 listopada 2024 r. art. 398 Prawa komunikacji elektronicznej zakazuje marketingu bezpośredniego przez telefon i automatyczne systemy wywołujące bez uprzedniej zgody. Nie wolno też dzwonić po to, żeby taką zgodę uzyskać. Przepisy egzekwują UKE, UOKiK i UODO. Voicebot sprawdza się więc przy połączeniach przychodzących i u osób, które same poprosiły o kontakt.',
    q: 'Ile kosztuje voicebot?',
    a: 'Tough Tongue AI (nasz produkt) ma jedną cenę: od 0,04 do 0,05 dolara za minutę zależnie od wolumenu, czyli 40–50 dolarów za 1000 minut miesięcznie.',
    cta: 'Umów bezpłatne demo',
  },
  sweden: {
    lang: 'sv',
    label: 'Swedish',
    terms: ['ai telefonist', 'ai receptionist sverige', 'ai kundtjänst', 'ai samtal'],
    h2: 'AI-telefonist i Sverige: regler, språk och pris',
    text: 'Företag förväntas kontrollera nummer mot spärregistret NIX-Telefon. Sedan 1 september 2018 gäller ett skriftlighetskrav: ett avtal efter ett säljsamtal är giltigt först när konsumenten har accepterat erbjudandet skriftligen efter samtalet. Regeringen utreder ett förbud mot telefonförsäljning. Observera att svenska ännu inte finns med i Tough Tongue AI:s offentliga språklista; engelska stöds.',
    q: 'Vad kostar en AI-telefonist?',
    a: 'Tough Tongue AI (vår produkt) har ett pris på 0,04 till 0,05 dollar per minut beroende på volym: 1 000 minuter i månaden kostar 40 till 50 dollar.',
    cta: 'Boka en gratis demo',
  },
  hungary: {
    lang: 'hu',
    label: 'Hungarian',
    terms: ['hangalapú ai asszisztens', 'voicebot', 'ai call center'],
    h2: 'Hangalapú AI asszisztens Magyarországon: szabályok, nyelvek és árak',
    text: 'Magyarországon természetes személynek közvetlen üzletszerzés céljából csak előzetes, kifejezett hozzájárulással lehet reklámot közölni (Grt.). Az NMHH szerint a hozzájárulást kérő megkeresés is jogellenes, a NAIH pedig csatornánként külön hozzájárulást vár el, így a telefonra is.',
    q: 'Mennyibe kerül egy AI hangasszisztens?',
    a: 'A Tough Tongue AI (a mi termékünk) egyetlen árat alkalmaz: percenként 0,04–0,05 dollár a forgalomtól függően, azaz havi 1000 perc 40–50 dollár.',
    cta: 'Ingyenes demó foglalása',
  },
  turkey: {
    lang: 'tr',
    label: 'Turkish',
    terms: [
      'yapay zeka çağrı merkezi',
      'yapay zeka çağrı merkezi asistanı',
      'yapay zeka destekli çağrı merkezi',
      'sesli karşılama botu',
    ],
    h2: 'Türkiye’de yapay zeka çağrı merkezi ve sesli asistan: kurallar, diller ve fiyat',
    text: 'Türkiye’de 6563 sayılı Kanun’a göre telefon aramaları dahil ticari elektronik iletiler için alıcının önceden onayı gerekir ve bu onay İleti Yönetim Sistemi’ne (İYS) kaydedilmelidir. Kural, Türkiye’deki kişilere ulaşan yurt dışındaki şirketler için de geçerlidir.',
    q: 'Yapay zeka sesli asistan ne kadar?',
    a: 'Tough Tongue AI (bizim ürünümüz) hacme göre dakikası 0,04–0,05 dolar olan tek bir fiyat uygular: ayda 1.000 dakika 40–50 dolar eder.',
    cta: 'Ücretsiz demo planlayın',
  },
  kazakhstan: {
    lang: 'ru',
    label: 'Russian',
    terms: [
      'голосовой робот',
      'ии оператор колл центра',
      'ии-ассистент для колл центра',
      'внедрение ии в колл центр',
    ],
    h2: 'Голосовой робот и ИИ-оператор колл-центра в Казахстане: правила, языки и цена',
    text: 'Закон о персональных данных требует согласия субъекта. С 25 августа 2026 года для автоматизированной обработки действуют отдельные требования к согласию и возражению, а размещение номера в открытом доступе не считается согласием на его сбор и обработку. Звонки от юридических лиц получают маркировку. Русский язык поддерживается; казахского в публичном списке Tough Tongue AI пока нет.',
    q: 'Сколько стоит голосовой ИИ-агент?',
    a: 'Tough Tongue AI (наш продукт) берёт единую цену 0,04–0,05 доллара за минуту в зависимости от объёма: 1000 минут в месяц стоят 40–50 долларов.',
    cta: 'Записаться на бесплатное демо',
  },
  indonesia: {
    lang: 'id',
    label: 'Indonesian',
    terms: [
      'telepon ai indonesia',
      'ai call center indonesia',
      'telemarketing ai agent',
      'robot telepon',
    ],
    h2: 'Agen suara AI dan telepon AI di Indonesia: aturan, bahasa, dan harga',
    text: 'UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi mensyaratkan persetujuan yang eksplisit, tertulis atau terekam. Peraturan Pemerintah No. 33 Tahun 2026 berlaku mulai 16 Januari 2027 dan melarang persetujuan yang digabung dengan syarat umum. Untuk produk keuangan, aturan OJK melarang penawaran lewat telepon tanpa persetujuan konsumen lebih dulu. Bahasa Indonesia didukung penuh.',
    q: 'Berapa biaya agen suara AI?',
    a: 'Tough Tongue AI (produk kami) memakai satu harga, 0,04 sampai 0,05 dolar AS per menit sesuai volume: 1.000 menit per bulan berarti 40 sampai 50 dolar.',
    cta: 'Jadwalkan demo gratis',
  },
  vietnam: {
    lang: 'vi',
    label: 'Vietnamese',
    terms: [
      'callbot là gì',
      'voicebot là gì',
      'ai gọi điện tự động',
      'trợ lý ảo trả lời điện thoại',
    ],
    h2: 'Callbot AI và gọi điện tự động tại Việt Nam: quy định, ngôn ngữ và giá',
    text: 'Nghị định 91/2020/NĐ-CP yêu cầu phải có sự đồng ý trước của người nhận đối với cuộc gọi quảng cáo, cấm gọi đến số trong Danh sách không quảng cáo, chỉ được gọi tối đa 1 cuộc trong 24 giờ cho một số và trong khung giờ 8 giờ đến 17 giờ, trừ khi người nhận đồng ý khác. Tiếng Việt được hỗ trợ đầy đủ.',
    q: 'Callbot AI giá bao nhiêu?',
    a: 'Tough Tongue AI (sản phẩm của chúng tôi) áp dụng một mức giá từ 0,04 đến 0,05 USD mỗi phút tùy theo sản lượng: 1.000 phút mỗi tháng là 40 đến 50 USD.',
    cta: 'Đặt lịch demo miễn phí',
  },
  thailand: {
    lang: 'th',
    label: 'Thai',
    terms: ['ai โทรหาลูกค้า', 'คอลเซ็นเตอร์ ai', 'voicebot', 'ai callbot ภาษาไทย'],
    h2: 'AI โทรหาลูกค้าและคอลเซ็นเตอร์ AI ในประเทศไทย: กฎหมาย ภาษา และราคา',
    text: 'การโทรทำการตลาดในไทยเกี่ยวข้องกับกฎหมายสามฉบับ ได้แก่ พ.ร.บ.ขายตรงและตลาดแบบตรง พ.ร.บ.คุ้มครองผู้บริโภค และ พ.ร.บ.คุ้มครองข้อมูลส่วนบุคคล ร่างแนวทางของ สคส. เมื่อเดือนกรกฎาคม 2569 ระบุว่าความยินยอมด้านการตลาดต้องแยกจากสัญญาบริการ ไม่ติ๊กไว้ล่วงหน้า และยกเลิกได้จริง รองรับภาษาไทยเต็มรูปแบบ',
    q: 'AI โทรหาลูกค้าราคาเท่าไร',
    a: 'Tough Tongue AI (ผลิตภัณฑ์ของเรา) คิดราคาเดียว 0.04 ถึง 0.05 ดอลลาร์สหรัฐต่อนาทีตามปริมาณ: 1,000 นาทีต่อเดือนเท่ากับ 40 ถึง 50 ดอลลาร์',
    cta: 'นัดเดโมฟรี',
  },
  'hong-kong': {
    lang: 'zh-HK',
    label: 'Chinese (Hong Kong)',
    terms: ['ai 客服 香港', 'ai 電話客服', 'voicebot for call center', 'ai call centre'],
    h2: '香港 AI 語音客服及 AI 電話：規例、語言與收費',
    text: '香港的拒收訊息登記冊涵蓋預錄電話訊息，真人對真人的電話不在登記冊範圍內。《個人資料（私隱）條例》第 6A 部規定，使用個人資料作直接促銷前須取得同意。AI 語音通話是否屬於「預錄訊息」未有明確說法，建議當作適用並徵詢法律意見。Tough Tongue AI 公開語言列表目前支援英語及中文語音，廣東話僅支援語音識別。',
    q: 'AI 語音客服收費多少？',
    a: 'Tough Tongue AI（我們的產品）按用量收取單一價格，每分鐘 0.04 至 0.05 美元：每月 1,000 分鐘即 40 至 50 美元。',
    cta: '預約免費示範',
  },
  japan: {
    lang: 'ja',
    label: 'Japanese',
    terms: [
      'ai コールセンター 導入 事例',
      'ボイスボットとは',
      'ai 架電 サービス',
      'ai 電話 自動応答',
    ],
    h2: '日本でのAI電話・ボイスボット：ルール、言語、料金',
    text: '特定商取引法では、電話勧誘販売の際、勧誘に先立って事業者名、勧誘が目的であること、商品やサービスの種類を告げる必要があります。契約しない意思を示した人への再勧誘は禁止されています。目的を告げずに電話をかけさせる方法も電話勧誘販売に含まれます。日本語に対応しています。',
    q: 'AIボイスエージェントの料金は？',
    a: 'Tough Tongue AI（当社製品）は利用量に応じて1分あたり0.04〜0.05米ドルの単一料金です。月1,000分で40〜50米ドルになります。',
    cta: '無料デモを予約',
  },
  'south-korea': {
    lang: 'ko',
    label: 'Korean',
    terms: ['ai 콜센터 솔루션', 'ai 콜센터 구축', 'ai 콜봇 서비스', 'ai 전화 상담원'],
    h2: '한국의 AI 콜센터·AI 콜봇: 규정, 언어, 요금',
    text: '방문판매법에 따라 전화권유판매업자는 신고를 하고, 공정거래위원회의 수신거부의사 등록시스템(두낫콜)을 확인해야 하며, 통화 내용을 보존해야 합니다. 정보통신망법은 음성 전화로 권유할 때 개인정보 수집 출처를 수신자에게 알리도록 합니다. 한국어를 지원합니다.',
    q: 'AI 콜봇 요금은 얼마인가요?',
    a: 'Tough Tongue AI(당사 제품)는 사용량에 따라 분당 0.04~0.05달러의 단일 요금을 적용합니다. 월 1,000분이면 40~50달러입니다.',
    cta: '무료 데모 예약',
  },
  bangladesh: {
    lang: 'bn',
    label: 'Bengali',
    terms: [
      'ai call assistant bangladesh',
      'ai voice agent bangla',
      'বাংলা ভয়েস ai',
      'ai call center',
    ],
    h2: 'বাংলাদেশে এআই ভয়েস এজেন্ট ও এআই কল: নিয়ম, ভাষা ও দাম',
    text: 'ব্যক্তিগত উপাত্ত সুরক্ষা অধ্যাদেশ ২০২৫ অনুযায়ী ব্যক্তিগত তথ্য প্রক্রিয়াকরণে তথ্যের মালিকের স্পষ্ট সম্মতি প্রয়োজন। বিটিআরসি-র নির্দেশে মোবাইল অপারেটররা প্রচারণামূলক বার্তা বন্ধের জন্য ডু নট ডিস্টার্ব সেবা চালু রেখেছে। বাংলা ভাষা সম্পূর্ণভাবে সমর্থিত।',
    q: 'এআই ভয়েস এজেন্টের খরচ কত?',
    a: 'Tough Tongue AI (আমাদের পণ্য) ব্যবহারের পরিমাণ অনুযায়ী প্রতি মিনিটে ০.০৪ থেকে ০.০৫ ডলারের একটিই মূল্য নেয়: মাসে ১,০০০ মিনিটে ৪০ থেকে ৫০ ডলার।',
    cta: 'বিনামূল্যে ডেমো বুক করুন',
  },
  // English-speaking markets: the search terms only. Ghana, Uganda and Tanzania have no entry:
  // Google suggested no country-specific searches there on 10 Dec 2026, so the block is not shown.
  malaysia: {
    lang: 'en',
    label: 'English',
    terms: [
      'best ai voice agent malaysia',
      'ai call agent malaysia',
      'ai call center malaysia',
      'voice ai malaysia',
    ],
  },
  philippines: {
    lang: 'en',
    label: 'English',
    terms: [
      'ai call center agent software',
      'ai philippines call center',
      'ai voice filipino accent',
      'voice ai tagalog',
    ],
  },
  pakistan: {
    lang: 'en',
    label: 'English',
    terms: [
      'ai calling agent in pakistan',
      'ai voice calling agent',
      'urdu voice ai',
      'ai call center pakistan',
    ],
  },
  ireland: {
    lang: 'en',
    label: 'English',
    terms: [
      'ai voice agents ireland',
      'ai dental receptionist ireland',
      'ai call answering service',
      'ai receptionist',
    ],
  },
  'new-zealand': {
    lang: 'en',
    label: 'English',
    terms: [
      'ai receptionist new zealand',
      'ai medical receptionist nz',
      'ai phone answering service nz',
      'voice agent nz',
    ],
  },
  nigeria: {
    lang: 'en',
    label: 'English',
    terms: ['chatbot in nigeria', 'yoruba ai voice', 'pidgin ai voice'],
  },
  kenya: {
    lang: 'en',
    label: 'English',
    terms: ['chatbot kenya', 'chatbot companies in kenya', 'swahili ai voice over'],
  },
  'sri-lanka': {
    lang: 'en',
    label: 'English',
    terms: [
      'whatsapp ai chatbot sri lanka',
      'chatbot sri lanka',
      'ai companies in sri lanka',
      'ai sinhala voice over',
    ],
  },
}
