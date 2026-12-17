// ==================== DATA & CURRICULUM CONTENT (7th Grade Armenian Geometry) ====================

const TOPICS = [
  { id: 'all', label: 'Բոլոր թեմաները' },
  { id: 'basics', label: 'Եռանկյուն և դասակարգում' },
  { id: 'exterior', label: 'Արտաքին անկյուն' },
  { id: 'sas', label: '1-ին հայտանիշ (ԿԱԿ)' },
  { id: 'asa', label: '2-րդ հայտանիշ (ԱԿԱ)' },
  { id: 'perp', label: 'Ուղղահայաց' },
  { id: 'lines', label: 'Միջնագիծ, կիսորդ, բարձրություն' },
  { id: 'isosceles', label: 'Հավասարասրուն և հակադարձ' }
];

const PROBLEMS = [
  // --- 1. BASICS & CLASSIFICATION ---
  {
    id: 'p1',
    topic: 'basics',
    topicLabel: 'Եռանկյուն',
    difficulty: 'easy',
    diffLabel: 'Հեշտ',
    question: '△ABC եռանկյան կողմերն են AB = 7 սմ, BC = 9 սմ և AC = 11 սմ։ Գտի՛ր եռանկյան պարագիծը։',
    options: ['25 սմ', '27 սմ', '28 սմ', '26 սմ'],
    correct: 1,
    hint: 'Եռանկյան պարագիծը նրա բոլոր երեք կողմերի երկարությունների գումարն է՝ P = AB + BC + AC։',
    explanation: 'P = AB + BC + AC = 7 + 9 + 11 = 27 սմ։',
    teacherNote: 'Հարցրեք աշակերտին նաև՝ կա՞ արդյոք 3, 4 և 8 սմ կողմերով եռանկյուն (եռանկյան անհավասարության ինտուիցիա)։',
    svg: `<svg viewBox="0 0 300 200">
      <polygon points="150,28 45,168 260,168" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>
      <text x="145" y="20" font-size="15" font-weight="700" fill="#1e293b">A</text>
      <text x="28" y="176" font-size="15" font-weight="700" fill="#1e293b">B</text>
      <text x="266" y="176" font-size="15" font-weight="700" fill="#1e293b">C</text>
      <text x="72" y="95" font-size="13" font-weight="700" fill="#4f46e5">7 սմ</text>
      <text x="210" y="95" font-size="13" font-weight="700" fill="#4f46e5">11 սմ</text>
      <text x="140" y="186" font-size="13" font-weight="700" fill="#4f46e5">9 սմ</text>
    </svg>`
  },
  {
    id: 'p2',
    topic: 'basics',
    topicLabel: 'Եռանկյունների դասակարգում',
    difficulty: 'easy',
    diffLabel: 'Հեշտ',
    question: 'Եռանկյան անկյուններն են 35°, 55° և 90°։ Ինչպիսի՞ եռանկյուն է սա ըստ անկյունների։',
    options: ['Սուրանկյուն', 'Ուղղանկյուն', 'Բութանկյուն', 'Հավասարակողմ'],
    correct: 1,
    hint: 'Ուշադրություն դարձրու ամենամեծ անկյանը՝ 90°-ին։',
    explanation: 'Քանի որ եռանկյունն ունի ուղիղ անկյուն (90°), այն կոչվում է ուղղանկյուն եռանկյուն։',
    teacherNote: 'Հարցրեք՝ կարո՞ղ է արդյոք եռանկյունն ունենալ երկու ուղիղ կամ երկու բութ անկյուն, և ինչու ոչ։',
    svg: `<svg viewBox="0 0 300 200">
      <polygon points="65,35 65,165 245,165" fill="#ecfdf5" stroke="#059669" stroke-width="2.5"/>
      <rect x="65" y="147" width="18" height="18" fill="none" stroke="#059669" stroke-width="2"/>
      <text x="76" y="75" font-size="13" font-weight="700" fill="#065f46">55°</text>
      <text x="188" y="156" font-size="13" font-weight="700" fill="#065f46">35°</text>
      <text x="88" y="156" font-size="12" font-weight="700" fill="#065f46">90°</text>
    </svg>`
  },
  {
    id: 'p3',
    topic: 'basics',
    topicLabel: 'Եռանկյունների դասակարգում',
    difficulty: 'medium',
    diffLabel: 'Միջին',
    question: '△ABC եռանկյան մեջ AB = AC և ∠A = 115°։ Դասակարգի՛ր այս եռանկյունը և՛ ըստ կողմերի, և՛ ըստ անկյունների։',
    options: [
      'Սուրանկյուն և հավասարասրուն',
      'Բութանկյուն և հավասարասրուն',
      'Բութանկյուն և անհավասարակողմ',
      'Ուղղանկյուն և հավասարասրուն'
    ],
    correct: 1,
    hint: '115°-ը 90°-ից մեծ է (բութ անկյուն), իսկ AB = AC նշանակում է երկու կողմերը հավասար են։',
    explanation: 'Քանի որ ∠A = 115° > 90°, եռանկյունը բութանկյուն է։ Քանի որ AB = AC, այն նաև հավասարասրուն է։',
    teacherNote: 'Առաջարկեք նաև հաշվել հիմքին առընթեր անկյունները՝ (180° - 115°) / 2 = 32.5°։',
    svg: `<svg viewBox="0 0 300 200">
      <polygon points="150,82 35,160 265,160" fill="#fffbeb" stroke="#d97706" stroke-width="2.5"/>
      <line x1="88" y1="115" x2="96" y2="127" stroke="#d97706" stroke-width="2.2"/>
      <line x1="212" y1="115" x2="204" y2="127" stroke="#d97706" stroke-width="2.2"/>
      <text x="145" y="72" font-size="15" font-weight="700">A</text>
      <text x="134" y="108" font-size="13" font-weight="700" fill="#b45309">115°</text>
      <text x="20" y="168" font-size="15" font-weight="700">B</text>
      <text x="270" y="168" font-size="15" font-weight="700">C</text>
    </svg>`
  },

  // --- 2. EXTERIOR ANGLE ---
  {
    id: 'p4',
    topic: 'exterior',
    topicLabel: 'Եռանկյան արտաքին անկյուն',
    difficulty: 'easy',
    diffLabel: 'Հեշտ',
    question: '△ABC եռանկյան մեջ ∠A = 42°, ∠B = 68°։ Գտի՛ր C գագաթի արտաքին ∠BCD անկյունը։',
    options: ['70°', '110°', '100°', '120°'],
    correct: 1,
    hint: 'Եռանկյան արտաքին անկյունը հավասար է իրեն ոչ կից երկու ներքին անկյունների գումարին։',
    explanation: 'Ըստ արտաքին անկյան թեորեմի՝ ∠BCD = ∠A + ∠B = 42° + 68° = 110°։',
    teacherNote: 'Ցույց տվեք, որ կարելի է հաշվել նաև երկու քայլով՝ գտնել ∠C = 70°, ապա 180° - 70° = 110°, բայց թեորեմով ավելի արագ է։',
    svg: `<svg viewBox="0 0 320 200">
      <polygon points="120,38 40,160 210,160" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>
      <line x1="210" y1="160" x2="295" y2="160" stroke="#ef4444" stroke-width="2.5"/>
      <path d="M 210,160 L 245,160 A 35,35 0 0 0 191,131 Z" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.8"/>
      <text x="114" y="28" font-size="14" font-weight="700">A</text>
      <text x="106" y="72" font-size="13" font-weight="700" fill="#4f46e5">42°</text>
      <text x="24" y="168" font-size="14" font-weight="700">B</text>
      <text x="64" y="152" font-size="13" font-weight="700" fill="#4f46e5">68°</text>
      <text x="205" y="180" font-size="14" font-weight="700">C</text>
      <text x="292" y="180" font-size="14" font-weight="700" fill="#ef4444">D</text>
      <text x="228" y="138" font-size="14" font-weight="800" fill="#dc2626">?</text>
    </svg>`
  },
  {
    id: 'p5',
    topic: 'exterior',
    topicLabel: 'Եռանկյան արտաքին անկյուն',
    difficulty: 'medium',
    diffLabel: 'Միջին',
    question: 'C գագաթի արտաքին անկյունը 125° է, իսկ ∠A = 50°։ Գտի՛ր ∠B անկյունը։',
    options: ['55°', '65°', '75°', '85°'],
    correct: 2,
    hint: 'Արտաքին անկյունը հավասար է ∠A + ∠B։ Հետևաբար՝ ∠B = 125° − ∠A։',
    explanation: 'Քանի որ ∠BCD = ∠A + ∠B, ապա ∠B = 125° − 50° = 75°։',
    teacherNote: 'Ստուգեք նաև եռանկյան բոլոր ներքին անկյունների գումարը՝ 50° + 75° + 55° = 180°։',
    svg: `<svg viewBox="0 0 320 200">
      <polygon points="105,36 45,160 205,160" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>
      <line x1="205" y1="160" x2="295" y2="160" stroke="#ef4444" stroke-width="2.5"/>
      <path d="M 205,160 L 243,160 A 38,38 0 0 0 183,129 Z" fill="rgba(239,68,68,0.2)" stroke="#ef4444" stroke-width="1.8"/>
      <text x="100" y="26" font-size="14" font-weight="700">A</text>
      <text x="95" y="72" font-size="13" font-weight="700" fill="#4f46e5">50°</text>
      <text x="28" y="168" font-size="14" font-weight="700">B</text>
      <text x="66" y="152" font-size="14" font-weight="800" fill="#059669">?</text>
      <text x="200" y="180" font-size="14" font-weight="700">C</text>
      <text x="290" y="180" font-size="14" font-weight="700" fill="#ef4444">D</text>
      <text x="220" y="132" font-size="13" font-weight="700" fill="#dc2626">125°</text>
    </svg>`
  },
  {
    id: 'p6',
    topic: 'exterior',
    topicLabel: 'Եռանկյան արտաքին անկյուն',
    difficulty: 'hard',
    diffLabel: 'Զարգացնող',
    question: 'Հավասարասրուն △ABC եռանկյան (AB = AC) հիմքին առընթեր C գագաթի արտաքին անկյունը 115° է։ Գտի՛ր գագաթի ∠A անկյունը։',
    options: ['40°', '50°', '65°', '70°'],
    correct: 1,
    hint: 'Նախ գտիր ներքին ∠ACB անկյունը (կից է 115°-ին), ապա օգտվիր հավասարասրուն եռանկյան հատկությունից։',
    explanation: '1) ∠ACB = 180° − 115° = 65°։ 2) Քանի որ AB = AC, ապա ∠B = ∠ACB = 65°։ 3) ∠A = 180° − (65° + 65°) = 50° (կամ 115° − 65° = 50°)։',
    teacherNote: 'Հրաշալի խնդիր է, որը միավորում է արտաքին անկյունն ու հավասարասրուն եռանկյունը։',
    svg: `<svg viewBox="0 0 320 200">
      <polygon points="130,30 50,162 210,162" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.5"/>
      <line x1="210" y1="162" x2="295" y2="162" stroke="#ef4444" stroke-width="2.5"/>
      <line x1="84" y1="92" x2="96" y2="99" stroke="#7c3aed" stroke-width="2.2"/>
      <line x1="176" y1="92" x2="164" y2="99" stroke="#7c3aed" stroke-width="2.2"/>
      <text x="125" y="22" font-size="14" font-weight="700">A</text>
      <text x="124" y="64" font-size="14" font-weight="800" fill="#7c3aed">?</text>
      <text x="34" y="168" font-size="14" font-weight="700">B</text>
      <text x="206" y="180" font-size="14" font-weight="700">C</text>
      <text x="228" y="140" font-size="13" font-weight="700" fill="#dc2626">115°</text>
    </svg>`
  },

  // --- 3. 1ST CRITERION (SAS / ԿԱԿ) ---
  {
    id: 'p7',
    topic: 'sas',
    topicLabel: '1-ին հայտանիշ (ԿԱԿ)',
    difficulty: 'easy',
    diffLabel: 'Հեշտ',
    question: 'Տրված է՝ AB = DE = 6 սմ, AC = DF = 8 սմ և ∠A = ∠D = 50°։ Ո՞ր հայտանիշով են հավասար △ABC և △DEF եռանկյունները։',
    options: [
      '1-ին հայտանիշով (ԿԱԿ)',
      '2-րդ հայտանիշով (ԱԿԱ)',
      'Հավասար չեն',
      'Տվյալները բավարար չեն'
    ],
    correct: 0,
    hint: 'Ստուգի՛ր՝ տրված անկյունը արդյո՞ք գտնվում է տրված երկու կողմերի միջև։',
    explanation: '∠A-ն կազմված է AB և AC կողմերով, իսկ ∠D-ն՝ DE և DF կողմերով։ Հետևաբար եռանկյունները հավասար են 1-ին հայտանիշով (կողմ-անկյուն-կողմ)։',
    teacherNote: 'Շեշտեք «դրանց կազմած անկյունը» արտահայտությունը։',
    svg: `<svg viewBox="0 0 320 185">
      <polygon points="60,40 25,155 145,155" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
      <text x="55" y="32" font-size="13" font-weight="700">A</text>
      <text x="12" y="162" font-size="13" font-weight="700">B</text>
      <text x="148" y="162" font-size="13" font-weight="700">C</text>
      <text x="20" y="96" font-size="12" font-weight="700" fill="#4f46e5">6</text>
      <text x="108" y="96" font-size="12" font-weight="700" fill="#4f46e5">8</text>
      <text x="55" y="72" font-size="12" font-weight="700" fill="#dc2626">50°</text>

      <polygon points="215,40 180,155 300,155" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>
      <text x="210" y="32" font-size="13" font-weight="700">D</text>
      <text x="167" y="162" font-size="13" font-weight="700">E</text>
      <text x="303" y="162" font-size="13" font-weight="700">F</text>
      <text x="175" y="96" font-size="12" font-weight="700" fill="#059669">6</text>
      <text x="263" y="96" font-size="12" font-weight="700" fill="#059669">8</text>
      <text x="210" y="72" font-size="12" font-weight="700" fill="#dc2626">50°</text>
    </svg>`
  },
  {
    id: 'p8',
    topic: 'sas',
    topicLabel: '1-ին հայտանիշ (ԿԱԿ)',
    difficulty: 'medium',
    diffLabel: 'Միջին',
    question: 'AC և BD հատվածները հատվում են O կետում այնպես, որ AO = OC և BO = OD։ Եթե AB = 9 սմ, ապա որքա՞ն է CD-ն։',
    options: ['4.5 սմ', '9 սմ', '18 սմ', 'Անհնար է գտնել'],
    correct: 1,
    hint: 'Դիտարկի՛ր △AOB և △COD եռանկյունները։ Ի՞նչ կարող ես ասել ∠AOB և ∠COD անկյունների մասին։',
    explanation: 'AO = OC, BO = OD (ըստ պայմանի), և ∠AOB = ∠COD (որպես հակադիր անկյուններ)։ Ըստ 1-ին հայտանիշի (ԿԱԿ)՝ △AOB = △COD, ուստի CD = AB = 9 սմ։',
    teacherNote: 'Հակադիր անկյունների «թաքնված պայմանը» խնդիրներում ամենահաճախ հանդիպող հնարքներից է։',
    svg: `<svg viewBox="0 0 300 190">
      <line x1="45" y1="40" x2="255" y2="150" stroke="#4f46e5" stroke-width="2.4"/>
      <line x1="45" y1="150" x2="255" y2="40" stroke="#4f46e5" stroke-width="2.4"/>
      <line x1="45" y1="40" x2="45" y2="150" stroke="#059669" stroke-width="2.6"/>
      <line x1="255" y1="40" x2="255" y2="150" stroke="#ef4444" stroke-width="2.6" stroke-dasharray="5,3"/>
      <text x="32" y="34" font-size="14" font-weight="700">A</text>
      <text x="32" y="166" font-size="14" font-weight="700">B</text>
      <text x="258" y="166" font-size="14" font-weight="700">C</text>
      <text x="258" y="34" font-size="14" font-weight="700">D</text>
      <text x="145" y="80" font-size="14" font-weight="700" fill="#1e293b">O</text>
      <text x="12" y="100" font-size="13" font-weight="700" fill="#059669">9 սմ</text>
      <text x="262" y="100" font-size="14" font-weight="800" fill="#dc2626">?</text>
      <circle cx="150" cy="95" r="3.5" fill="#1e293b"/>
    </svg>`
  },
  {
    id: 'p9',
    topic: 'sas',
    topicLabel: '1-ին հայտանիշ · Թակարդ',
    difficulty: 'hard',
    diffLabel: 'Զարգացնող',
    question: 'Հայտնի է, որ AB = DE = 7 սմ, BC = EF = 5 սմ և ∠A = ∠D = 40°։ Կարո՞ղ ենք պնդել, որ △ABC = △DEF։',
    options: [
      'Այո, 1-ին հայտանիշով',
      'Այո, 2-րդ հայտանիշով',
      'Ոչ, քանի որ անկյունը այդ կողմերի միջև չէ',
      'Այո, եթե եռանկյունները սուրանկյուն են'
    ],
    correct: 2,
    hint: 'Ո՞ր կողմերն են կազմում ∠A անկյունը։ AB-ն և AC-ն, ոչ թե BC-ն։',
    explanation: '∠A անկյունը գտնվում է AB և AC կողմերի միջև, այլ ոչ թե AB և BC կողմերի։ «Կողմ-կողմ-անկյուն» (ԿԿԱ) հայտանիշ գոյություն չունի (կարող են ստացվել 2 տարբեր եռանկյուններ)։',
    teacherNote: 'Բացեք «Լաբորատորիա → 3. Հավասարության հայտանիշներ → ԿԿԱ թակարդ» բաժինը՝ սա տեսողականորեն ցույց տալու համար։',
    svg: `<svg viewBox="0 0 300 185">
      <polygon points="40,150 155,40 205,150" fill="rgba(79,70,229,0.1)" stroke="#4f46e5" stroke-width="2.4"/>
      <line x1="155" y1="40" x2="118" y2="150" stroke="#ef4444" stroke-width="2.4" stroke-dasharray="5,4"/>
      <text x="26" y="156" font-size="14" font-weight="700">A</text>
      <text x="150" y="30" font-size="14" font-weight="700">B</text>
      <text x="208" y="158" font-size="14" font-weight="700">C₁</text>
      <text x="108" y="168" font-size="13" font-weight="700" fill="#dc2626">C₂</text>
      <text x="78" y="88" font-size="13" font-weight="700" fill="#4f46e5">7</text>
      <text x="186" y="96" font-size="13" font-weight="700" fill="#4f46e5">5</text>
      <text x="122" y="106" font-size="12" font-weight="700" fill="#dc2626">5</text>
      <text x="64" y="143" font-size="12" font-weight="700" fill="#059669">40°</text>
    </svg>`
  },

  // --- 4. 2ND CRITERION (ASA / ԱԿԱ) ---
  {
    id: 'p10',
    topic: 'asa',
    topicLabel: '2-րդ հայտանիշ (ԱԿԱ)',
    difficulty: 'easy',
    diffLabel: 'Հեշտ',
    question: 'Տրված է՝ BC = EF = 10 սմ, ∠B = ∠E = 45° և ∠C = ∠F = 70°։ Ո՞ր հայտանիշով են հավասար △ABC և △DEF եռանկյունները։',
    options: [
      '1-ին հայտանիշով (ԿԱԿ)',
      '2-րդ հայտանիշով (ԱԿԱ)',
      'Հակադարձ թեորեմով',
      'Տվյալները բավարար չեն'
    ],
    correct: 1,
    hint: 'Հաշվի՛ր՝ քանի կողմ և քանի առընթեր անկյուն է տրված։',
    explanation: 'Տրված է մեկ կողմ (BC = EF) և նրան առընթեր երկու անկյունները (∠B = ∠E, ∠C = ∠F)։ Սա հավասարության 2-րդ հայտանիշն է (ԱԿԱ)։',
    teacherNote: 'Հարցրեք՝ ի՞նչ կլինի, եթե BC-ի փոխարեն տրված լինի AB = DE, ∠B = ∠E, ∠C = ∠F (կարելի է նախ գտնել ∠A = ∠D, ապա կիրառել ԱԿԱ)։',
    svg: `<svg viewBox="0 0 320 185">
      <polygon points="85,38 25,152 148,152" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
      <text x="80" y="28" font-size="13" font-weight="700">A</text>
      <text x="12" y="160" font-size="13" font-weight="700">B</text>
      <text x="150" y="160" font-size="13" font-weight="700">C</text>
      <text x="76" y="170" font-size="12" font-weight="700" fill="#4f46e5">10</text>
      <text x="42" y="144" font-size="11" font-weight="700" fill="#dc2626">45°</text>
      <text x="112" y="144" font-size="11" font-weight="700" fill="#059669">70°</text>

      <polygon points="238,38 178,152 301,152" fill="#fffbeb" stroke="#d97706" stroke-width="2.2"/>
      <text x="233" y="28" font-size="13" font-weight="700">D</text>
      <text x="165" y="160" font-size="13" font-weight="700">E</text>
      <text x="303" y="160" font-size="13" font-weight="700">F</text>
      <text x="229" y="170" font-size="12" font-weight="700" fill="#d97706">10</text>
      <text x="195" y="144" font-size="11" font-weight="700" fill="#dc2626">45°</text>
      <text x="265" y="144" font-size="11" font-weight="700" fill="#059669">70°</text>
    </svg>`
  },
  {
    id: 'p11',
    topic: 'asa',
    topicLabel: '2-րդ հայտանիշ (ԱԿԱ)',
    difficulty: 'medium',
    diffLabel: 'Միջին',
    question: 'ABCD քառանկյան մեջ տարված է AC անկյունագիծը։ Հայտնի է, որ ∠BAC = ∠DCA և ∠BCA = ∠DAC։ Եթե BC = 12 սմ, գտի՛ր AD-ն։',
    options: ['6 սմ', '10 սմ', '12 սմ', '24 սմ'],
    correct: 2,
    hint: 'Ո՞րն է △ABC և △CDA եռանկյունների ընդհանուր կողմը։',
    explanation: '△ABC և △CDA եռանկյուններում AC-ն ընդհանուր կողմ է, իսկ նրան առընթեր անկյունները հավասար են՝ ∠BAC = ∠DCA և ∠BCA = ∠DAC։ Ըստ 2-րդ հայտանիշի (ԱԿԱ)՝ △ABC = △CDA, հետևաբար AD = BC = 12 սմ։',
    teacherNote: 'Ուշադրություն դարձրեք «ընդհանուր կողմ» (AC) տարրին՝ աշակերտները հաճախ մոռանում են դա նշել ապացույցում։',
    svg: `<svg viewBox="0 0 300 185">
      <polygon points="55,145 95,40 245,40 205,145" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.3"/>
      <line x1="55" y1="145" x2="245" y2="40" stroke="#dc2626" stroke-width="2.4"/>
      <text x="40" y="154" font-size="14" font-weight="700">A</text>
      <text x="85" y="32" font-size="14" font-weight="700">B</text>
      <text x="250" y="35" font-size="14" font-weight="700">C</text>
      <text x="210" y="156" font-size="14" font-weight="700">D</text>
      <text x="155" y="30" font-size="13" font-weight="700" fill="#059669">12 սմ</text>
      <text x="125" y="164" font-size="14" font-weight="800" fill="#dc2626">?</text>
    </svg>`
  },
  {
    id: 'p12',
    topic: 'asa',
    topicLabel: '2-րդ հայտանիշ (ԱԿԱ)',
    difficulty: 'medium',
    diffLabel: 'Միջին',
    question: 'O կետը AB հատվածի միջնակետն է (AO = OB), իսկ ∠A = ∠B = 60°։ Եթե OC = 5 սմ, որքա՞ն է OD-ն։',
    options: ['2.5 սմ', '5 սմ', '10 սմ', '7.5 սմ'],
    correct: 1,
    hint: 'Օգտագործի՛ր AO = OB, ∠A = ∠B և հակադիր անկյունները O գագաթում։',
    explanation: '△AOC և △BOD եռանկյուններում AO = OB, ∠A = ∠B, և ∠AOC = ∠BOD (հակադիր անկյուններ)։ Ըստ 2-րդ հայտանիշի (ԱԿԱ)՝ △AOC = △BOD, ուստի OD = OC = 5 սմ։',
    teacherNote: 'Համեմատեք այս խնդիրը p8 խնդրի հետ. նույն «թիթեռնիկ» պատկերն է, բայց մի տեղ ԿԱԿ է, մյուս տեղ՝ ԱԿԱ։',
    svg: `<svg viewBox="0 0 300 185">
      <line x1="40" y1="92" x2="260" y2="92" stroke="#4f46e5" stroke-width="2.5"/>
      <line x1="75" y1="35" x2="225" y2="150" stroke="#059669" stroke-width="2.2"/>
      <line x1="40" y1="92" x2="75" y2="35" stroke="#4f46e5" stroke-width="2.2"/>
      <line x1="260" y1="92" x2="225" y2="150" stroke="#4f46e5" stroke-width="2.2"/>
      <text x="24" y="98" font-size="14" font-weight="700">A</text>
      <text x="266" y="98" font-size="14" font-weight="700">B</text>
      <text x="72" y="27" font-size="14" font-weight="700">C</text>
      <text x="225" y="168" font-size="14" font-weight="700">D</text>
      <text x="145" y="82" font-size="13" font-weight="700">O</text>
      <text x="108" y="54" font-size="12" font-weight="700" fill="#059669">5 սմ</text>
      <text x="182" y="138" font-size="14" font-weight="800" fill="#dc2626">?</text>
      <circle cx="150" cy="92" r="3.5" fill="#1e293b"/>
    </svg>`
  },

  // --- 5. PERPENDICULAR TO A LINE ---
  {
    id: 'p13',
    topic: 'perp',
    topicLabel: 'Ուղղին ուղղահայաց',
    difficulty: 'easy',
    diffLabel: 'Հեշտ',
    question: 'Ուղղի վրա չգտնվող M կետից քանի՞ ուղղահայաց կարելի է տանել այդ ուղղին։',
    options: ['Անվերջ շատ', 'Երկու', 'Միայն մեկը', 'Կախված է ուղղի դիրքից'],
    correct: 2,
    hint: 'Հիշի՛ր ուղղին ուղղահայացի թեորեմը։',
    explanation: 'Թեորեմ. ուղղի վրա չգտնվող կետից այդ ուղղին կարելի է տանել ուղղահայաց, ընդ որում՝ միայն մեկը։',
    teacherNote: 'Կարող եք հարցնել՝ ինչու՞ երկու հատ չի կարող լինել (քանի որ կստացվեր երկու 90° անկյուն ունեցող եռանկյուն, ինչն անհնար է)։',
    svg: `<svg viewBox="0 0 300 180">
      <line x1="25" y1="140" x2="275" y2="140" stroke="#334155" stroke-width="2.8"/>
      <line x1="150" y1="35" x2="150" y2="140" stroke="#ef4444" stroke-width="2.6"/>
      <rect x="150" y="124" width="16" height="16" fill="none" stroke="#ef4444" stroke-width="2"/>
      <circle cx="150" cy="35" r="4.5" fill="#4f46e5"/>
      <circle cx="150" cy="140" r="4" fill="#ef4444"/>
      <text x="158" y="38" font-size="14" font-weight="700">M</text>
      <text x="145" y="160" font-size="14" font-weight="700">H</text>
      <text x="260" y="130" font-size="14" font-style="italic" font-weight="700">a</text>
    </svg>`
  },
  {
    id: 'p14',
    topic: 'perp',
    topicLabel: 'Ուղղին ուղղահայաց',
    difficulty: 'medium',
    diffLabel: 'Միջին',
    question: 'P կետից a ուղղին տարված է PH ուղղահայացը և PK թեքը։ Եթե ∠HPK = 32°, գտի՛ր ∠PKH անկյունը։',
    options: ['32°', '58°', '68°', '148°'],
    correct: 1,
    hint: 'Քանի որ PH ⊥ a, ապա ∠PHK = 90°։ Օգտվի՛ր եռանկյան անկյունների գումարից (180°)։',
    explanation: '△PHK ուղղանկյուն եռանկյան մեջ ∠PHK = 90°, հետևաբար ∠PKH = 180° − 90° − 32° = 58°։',
    teacherNote: 'Շեշտեք, որ ուղղանկյուն եռանկյան սուր անկյունների գումարը միշտ 90° է։',
    svg: `<svg viewBox="0 0 300 185">
      <line x1="25" y1="150" x2="275" y2="150" stroke="#334155" stroke-width="2.6"/>
      <polygon points="100,35 100,150 220,150" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.4"/>
      <rect x="100" y="134" width="16" height="16" fill="none" stroke="#ef4444" stroke-width="2"/>
      <text x="95" y="27" font-size="14" font-weight="700">P</text>
      <text x="95" y="170" font-size="14" font-weight="700">H</text>
      <text x="218" y="170" font-size="14" font-weight="700">K</text>
      <text x="108" y="74" font-size="12" font-weight="700" fill="#4f46e5">32°</text>
      <text x="180" y="142" font-size="14" font-weight="800" fill="#dc2626">?</text>
    </svg>`
  },

  // --- 6. MEDIAN, BISECTOR, ALTITUDE ---
  {
    id: 'p15',
    topic: 'lines',
    topicLabel: 'Եռանկյան միջնագիծ',
    difficulty: 'easy',
    diffLabel: 'Հեշտ',
    question: '△ABC եռանկյան մեջ AM-ը միջնագիծ է։ Եթե BC = 18 սմ, ապա որքա՞ն է BM հատվածի երկարությունը։',
    options: ['6 սմ', '9 սմ', '12 սմ', '36 սմ'],
    correct: 1,
    hint: 'Միջնագիծը գագաթը միացնում է հանդիպակաց կողմի ՄԻՋՆԱԿԵՏԻՆ։',
    explanation: 'Քանի որ AM-ը միջնագիծ է, M-ը BC կողմի միջնակետն է, ուստի BM = MC = BC / 2 = 18 / 2 = 9 սմ։',
    teacherNote: 'Հարցրեք՝ կարո՞ղ է արդյոք միջնագիծը երբևէ ընկնել եռանկյունից դուրս (ոչ, միշտ ներսում է)։',
    svg: `<svg viewBox="0 0 300 185">
      <polygon points="115,30 40,155 260,155" fill="#ecfdf5" stroke="#334155" stroke-width="2.4"/>
      <line x1="115" y1="30" x2="150" y2="155" stroke="#10b981" stroke-width="2.8"/>
      <line x1="92" y1="149" x2="92" y2="161" stroke="#10b981" stroke-width="2.2"/>
      <line x1="205" y1="149" x2="205" y2="161" stroke="#10b981" stroke-width="2.2"/>
      <text x="110" y="22" font-size="14" font-weight="700">A</text>
      <text x="26" y="162" font-size="14" font-weight="700">B</text>
      <text x="265" y="162" font-size="14" font-weight="700">C</text>
      <text x="144" y="174" font-size="14" font-weight="700" fill="#059669">M</text>
      <text x="132" y="146" font-size="12" font-weight="700" fill="#334155">BC = 18 սմ</text>
    </svg>`
  },
  {
    id: 'p16',
    topic: 'lines',
    topicLabel: 'Եռանկյան կիսորդ',
    difficulty: 'easy',
    diffLabel: 'Հեշտ',
    question: '△ABC եռանկյան մեջ BD-ն կիսորդ է, և ∠ABD = 34°։ Գտի՛ր ∠ABC անկյունը։',
    options: ['17°', '34°', '68°', '90°'],
    correct: 2,
    hint: 'Կիսորդը անկյունը բաժանում է երկու հավասար մասի։',
    explanation: 'Քանի որ BD-ն ∠ABC անկյան կիսորդն է, ∠ABD = ∠DBC = 34°, հետևաբար ∠ABC = 34° × 2 = 68°։',
    teacherNote: 'Աշակերտներին հիշեցրեք, որ կիսորդը կիսում է ԱՆԿՅՈՒՆԸ, ոչ թե հանդիպակաց կողմը (բացառությամբ հավասարասրուն եռանկյան հիմքին տարված դեպքի)։',
    svg: `<svg viewBox="0 0 300 185">
      <polygon points="45,150 155,28 260,150" fill="#f5f3ff" stroke="#334155" stroke-width="2.4"/>
      <line x1="45" y1="150" x2="215" y2="98" stroke="#8b5cf6" stroke-width="2.8"/>
      <text x="150" y="21" font-size="14" font-weight="700">A</text>
      <text x="28" y="158" font-size="14" font-weight="700">B</text>
      <text x="264" y="158" font-size="14" font-weight="700">C</text>
      <text x="223" y="98" font-size="14" font-weight="700" fill="#7c3aed">D</text>
      <text x="80" y="122" font-size="12" font-weight="700" fill="#7c3aed">34°</text>
    </svg>`
  },
  {
    id: 'p17',
    topic: 'lines',
    topicLabel: 'Եռանկյան բարձրություն',
    difficulty: 'medium',
    diffLabel: 'Միջին',
    question: 'Բութանկյուն △ABC եռանկյան մեջ ∠B = 120°։ Որտե՞ղ կընկնի A գագաթից տարված բարձրությունը։',
    options: [
      'BC կողմի վրա (եռանկյան ներսում)',
      'BC կողմի շարունակության վրա (եռանկյունից դուրս)',
      'Կհամընկնի AB կողմի հետ',
      'Բութանկյուն եռանկյունը բարձրություն չունի'
    ],
    correct: 1,
    hint: 'Պատկերացրու A-ից ուղիղ անկյունով իջնել դեպի BC ուղիղը, երբ B անկյունը բութ է։',
    explanation: 'Բութանկյուն եռանկյան մեջ սուր անկյունների գագաթներից տարված երկու բարձրություններն ընկնում են հանդիպակաց կողմերի շարունակությունների վրա՝ եռանկյունից դուրս։',
    teacherNote: 'Անպայման ցույց տվեք սա «Լաբորատորիա → 1. Միջնագիծ, կիսորդ, բարձրություն» բաժնում՝ սեղմելով «Բութանկյուն» կոճակը։',
    svg: `<svg viewBox="0 0 300 185">
      <line x1="35" y1="150" x2="265" y2="150" stroke="#94a3b8" stroke-width="2" stroke-dasharray="5,4"/>
      <polygon points="75,38 135,150 255,150" fill="#fffbeb" stroke="#334155" stroke-width="2.4"/>
      <line x1="75" y1="38" x2="75" y2="150" stroke="#ef4444" stroke-width="2.8"/>
      <rect x="75" y="135" width="15" height="15" fill="none" stroke="#ef4444" stroke-width="2"/>
      <text x="68" y="28" font-size="14" font-weight="700">A</text>
      <text x="130" y="170" font-size="14" font-weight="700">B</text>
      <text x="255" y="170" font-size="14" font-weight="700">C</text>
      <text x="68" y="170" font-size="14" font-weight="700" fill="#dc2626">H</text>
    </svg>`
  },
  {
    id: 'p18',
    topic: 'lines',
    topicLabel: 'Միջնագիծ, կիսորդ, բարձրություն',
    difficulty: 'medium',
    diffLabel: 'Միջին',
    question: 'Նկարում AH հատվածը կազմում է 90° անկյուն BC կողմի հետ, բայց BH ≠ HC։ Ի՞նչ է AH հատվածը △ABC եռանկյան համար։',
    options: ['Միջնագիծ', 'Կիսորդ', 'Բարձրություն', 'Միջնագիծ և բարձրություն'],
    correct: 2,
    hint: 'Ո՞ր հատվածն է սահմանվում որպես գագաթից հանդիպակաց կողմին տարված ուղղահայաց։',
    explanation: 'Քանի որ AH ⊥ BC, AH-ը եռանկյան բարձրությունն է։ Քանի որ BH ≠ HC, այն միջնագիծ չէ։',
    teacherNote: 'Հարցրեք՝ ի՞նչ պետք է լինի եռանկյունը, որպեսզի AH-ը միաժամանակ լինի և՛ բարձրություն, և՛ միջնագիծ (հավասարասրուն՝ AB = AC)։',
    svg: `<svg viewBox="0 0 300 185">
      <polygon points="105,30 40,155 260,155" fill="#f8fafc" stroke="#334155" stroke-width="2.4"/>
      <line x1="105" y1="30" x2="105" y2="155" stroke="#f59e0b" stroke-width="2.8"/>
      <rect x="105" y="140" width="15" height="15" fill="none" stroke="#f59e0b" stroke-width="2"/>
      <text x="100" y="22" font-size="14" font-weight="700">A</text>
      <text x="26" y="162" font-size="14" font-weight="700">B</text>
      <text x="265" y="162" font-size="14" font-weight="700">C</text>
      <text x="99" y="173" font-size="14" font-weight="700" fill="#d97706">H</text>
    </svg>`
  },

  // --- 7. ISOSCELES & CONVERSE THEOREM ---
  {
    id: 'p19',
    topic: 'isosceles',
    topicLabel: 'Հավասարասրուն եռանկյուն',
    difficulty: 'easy',
    diffLabel: 'Հեշտ',
    question: 'Հավասարասրուն եռանկյան հիմքը 8 սմ է, իսկ պարագիծը՝ 28 սմ։ Գտի՛ր սրունքի երկարությունը։',
    options: ['8 սմ', '10 սմ', '12 սմ', '20 սմ'],
    correct: 1,
    hint: 'Պարագծից հանի՛ր հիմքը, մնացածը երկու հավասար սրունքների գումարն է։',
    explanation: 'Երկու սրունքների գումարը՝ 28 − 8 = 20 սմ։ Քանի որ սրունքները հավասար են, յուրաքանչյուրը՝ 20 / 2 = 10 սմ է։',
    teacherNote: 'Հետաքրքիր շարունակություն. իսկ եթե սրունքը լինի 8 սմ, պարագիծը՝ 28 սմ, հիմքը 12 սմ կլինի՞ (այո՝ 8 + 8 > 12)։',
    svg: `<svg viewBox="0 0 300 185">
      <polygon points="150,28 75,155 225,155" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.5"/>
      <line x1="106" y1="88" x2="118" y2="95" stroke="#4f46e5" stroke-width="2.2"/>
      <line x1="194" y1="88" x2="182" y2="95" stroke="#4f46e5" stroke-width="2.2"/>
      <text x="135" y="174" font-size="13" font-weight="700" fill="#1e293b">8 սմ</text>
      <text x="84" y="88" font-size="14" font-weight="800" fill="#dc2626">?</text>
      <text x="206" y="88" font-size="14" font-weight="800" fill="#dc2626">?</text>
      <text x="15" y="34" font-size="13" font-weight="700" fill="#4f46e5">P = 28 սմ</text>
    </svg>`
  },
  {
    id: 'p20',
    topic: 'isosceles',
    topicLabel: 'Հավասարասրուն եռանկյուն',
    difficulty: 'easy',
    diffLabel: 'Հեշտ',
    question: 'Հավասարասրուն △ABC եռանկյան (AB = AC) գագաթի անկյունը՝ ∠A = 40°։ Գտի՛ր հիմքին առընթեր ∠B անկյունը։',
    options: ['40°', '60°', '70°', '80°'],
    correct: 2,
    hint: 'Հավասարասրուն եռանկյան հիմքին առընթեր անկյունները հավասար են՝ ∠B = ∠C։',
    explanation: '∠B + ∠C = 180° − 40° = 140°։ Քանի որ ∠B = ∠C, ապա ∠B = 140° / 2 = 70°։',
    teacherNote: 'Հարցրեք հակառակը՝ եթե հիմքին առընթեր անկյունը 40° լիներ, որքա՞ն կլիներ գագաթի անկյունը (100°)։',
    svg: `<svg viewBox="0 0 300 185">
      <polygon points="150,25 85,155 215,155" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.5"/>
      <line x1="112" y1="86" x2="124" y2="92" stroke="#7c3aed" stroke-width="2.2"/>
      <line x1="188" y1="86" x2="176" y2="92" stroke="#7c3aed" stroke-width="2.2"/>
      <text x="145" y="18" font-size="14" font-weight="700">A</text>
      <text x="139" y="64" font-size="13" font-weight="700" fill="#7c3aed">40°</text>
      <text x="68" y="162" font-size="14" font-weight="700">B</text>
      <text x="220" y="162" font-size="14" font-weight="700">C</text>
      <text x="98" y="146" font-size="14" font-weight="800" fill="#dc2626">?</text>
    </svg>`
  },
  {
    id: 'p21',
    topic: 'isosceles',
    topicLabel: 'Հավասարասրուն · Միջնագծի հատկություն',
    difficulty: 'medium',
    diffLabel: 'Միջին',
    question: 'Հավասարասրուն △ABC եռանկյան (AB = AC) BC հիմքին տարված է AM միջնագիծը։ Եթե ∠BAM = 28°, գտի՛ր ∠AMC և ∠BAC անկյունները։',
    options: [
      '∠AMC = 90°, ∠BAC = 56°',
      '∠AMC = 62°, ∠BAC = 56°',
      '∠AMC = 90°, ∠BAC = 28°',
      '∠AMC = 118°, ∠BAC = 62°'
    ],
    correct: 0,
    hint: 'Հավասարասրուն եռանկյան հիմքին տարված միջնագիծը նաև կիսորդ է և բարձրություն։',
    explanation: 'Քանի որ AM-ը հիմքին տարված միջնագիծ է, այն միաժամանակ բարձրություն է (∠AMC = 90°) և կիսորդ (∠BAC = 2 × 28° = 56°)։',
    teacherNote: 'Զգուշացրեք՝ սա գործում է ՄԻԱՅՆ հիմքին տարված գծի համար, ոչ թե սրունքին տարվածի։',
    svg: `<svg viewBox="0 0 300 185">
      <polygon points="150,26 65,155 235,155" fill="#ecfdf5" stroke="#059669" stroke-width="2.4"/>
      <line x1="150" y1="26" x2="150" y2="155" stroke="#4f46e5" stroke-width="2.6"/>
      <line x1="107" y1="149" x2="107" y2="161" stroke="#4f46e5" stroke-width="2"/>
      <line x1="193" y1="149" x2="193" y2="161" stroke="#4f46e5" stroke-width="2"/>
      <text x="145" y="19" font-size="14" font-weight="700">A</text>
      <text x="50" y="162" font-size="14" font-weight="700">B</text>
      <text x="240" y="162" font-size="14" font-weight="700">C</text>
      <text x="144" y="174" font-size="14" font-weight="700" fill="#4f46e5">M</text>
      <text x="122" y="74" font-size="12" font-weight="700" fill="#4f46e5">28°</text>
    </svg>`
  },
  {
    id: 'p22',
    topic: 'isosceles',
    topicLabel: 'Հակադարձ թեորեմ',
    difficulty: 'medium',
    diffLabel: 'Միջին',
    question: '△ABC եռանկյան մեջ ∠A = 55°, ∠B = 70°։ Հավասարասրու՞ն է արդյոք այս եռանկյունը, և եթե այո՝ ո՞ր կողմերն են հավասար։',
    options: [
      'Ոչ, բոլոր անկյունները տարբեր են',
      'Այո, AB = AC',
      'Այո, AB = BC',
      'Այո, AC = BC'
    ],
    correct: 2,
    hint: 'Նախ հաշվի՛ր երրորդ՝ ∠C անկյունը, ապա տե՛ս՝ որ կողմերն են գտնվում հավասար անկյունների դիմաց։',
    explanation: '1) ∠C = 180° − 55° − 70° = 55°։ 2) Ստացվեց ∠A = ∠C = 55°։ 3) Ըստ հակադարձ թեորեմի՝ եռանկյունը հավասարասրուն է, և հավասար են հավասար անկյունների դիմաց գտնվող կողմերը՝ BC = AB (հիմքը՝ AC)։',
    teacherNote: 'Սա շատ կարևոր նրբություն է՝ աշակերտը պետք է ճիշտ որոշի, թե ՈՐ կողմերն են հավասար (հավասար անկյունների դիմացի կողմերը)։',
    svg: `<svg viewBox="0 0 300 185">
      <polygon points="150,35 55,155 245,155" fill="#fffbeb" stroke="#d97706" stroke-width="2.4"/>
      <text x="145" y="25" font-size="14" font-weight="700">B</text>
      <text x="139" y="66" font-size="13" font-weight="700" fill="#b45309">70°</text>
      <text x="38" y="162" font-size="14" font-weight="700">A</text>
      <text x="72" y="146" font-size="13" font-weight="700" fill="#4f46e5">55°</text>
      <text x="250" y="162" font-size="14" font-weight="700">C</text>
      <text x="210" y="146" font-size="14" font-weight="800" fill="#dc2626">?</text>
    </svg>`
  },
  {
    id: 'p23',
    topic: 'isosceles',
    topicLabel: 'Հակադարձ թեորեմ + Արտաքին անկյուն',
    difficulty: 'hard',
    diffLabel: 'Զարգացնող',
    question: '△ABC եռանկյան C գագաթի արտաքին անկյունը 130° է, իսկ ∠A = 50°։ Եթե AB = 11 սմ, գտի՛ր BC կողմը։',
    options: ['5.5 սմ', '11 սմ', '13 սմ', 'Անհնար է գտնել'],
    correct: 1,
    hint: 'Գտի՛ր ներքին ∠ACB անկյունը և համեմատի՛ր ∠A-ի հետ։ Կիրառի՛ր հակադարձ թեորեմը։',
    explanation: '1) ∠ACB = 180° − 130° = 50°։ 2) Քանի որ ∠A = ∠ACB = 50°, ըստ հավասարասրուն եռանկյան հակադարձ թեորեմի՝ BC = AB = 11 սմ։',
    teacherNote: 'Ամփոփիչ օլիմպիական տիպի խնդիր՝ արտաքին անկյուն + հակադարձ թեորեմ։',
    svg: `<svg viewBox="0 0 320 185">
      <polygon points="125,45 45,155 205,155" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.4"/>
      <line x1="205" y1="155" x2="295" y2="155" stroke="#ef4444" stroke-width="2.4"/>
      <text x="120" y="36" font-size="14" font-weight="700">B</text>
      <text x="28" y="162" font-size="14" font-weight="700">A</text>
      <text x="200" y="174" font-size="14" font-weight="700">C</text>
      <text x="64" y="146" font-size="12" font-weight="700" fill="#4f46e5">50°</text>
      <text x="220" y="136" font-size="12" font-weight="700" fill="#dc2626">130°</text>
      <text x="56" y="92" font-size="12" font-weight="700" fill="#059669">11 սմ</text>
      <text x="176" y="92" font-size="14" font-weight="800" fill="#dc2626">?</text>
    </svg>`
  },
  {
    id: 'p24',
    topic: 'sas',
    topicLabel: 'Ամփոփիչ խնդիր',
    difficulty: 'hard',
    diffLabel: 'Զարգացնող',
    question: 'Հավասարասրուն △ABC եռանկյան (AB = AC) հավասար սրունքների վրա վերցված են D և E կետերն այնպես, որ AD = AE։ Ո՞ր հայտանիշով կարելի է ապացուցել, որ △ABE = △ACD։',
    options: [
      '1-ին հայտանիշով (ԿԱԿ)՝ ընդհանուր ∠A անկյունով',
      '2-րդ հայտանիշով (ԱԿԱ)',
      'Հակադարձ թեորեմով',
      'Այդ եռանկյունները հավասար չեն'
    ],
    correct: 0,
    hint: 'Համեմատի՛ր △ABE և △ACD եռանկյունների երկու կողմերն ու նրանց կազմած ∠A անկյունը։',
    explanation: '△ABE և △ACD եռանկյուններում AB = AC, AE = AD, իսկ ∠A անկյունը նրանց համար ընդհանուր է։ Ուստի ըստ 1-ին հայտանիշի (ԿԱԿ)՝ △ABE = △ACD, և հետևաբար BE = CD։',
    teacherNote: '«Ընդհանուր անկյուն» (∠A) հնարքը շատ արժեքավոր է 7-րդ դասարանի խնդիրներում։',
    svg: `<svg viewBox="0 0 300 190">
      <polygon points="150,24 60,164 240,164" fill="#f8fafc" stroke="#334155" stroke-width="2.4"/>
      <line x1="60" y1="164" x2="198" y2="98" stroke="#4f46e5" stroke-width="2.2"/>
      <line x1="240" y1="164" x2="102" y2="98" stroke="#059669" stroke-width="2.2"/>
      <circle cx="102" cy="98" r="3.5" fill="#059669"/>
      <circle cx="198" cy="98" r="3.5" fill="#4f46e5"/>
      <text x="145" y="17" font-size="14" font-weight="700">A</text>
      <text x="45" y="170" font-size="14" font-weight="700">B</text>
      <text x="245" y="170" font-size="14" font-weight="700">C</text>
      <text x="85" y="96" font-size="14" font-weight="700" fill="#059669">D</text>
      <text x="206" y="96" font-size="14" font-weight="700" fill="#4f46e5">E</text>
    </svg>`
  }
];

// ==================== LOGIC TRAPS ("Գտի՛ր սխալը") ====================
const LOGIC_TRAPS = [
  {
    id: 't1',
    topic: '1-ին հայտանիշ (ԿԱԿ)',
    claim: '🤖 Ռոբոտ Գեո․ «Երկու եռանկյուններում երկուական կողմերը հավասար են (6 սմ և 8 սմ), և երկուսն էլ ունեն 40° անկյուն։ Ուրեմն դրանք անպայման հավասար են 1-ին հայտանիշով»։',
    isRobotRight: false,
    explanation: 'ԹԱԿԱՐԴ Է։ 1-ին հայտանիշի համար 40° անկյունը ՊԱՐՏԱԴԻՐ պետք է գտնվի հենց 6 սմ և 8 սմ կողմերի միջև։ Եթե այն մյուս անկյուններից է, եռանկյունները կարող են տարբեր լինել։'
  },
  {
    id: 't2',
    topic: 'Եռանկյան բարձրություն',
    claim: '🤖 Ռոբոտ Գեո․ «Եռանկյան բոլոր երեք բարձրությունները միշտ գտնվում են եռանկյան ներսում՝ ինչպես միջնագծերն ու կիսորդները»։',
    isRobotRight: false,
    explanation: 'ԹԱԿԱՐԴ Է։ Միջնագծերն ու կիսորդները միշտ ներսում են, բայց բութանկյուն եռանկյան մեջ երկու բարձրությունները դուրս են գալիս եռանկյունից (ընկնում են կողմերի շարունակությունների վրա), իսկ ուղղանկյուն եռանկյունում երկու բարձրություն համընկնում են էջերի հետ։'
  },
  {
    id: 't3',
    topic: 'Եռանկյան արտաքին անկյուն',
    claim: '🤖 Ռոբոտ Գեո․ «Եռանկյան արտաքին անկյունը միշտ մեծ է իրեն ոչ կից ներքին անկյուններից յուրաքանչյուրից»։',
    isRobotRight: true,
    explanation: 'ՌՈԲՈՏԸ ՃԻՇՏ Է։ Քանի որ արտաքին անկյունը հավասար է իրեն ոչ կից երկու դրական ներքին անկյունների գումարին (∠արտ = ∠1 + ∠2), այն միշտ խիստ մեծ է և՛ ∠1-ից, և՛ ∠2-ից։'
  },
  {
    id: 't4',
    topic: 'Հավասարասրուն եռանկյուն',
    claim: '🤖 Ռոբոտ Գեո․ «Հավասարասրուն եռանկյան ցանկացած գագաթից տարված միջնագիծը համընկնում է բարձրության և կիսորդի հետ»։',
    isRobotRight: false,
    explanation: 'ԹԱԿԱՐԴ Է։ Այդ հատկությունը ճիշտ է ՄԻԱՅՆ ՀԻՄՔԻՆ տարված միջնագծի համար (այն գագաթից, որտեղ միանում են երկու հավասար սրունքները)։ Սրունքին տարված միջնագիծը սովորաբար բարձրություն չէ (բացի հավասարակողմ եռանկյունից)։'
  },
  {
    id: 't5',
    topic: 'Հակադարձ թեորեմ',
    claim: '🤖 Ռոբոտ Գեո․ «Եթե եռանկյան երկու անկյունները 65° և 50° են, ապա այդ եռանկյունը հավասարասրուն է»։',
    isRobotRight: true,
    explanation: 'ՌՈԲՈՏԸ ՃԻՇՏ Է։ Հաշվենք երրորդ անկյունը՝ 180° − 65° − 50° = 65°։ Ստացվեց երկու հավասար անկյուն (65° և 65°), ուստի հակադարձ թեորեմով եռանկյունը հավասարասրուն է։'
  },
  {
    id: 't6',
    topic: 'Ուղղին ուղղահայաց',
    claim: '🤖 Ռոբոտ Գեո․ «Եթե կետը չի գտնվում ուղղի վրա, ապա այդ կետից ուղղին կարելի է տանել երկու տարբեր ուղղահայացներ՝ ձախից և աջից»։',
    isRobotRight: false,
    explanation: 'ԹԱԿԱՐԴ Է։ Կետից ուղղին կարելի է տանել ՄԻԱՅՆ ՄԵԿ ուղղահայաց։ Եթե լիներ երկու հատ, կստացվեր եռանկյուն՝ երկու 90° անկյուններով, ինչն անհնար է։'
  },
  {
    id: 't7',
    topic: '2-րդ հայտանիշ (ԱԿԱ)',
    claim: '🤖 Ռոբոտ Գեո․ «Եթե մի եռանկյան բոլոր երեք անկյունները հավասար են մյուս եռանկյան երեք անկյուններին (ԱԱԱ), ապա եռանկյունները հավասար են»։',
    isRobotRight: false,
    explanation: 'ԹԱԿԱՐԴ Է։ Անկյունները կարող են լինել նույնը (օրինակ՝ երկու հավասարակողմ եռանկյուն՝ 60°, 60°, 60°), բայց մեկը փոքր լինի, մյուսը՝ մեծ։ Հավասարության համար անպայման գոնե ՄԵԿ կողմի հավասարություն է պետք։'
  },
  {
    id: 't8',
    topic: 'Հավասարասրուն եռանկյուն',
    claim: '🤖 Ռոբոտ Գեո․ «Հավասարասրուն եռանկյան հիմքին առընթեր անկյունը չի կարող լինել բութ կամ ուղիղ»։',
    isRobotRight: true,
    explanation: 'ՌՈԲՈՏԸ ՃԻՇՏ Է։ Քանի որ հիմքին առընթեր երկու անկյունները հավասար են, եթե դրանցից մեկը լիներ ≥ 90°, ապա երկուսի գումարը կլիներ ≥ 180°, և երրորդ անկյան համար տեղ չէր մնա։'
  }
];

// ==================== SUMMARY CHEAT SHEET CARDS ====================
const SUMMARY_CARDS = [
  {
    title: '1. Եռանկյուն և եռանկյունների դասակարգում',
    svg: `<svg viewBox="0 0 280 110">
      <polygon points="45,18 12,92 78,92" fill="#eef2ff" stroke="#4f46e5" stroke-width="2"/>
      <text x="16" y="106" font-size="10" font-weight="700" fill="#4f46e5">Սուրանկյուն</text>
      <polygon points="112,20 112,92 172,92" fill="#ecfdf5" stroke="#059669" stroke-width="2"/>
      <rect x="112" y="80" width="12" height="12" fill="none" stroke="#059669" stroke-width="1.6"/>
      <text x="112" y="106" font-size="10" font-weight="700" fill="#059669">Ուղղանկյուն</text>
      <polygon points="196,30 222,92 272,92" fill="#fffbeb" stroke="#d97706" stroke-width="2"/>
      <text x="200" y="106" font-size="10" font-weight="700" fill="#d97706">Բութանկյուն</text>
    </svg>`,
    html: `<ul class="summary-list">
      <li><strong>Տարրերը.</strong> 3 գագաթ, 3 կողմ, 3 անկյուն։ Պարագիծ՝ <strong>P = a + b + c</strong>։</li>
      <li><strong>Ըստ կողմերի.</strong> անհավասարակողմ, հավասարասրուն (2 կողմ հավասար), հավասարակողմ (3 կողմ հավասար)։</li>
      <li><strong>Ըստ անկյունների.</strong> սուրանկյուն (բոլորը &lt; 90°), ուղղանկյուն (մեկը = 90°), բութանկյուն (մեկը &gt; 90°)։</li>
    </ul>`
  },
  {
    title: '2. Եռանկյան արտաքին անկյուն',
    svg: `<svg viewBox="0 0 280 115">
      <polygon points="105,20 35,95 178,95" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
      <line x1="178" y1="95" x2="255" y2="95" stroke="#ef4444" stroke-width="2.4"/>
      <path d="M 178,95 L 210,95 A 32,32 0 0 0 156,72 Z" fill="rgba(239,68,68,0.22)" stroke="#ef4444" stroke-width="1.6"/>
      <text x="98" y="45" font-size="11" font-weight="700" fill="#4f46e5">α</text>
      <text x="58" y="88" font-size="11" font-weight="700" fill="#059669">β</text>
      <text x="198" y="80" font-size="11" font-weight="800" fill="#dc2626">α + β</text>
    </svg>`,
    html: `<ul class="summary-list">
      <li><strong>Սահմանում.</strong> Եռանկյան որևէ ներքին անկյանը կից անկյունն է։</li>
      <li><strong>Թեորեմ.</strong> Արտաքին անկյունը հավասար է իրեն ոչ կից երկու ներքին անկյունների գումարին՝ <strong>∠արտ = α + β</strong>։</li>
      <li><strong>Հետևանք.</strong> Արտաքին անկյունը միշտ մեծ է իրեն ոչ կից ներքին անկյուններից յուրաքանչյուրից։</li>
    </ul>`
  },
  {
    title: '3. Հավասարության 1-ին հայտանիշ (ԿԱԿ)',
    svg: `<svg viewBox="0 0 280 115">
      <polygon points="62,20 22,98 118,98" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
      <polygon points="202,20 162,98 258,98" fill="#ecfdf5" stroke="#059669" stroke-width="2.2"/>
      <text x="57" y="47" font-size="11" font-weight="700" fill="#dc2626">∠</text>
      <text x="197" y="47" font-size="11" font-weight="700" fill="#dc2626">∠</text>
      <line x1="36" y1="54" x2="48" y2="60" stroke="#dc2626" stroke-width="2"/>
      <line x1="176" y1="54" x2="188" y2="60" stroke="#dc2626" stroke-width="2"/>
      <line x1="86" y1="55" x2="96" y2="49" stroke="#dc2626" stroke-width="2"/>
      <line x1="90" y1="61" x2="100" y2="55" stroke="#dc2626" stroke-width="2"/>
      <line x1="226" y1="55" x2="236" y2="49" stroke="#dc2626" stroke-width="2"/>
      <line x1="230" y1="61" x2="240" y2="55" stroke="#dc2626" stroke-width="2"/>
    </svg>`,
    html: `<ul class="summary-list">
      <li>Եթե մի եռանկյան <strong>երկու կողմերը և դրանց կազմած անկյունը</strong> համապատասխանաբար հավասար են մյուս եռանկյան երկու կողմերին և դրանց կազմած անկյանը, ապա եռանկյունները հավասար են։</li>
      <li>⚠️ <strong>Հիշիր.</strong> Անկյունը պարտադիր պետք է լինի այդ երկու կողմերի ՄԻՋԵՎ։</li>
    </ul>`
  },
  {
    title: '4. Հավասարության 2-րդ հայտանիշ (ԱԿԱ)',
    svg: `<svg viewBox="0 0 280 115">
      <polygon points="70,22 22,98 118,98" fill="#eef2ff" stroke="#4f46e5" stroke-width="2.2"/>
      <polygon points="210,22 162,98 258,98" fill="#fffbeb" stroke="#d97706" stroke-width="2.2"/>
      <line x1="70" y1="92" x2="70" y2="104" stroke="#dc2626" stroke-width="2.2"/>
      <line x1="210" y1="92" x2="210" y2="104" stroke="#dc2626" stroke-width="2.2"/>
      <text x="34" y="92" font-size="11" font-weight="700" fill="#dc2626">α</text>
      <text x="98" y="92" font-size="11" font-weight="700" fill="#059669">β</text>
      <text x="174" y="92" font-size="11" font-weight="700" fill="#dc2626">α</text>
      <text x="238" y="92" font-size="11" font-weight="700" fill="#059669">β</text>
    </svg>`,
    html: `<ul class="summary-list">
      <li>Եթե մի եռանկյան <strong>մի կողմը և նրան առընթեր երկու անկյունները</strong> համապատասխանաբար հավասար են մյուս եռանկյան մի կողմին և նրան առընթեր երկու անկյուններին, ապա եռանկյունները հավասար են։</li>
      <li>💡 Խնդիրներում հաճախ օգնում են <em>ընդհանուր կողմը</em> և <em>հակադիր անկյունները</em>։</li>
    </ul>`
  },
  {
    title: '5. Ուղղին ուղղահայաց',
    svg: `<svg viewBox="0 0 280 115">
      <line x1="24" y1="92" x2="256" y2="92" stroke="#334155" stroke-width="2.5"/>
      <line x1="140" y1="22" x2="140" y2="92" stroke="#ef4444" stroke-width="2.5"/>
      <rect x="140" y="79" width="13" height="13" fill="none" stroke="#ef4444" stroke-width="1.8"/>
      <circle cx="140" cy="22" r="3.8" fill="#4f46e5"/>
      <text x="148" y="26" font-size="12" font-weight="700">A</text>
      <text x="135" y="108" font-size="12" font-weight="700">H</text>
      <text x="242" y="84" font-size="12" font-style="italic" font-weight="700">a</text>
    </svg>`,
    html: `<ul class="summary-list">
      <li><strong>AH ⊥ a.</strong> H կետը կոչվում է ուղղահայացի հիմք։</li>
      <li><strong>Թեորեմ.</strong> Ուղղի վրա չգտնվող կետից այդ ուղղին կարելի է տանել <strong>միայն մեկ</strong> ուղղահայաց։</li>
      <li>Ուղղահայացը կետից մինչև ուղիղ ամենակարճ հատվածն է։</li>
    </ul>`
  },
  {
    title: '6. Միջնագիծ, Կիսորդ և Բարձրություն',
    svg: `<svg viewBox="0 0 280 115">
      <polygon points="105,16 32,96 248,96" fill="#f8fafc" stroke="#334155" stroke-width="2"/>
      <line x1="105" y1="16" x2="105" y2="96" stroke="#f59e0b" stroke-width="2.3"/>
      <line x1="105" y1="16" x2="124" y2="96" stroke="#8b5cf6" stroke-width="2.3"/>
      <line x1="105" y1="16" x2="140" y2="96" stroke="#10b981" stroke-width="2.3"/>
      <text x="92" y="110" font-size="10" font-weight="700" fill="#d97706">H</text>
      <text x="119" y="110" font-size="10" font-weight="700" fill="#7c3aed">L</text>
      <text x="138" y="110" font-size="10" font-weight="700" fill="#059669">M</text>
    </svg>`,
    html: `<table class="mini-table">
      <tr><th>Գիծ</th><th>Ի՞նչ է անում</th><th>Դիրքը</th></tr>
      <tr><td><strong style="color:#059669">Միջնագիծ</strong></td><td>Կիսում է հանդիպակաց կողմը</td><td>Միշտ ներսում</td></tr>
      <tr><td><strong style="color:#7c3aed">Կիսորդ</strong></td><td>Կիսում է գագաթի անկյունը</td><td>Միշտ ներսում</td></tr>
      <tr><td><strong style="color:#d97706">Բարձրություն</strong></td><td>90° հանդիպակաց կողմի ուղղին</td><td>Կարող է լինել դրսում</td></tr>
    </table>`
  },
  {
    title: '7. Հավասարասրուն եռանկյուն և Հակադարձ թեորեմ',
    svg: `<svg viewBox="0 0 280 115">
      <polygon points="140,14 72,96 208,96" fill="#f5f3ff" stroke="#7c3aed" stroke-width="2.2"/>
      <line x1="140" y1="14" x2="140" y2="96" stroke="#4f46e5" stroke-width="2.2" stroke-dasharray="4,2"/>
      <rect x="140" y="84" width="12" height="12" fill="none" stroke="#4f46e5" stroke-width="1.6"/>
      <line x1="99" y1="52" x2="110" y2="59" stroke="#7c3aed" stroke-width="2"/>
      <line x1="181" y1="52" x2="170" y2="59" stroke="#7c3aed" stroke-width="2"/>
      <text x="86" y="90" font-size="11" font-weight="700" fill="#059669">α</text>
      <text x="186" y="90" font-size="11" font-weight="700" fill="#059669">α</text>
    </svg>`,
    html: `<ul class="summary-list">
      <li><strong>Ուղիղ հատկություն.</strong> Հավասարասրուն եռանկյան հիմքին առընթեր անկյունները հավասար են (∠B = ∠C)։</li>
      <li><strong>3-ը 1-ում.</strong> Հիմքին տարված կիսորդը համընկնում է միջնագծի և բարձրության հետ։</li>
      <li><strong>Հակադարձ թեորեմ.</strong> Եթե եռանկյան երկու անկյունները հավասար են, ապա այդ եռանկյունը հավասարասրուն է (հավասար անկյունների դիմացի կողմերը հավասար են)։</li>
    </ul>`
  }
];
