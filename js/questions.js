/*
 * Question bank – Lok Sewa Computer Engineer, Paper I, Part I
 * (General Awareness & General Ability Test, 50 marks)
 *
 * Question fields:
 *   t   topic id (see LS_SYLLABUS)       st  subtopic (must match a "subs" entry)
 *   q   question text                    o   four options
 *   a   index of correct option (0-3)    e   explanation       w  why the others are wrong (optional)
 *   og  origin: 'P' Previous Exam Question (verified only) | 'A' Adapted from | 'R' Recommended by Me
 *   on  origin note shown in the badge (for 'A' / 'P')
 *   src [[name, url], ...] references    html true when q/o/e contain HTML (figures, tables)
 *
 * Facts checked as of Mangsir 2083 (November 2026).
 */
(function () {
  'use strict';

  /* ---------------- Syllabus (from the official PSC syllabus PDF, effective 2080/07/20) ---------------- */
  window.LS_SYLLABUS = [
    {
      id: 's1', short: '1 · General Awareness', marks: '25 × 1 = 25 marks',
      title: 'Section 1: General Awareness and Contemporary Issues',
      topics: [
        { id: 'ga1', no: '1.1', title: 'Geography & demography of Nepal', subs: ['Physical geography', 'Demography (Census 2078)', 'Socio-cultural & economic geography'] },
        { id: 'ga2', no: '1.2', title: 'Major natural resources', subs: ['Water resources & hydropower', 'Forests, protected areas & wetlands', 'Minerals'] },
        { id: 'ga3', no: '1.3', title: 'Geographical diversity, climate & livelihood', subs: ['Geographical diversity', 'Climate', 'Livelihood & lifestyle'] },
        { id: 'ga4', no: '1.4', title: 'Modern history of Nepal', subs: ['Unification & early modern period', 'Rana period & social reforms', 'Democratic movements & political change', 'Notable personalities'] },
        { id: 'ga5', no: '1.5', title: 'Current periodic plan', subs: ['16th Plan', 'Planning history & institutions'] },
        { id: 'ga6', no: '1.6', title: 'Sustainable development, environment, science & technology', subs: ['Sustainable development', 'Environment, pollution & climate change', 'Biodiversity', 'Science & technology'] },
        { id: 'ga7', no: '1.7', title: "Nepal's international affairs, UNO, SAARC & BIMSTEC", subs: ["Nepal's foreign relations", 'United Nations', 'SAARC', 'BIMSTEC'] },
        { id: 'ga8', no: '1.8', title: 'Constitution of Nepal (Parts 1–5 & Schedules)', subs: ['General & Preamble', 'Part 1: Preliminary', 'Part 2: Citizenship', 'Part 3: Fundamental Rights & Duties', 'Part 4: Directive Principles, Policies & Obligations', 'Part 5: Structure of State & Distribution of Power', 'Schedules'] },
        { id: 'ga9', no: '1.9', title: 'Governance system: federal, provincial & local', subs: ['Federal government', 'Federal Parliament & law-making', 'Judiciary', 'Emergency & constitutional amendment', 'Provincial government', 'Local government', 'Constitutional bodies'] },
        { id: 'ga10', no: '1.10', title: 'Civil Service Act & Regulations', subs: ['Constitution of civil service & services', 'Organisational structure & posts', 'Fulfilment of vacancies', 'Code of conduct'],
          note: 'Based on the Civil Service Act, 2049 and Civil Service Regulations, 2050 (as amended). If a new Federal Civil Service Act comes into force before your exam, re-check these provisions.' },
        { id: 'ga11', no: '1.11', title: 'Functional scope of public services', subs: ['Concept & scope', 'Service delivery & governance tools'] },
        { id: 'ga12', no: '1.12', title: 'Public Service Charter', subs: ['Public Service Charter'] },
        { id: 'ga13', no: '1.13', title: 'Public policy', subs: ['Concept & definitions', 'Policy process & models'] },
        { id: 'ga14', no: '1.14', title: 'Fundamentals of management', subs: ['Management thinkers', 'Planning & organizing', 'Directing, motivation & leadership', 'Controlling, coordinating & decision-making'] },
        { id: 'ga15', no: '1.15', title: 'Government planning, budgeting & accounting', subs: ['Budgeting', 'Revenue & fiscal federalism', 'Accounting & audit'] },
        { id: 'ga16', no: '1.16', title: 'Current affairs (national & international)', subs: ['National', 'International'],
          note: 'Current affairs are checked as of Mangsir 2083 (November 2026). Re-check close to the exam.' }
      ]
    },
    {
      id: 's2', short: '2 · General Reasoning', marks: '25 × 1 = 25 marks',
      title: 'Section 2: General Reasoning Test',
      topics: [
        { id: 'lr', no: '2.1', title: 'Logical reasoning', marks: '9 × 1 = 9 marks',
          subs: ['Verbal ability (incl. jumbled words & common sense)', 'Alphanumeric series', 'Reasoning analogies', 'Classification', 'Coding-decoding', 'Order & ranking', 'Distance & directions', 'Analytical & logical reasoning (incl. matrix)', 'Assertion & reason', 'Statement & conclusion', 'Input-output', 'Venn diagram'] },
        { id: 'nr', no: '2.2', title: 'Numerical reasoning', marks: '8 × 1 = 8 marks',
          subs: ['Arithmetic series', 'Analogy', 'Classification', 'Arithmetical reasoning & operations (incl. coding)', 'Fraction', 'Percentage', 'Ratio', 'Average', 'Profit & loss', 'Time & work', 'Date & calendar', 'Data sufficiency', 'Data interpretation & verification'] },
        { id: 'sr', no: '2.3', title: 'Spatial reasoning', marks: '8 × 1 = 8 marks',
          subs: ['Figure series', 'Figure analogy', 'Figure classification', 'Figure matrix', 'Pattern completion', 'Embedded images', 'Image formation & analysis (incl. rule detection)', 'Mirror & water images', 'Cubes & dice', 'Paper folding & cutting'] }
      ]
    }
  ];

  /* ---------------- Sources ---------------- */
  var S = {
    con: ['Constitution of Nepal (2015) – Nepal Law Commission', 'https://lawcommission.gov.np/'],
    census: ['National Population and Housing Census 2021 (2078) – National Statistics Office', 'https://censusnepal.cbs.gov.np/'],
    nso: ['National Statistics Office, Nepal', 'https://nsonepal.gov.np/'],
    dos: ['Survey Department, Government of Nepal', 'https://dos.gov.np/'],
    dnpwc: ['Department of National Parks and Wildlife Conservation', 'https://dnpwc.gov.np/'],
    nea: ['Nepal Electricity Authority', 'https://www.nea.org.np/'],
    unesco: ['UNESCO World Heritage Centre – Nepal', 'https://whc.unesco.org/en/statesparties/np'],
    ramsar: ['Ramsar Sites Information Service', 'https://rsis.ramsar.org/'],
    npc: ['National Planning Commission', 'https://npc.gov.np/'],
    mof: ['Ministry of Finance', 'https://mof.gov.np/'],
    ird: ['Inland Revenue Department', 'https://ird.gov.np/'],
    nrb: ['Nepal Rastra Bank', 'https://www.nrb.org.np/'],
    un: ['United Nations – About us', 'https://www.un.org/en/about-us'],
    unCharter: ['Charter of the United Nations', 'https://www.un.org/en/about-us/un-charter'],
    unMembers: ['UN Member States', 'https://www.un.org/en/about-us/member-states'],
    saarc: ['SAARC Secretariat', 'https://www.saarc-sec.org/'],
    bimstec: ['BIMSTEC Secretariat', 'https://bimstec.org/'],
    mofa: ['Ministry of Foreign Affairs, Nepal', 'https://mofa.gov.np/'],
    sdg: ['UN – The 17 Goals', 'https://sdgs.un.org/goals'],
    paris: ['UNFCCC – The Paris Agreement', 'https://unfccc.int/process-and-meetings/the-paris-agreement'],
    lts: ['UNFCCC – Long-term strategies (Nepal LTS 2021)', 'https://unfccc.int/process/the-paris-agreement/long-term-strategies'],
    ozone: ['UNEP Ozone Secretariat – Montreal Protocol', 'https://ozone.unep.org/treaties/montreal-protocol'],
    cbd: ['Convention on Biological Diversity', 'https://www.cbd.int/'],
    psc: ['Public Service Commission (Lok Sewa Aayog)', 'https://psc.gov.np/'],
    mofaga: ['Ministry of Federal Affairs and General Administration', 'https://mofaga.gov.np/'],
    ec: ['Election Commission, Nepal', 'https://election.gov.np/'],
    csa: ['Civil Service Act, 2049 (as amended) – Nepal Law Commission', 'https://lawcommission.gov.np/'],
    gga: ['Good Governance (Management and Operation) Act, 2064 – Nepal Law Commission', 'https://lawcommission.gov.np/'],
    igfa: ['Intergovernmental Fiscal Arrangement Act, 2074 – Nepal Law Commission', 'https://lawcommission.gov.np/'],
    lgoa: ['Local Government Operation Act, 2074 – Nepal Law Commission', 'https://lawcommission.gov.np/'],
    syl: ['PSC syllabus: Computer Engineer, Gazetted Third Class (effective 2080/07/20)', 'https://psc.gov.np/'],
    fayol: ['Britannica – Henri Fayol', 'https://www.britannica.com/biography/Henri-Fayol'],
    taylor: ['Britannica – Frederick W. Taylor', 'https://www.britannica.com/biography/Frederick-W-Taylor'],
    maslow: ['Britannica – Abraham Maslow', 'https://www.britannica.com/biography/Abraham-H-Maslow'],
    drucker: ['Britannica – Peter Drucker', 'https://www.britannica.com/biography/Peter-Drucker'],
    simon: ['Britannica – Herbert A. Simon', 'https://www.britannica.com/biography/Herbert-A-Simon'],
    ldc: ['Kathmandu Post (30 Oct 2026): UN extends Nepal’s LDC graduation preparatory period until November 2029', 'https://kathmandupost.com/national/2026/10/30/un-extends-nepal-s-ldc-graduation-preparatory-period-until-november-2029'],
    ldcUn: ['UN LDC Portal – Nepal graduation status', 'https://www.un.org/ldcportal/content/nepal-graduation-status'],
    karki: ['News On AIR (13 Sep 2025): Sushila Karki sworn in as Nepal’s first woman Prime Minister', 'https://www.newsonair.gov.in/sushila-karki-sworn-in-as-nepals-first-woman-prime-minister'],
    balen: ['Dawn (Mar 2026): Rapper Shah sworn in as Nepali prime minister', 'https://www.dawn.com/news/1986102'],
    plan16: ['Republica: Council of Ministers approves 16th five-year plan', 'https://myrepublica.nagariknetwork.com/news/council-of-ministers-approves-16th-five-year-plan-aims-gdp-of-rs-8-6-trillion-after-five-years/'],
    fifa: ['FIFA World Cup 26', 'https://www.fifa.com/en/tournaments/mens/worldcup/canadamexicousa2026'],
    cop: ['UNFCCC – Conferences of the Parties', 'https://unfccc.int/process/bodies/supreme-bodies/conference-of-the-parties-cop']
  };

  var Q = [];
  var DEFAULT_SRC = {
    ga1: [['Britannica – Nepal', 'https://www.britannica.com/place/Nepal']],
    ga3: [['Britannica – Nepal', 'https://www.britannica.com/place/Nepal']],
    ga4: [['Britannica – Nepal: History', 'https://www.britannica.com/place/Nepal/History']],
    ga11: [['Standard public administration texts (concept question)', '']],
    ga12: [['Standard public administration texts (concept question)', '']],
    ga13: [['Standard public policy texts (concept question)', '']],
    ga14: [['Standard management texts (concept question)', '']],
    ga15: [S.mof],
    ga16: [['Standard general-knowledge reference', '']]
  };
  function add(t, st, list) {
    list.forEach(function (x) {
      x.t = t; x.st = st;
      if ((!x.src || !x.src.length) && DEFAULT_SRC[t]) x.src = DEFAULT_SRC[t];
      Q.push(x);
    });
  }
  /* Deterministic option shuffle (seeded by question text) so correct answers are not clustered on one letter.
     Questions marked fixed:true (Assertion–Reason, Data sufficiency) keep their standard option order. */
  function shuffleOptions(q) {
    if (q.fixed) return;
    var seed = 0, i;
    for (i = 0; i < q.q.length; i++) seed = (seed * 31 + q.q.charCodeAt(i)) >>> 0;
    function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }
    var idx = [0, 1, 2, 3];
    for (i = 3; i > 0; i--) { var j = Math.floor(rnd() * (i + 1)); var tmp = idx[i]; idx[i] = idx[j]; idx[j] = tmp; }
    var correct = q.o[q.a];
    q.o = idx.map(function (k) { return q.o[k]; });
    q.perm = idx; /* shuffled position -> original option index (used to match the Nepali options) */
    q.a = q.o.indexOf(correct);
  }

  /* =====================================================================
     SECTION 1 – GENERAL AWARENESS
     ===================================================================== */

  /* ---------- 1.1 Geography & demography ---------- */
  add('ga1', 'Physical geography', [
    { q: 'According to the official map adopted in 2077 BS (2020), what is the total area of Nepal?',
      o: ['147,181 sq km', '147,516 sq km', '145,391 sq km', '149,516 sq km'], a: 1,
      e: 'After including Limpiyadhura, Lipulekh and Kalapani in the official map (Second Amendment of the Constitution, 2077), Nepal\'s area is 147,516 sq km.',
      w: '147,181 sq km was the area used before the 2020 map update.', og: 'A', on: 'Survey Department / Constitution (Second Amendment)', src: [S.dos, S.con] },
    { q: 'What is the height of Sagarmatha (Mt. Everest) jointly announced by Nepal and China in December 2020?',
      o: ['8,848 m', '8,850 m', '8,848.86 m', '8,844.43 m'], a: 2,
      e: 'Nepal and China jointly announced the new height of 8,848.86 m on 8 December 2020.',
      w: '8,848 m was the older Indian survey figure; 8,844.43 m was China\'s 2005 rock height.', og: 'A', on: 'Survey Department, Nepal', src: [S.dos] },
    { q: 'Which is the largest province of Nepal by area?', o: ['Koshi', 'Bagmati', 'Karnali', 'Gandaki'], a: 2,
      e: 'Karnali Province is the largest province by area (about 27,984 sq km).', og: 'A', on: 'Constitution, Schedule 4 / Survey Department', src: [S.dos] },
    { q: 'Which is the smallest province of Nepal by area?', o: ['Madhesh', 'Lumbini', 'Sudurpashchim', 'Gandaki'], a: 0,
      e: 'Madhesh Province is the smallest by area (about 9,661 sq km) though it is one of the most densely populated.', og: 'A', on: 'Survey Department', src: [S.dos] },
    { q: 'Which is the largest district of Nepal by area?', o: ['Humla', 'Dolpa', 'Mugu', 'Taplejung'], a: 1,
      e: 'Dolpa (Karnali Province) is the largest district by area. Humla is the second largest.', og: 'A', on: 'Survey Department', src: [S.dos] },
    { q: 'Which is the smallest district of Nepal by area?', o: ['Lalitpur', 'Kathmandu', 'Bhaktapur', 'Parsa'], a: 2,
      e: 'Bhaktapur (about 119 sq km) is the smallest district by area.', og: 'A', on: 'Survey Department', src: [S.dos] },
    { q: 'The lowest point of Nepal (Kechana Kalan) is located in which district?', o: ['Morang', 'Saptari', 'Jhapa', 'Bara'], a: 2,
      e: 'Kechana Kalan in Jhapa district is the lowest point of Nepal.', og: 'A', on: 'Survey Department', src: [S.dos] },
    { q: 'How many of the world\'s fourteen peaks higher than 8,000 m lie (wholly or partly) in Nepal?', o: ['6', '7', '8', '10'], a: 2,
      e: 'Eight of the fourteen 8,000 m peaks are in Nepal: Everest, Kanchenjunga, Lhotse, Makalu, Cho Oyu, Dhaulagiri, Manaslu and Annapurna.', og: 'R', src: [S.dos] }
  ]);
  add('ga1', 'Demography (Census 2078)', [
    { q: 'What was the total population of Nepal according to the National Population and Housing Census 2078 (2021)?',
      o: ['26,494,504', '29,164,578', '30,378,055', '28,431,500'], a: 1,
      e: 'Census 2078 recorded 29,164,578 people.', w: '26,494,504 was the population in Census 2068 (2011).', og: 'A', on: 'Census 2078 – NSO', src: [S.census] },
    { q: 'What was the average annual population growth rate of Nepal according to Census 2078?', o: ['1.35%', '0.92%', '2.25%', '1.12%'], a: 1,
      e: 'The growth rate fell to 0.92% per year in Census 2078 (it was 1.35% in Census 2068).', og: 'A', on: 'Census 2078 – NSO', src: [S.census] },
    { q: 'What was the sex ratio (males per 100 females) of Nepal in Census 2078?', o: ['94.16', '95.59', '100.20', '98.50'], a: 1,
      e: 'The sex ratio was 95.59 males per 100 females (94.16 in Census 2068).', og: 'A', on: 'Census 2078 – NSO', src: [S.census] },
    { q: 'What was the literacy rate (population aged 5 years and above) according to Census 2078?', o: ['65.9%', '70.5%', '76.2%', '81.4%'], a: 2,
      e: 'The literacy rate of the population aged 5+ was 76.2% (65.9% in Census 2068).', og: 'A', on: 'Census 2078 – NSO', src: [S.census] },
    { q: 'What was the population density of Nepal according to Census 2078?', o: ['180 persons per sq km', '164 persons per sq km', '198 persons per sq km', '210 persons per sq km'], a: 2,
      e: 'Population density was 198 persons per sq km (180 in Census 2068).', og: 'A', on: 'Census 2078 – NSO', src: [S.census] },
    { q: 'Which was the most populous district of Nepal in Census 2078?', o: ['Morang', 'Kathmandu', 'Rupandehi', 'Jhapa'], a: 1,
      e: 'Kathmandu district was the most populous (about 2.04 million).', og: 'A', on: 'Census 2078 – NSO', src: [S.census] },
    { q: 'Which was the least populous district of Nepal in Census 2078?', o: ['Mustang', 'Dolpa', 'Manang', 'Rasuwa'], a: 2,
      e: 'Manang was the least populous district (5,658 people).', og: 'A', on: 'Census 2078 – NSO', src: [S.census] },
    { q: 'Census 2078 (2021) was Nepal\'s ______ national census.', o: ['10th', '11th', '12th', '13th'], a: 2,
      e: 'It was the 12th census. Nepal\'s first census was conducted in 1968 BS (1911 AD).', og: 'A', on: 'Census 2078 – NSO', src: [S.census] },
    { q: 'Which ecological belt had the largest share of Nepal\'s population in Census 2078?', o: ['Mountain', 'Hill', 'Terai', 'All three nearly equal'], a: 2,
      e: 'More than half of the population lives in the Terai; the Mountain belt has the smallest share.', og: 'A', on: 'Census 2078 – NSO', src: [S.census] }
  ]);
  add('ga1', 'Socio-cultural & economic geography', [
    { q: 'According to Census 2078, how many caste/ethnic groups were recorded in Nepal?', o: ['125', '126', '142', '131'], a: 2,
      e: 'Census 2078 recorded 142 caste/ethnic groups (125 in Census 2068).', og: 'A', on: 'Census 2078 – NSO', src: [S.census] },
    { q: 'According to Census 2078, how many languages were reported as mother tongues?', o: ['123', '124', '129', '131'], a: 1,
      e: 'Census 2078 recorded 124 mother tongues (123 in Census 2068).', og: 'A', on: 'Census 2078 – NSO', src: [S.census] },
    { q: 'Which is the most widely spoken mother tongue in Nepal according to Census 2078?', o: ['Maithili', 'Nepali', 'Bhojpuri', 'Tharu'], a: 1,
      e: 'Nepali is the mother tongue of about 44.9% of the population, followed by Maithili and Bhojpuri.', og: 'A', on: 'Census 2078 – NSO', src: [S.census] },
    { q: 'How many metropolitan cities are there in Nepal?', o: ['4', '6', '11', '7'], a: 1,
      e: 'There are 6 metropolitan cities: Kathmandu, Lalitpur, Pokhara, Bharatpur, Biratnagar and Birgunj.', w: '11 is the number of sub-metropolitan cities.', og: 'A', on: 'MoFAGA', src: [S.mofaga] }
  ]);

  /* ---------- 1.2 Natural resources ---------- */
  add('ga2', 'Water resources & hydropower', [
    { q: 'What is the commonly cited theoretical hydropower potential of Nepal?', o: ['42,000 MW', '83,000 MW', '25,000 MW', '1,20,000 MW'], a: 1,
      e: 'Nepal\'s theoretical hydropower potential is commonly cited as about 83,000 MW, of which about 42,000 MW is considered economically feasible.', og: 'A', on: 'Nepal Electricity Authority', src: [S.nea] },
    { q: 'Nepal\'s first hydropower plant, Pharping, was commissioned in 1968 BS with what capacity?', o: ['500 kW', '640 kW', '1 MW', '144 kW'], a: 0,
      e: 'Pharping hydropower station (1968 BS / 1911 AD) had a capacity of 500 kW. It is one of the oldest in South Asia.', og: 'A', on: 'Nepal Electricity Authority', src: [S.nea] },
    { q: 'What is the installed capacity of the Upper Tamakoshi Hydroelectric Project (Dolakha)?', o: ['144 MW', '456 MW', '69 MW', '900 MW'], a: 1,
      e: 'Upper Tamakoshi has an installed capacity of 456 MW.', w: '144 MW is Kali Gandaki A; 900 MW is Arun-3.', og: 'A', on: 'Nepal Electricity Authority', src: [S.nea] },
    { q: 'Which river is NOT a tributary of the Koshi (Saptakoshi) river system?', o: ['Arun', 'Tamor', 'Dudh Koshi', 'Marsyangdi'], a: 3,
      e: 'Marsyangdi belongs to the Gandaki (Saptagandaki) system. Arun, Tamor, Dudh Koshi, Sun Koshi, Tama Koshi, Likhu and Indrawati form the Saptakoshi.', og: 'R', src: [S.dos] },
    { q: 'Which is the longest river flowing within Nepal?', o: ['Koshi', 'Gandaki', 'Karnali', 'Bagmati'], a: 2,
      e: 'The Karnali is the longest river in Nepal.', og: 'R', src: [S.dos] },
    { q: 'Which is the largest lake of Nepal?', o: ['Phewa', 'Rara', 'Shey-Phoksundo', 'Tilicho'], a: 1,
      e: 'Rara Lake (Mugu) is the largest lake of Nepal (about 10.8 sq km).', w: 'Shey-Phoksundo is the deepest; Tilicho is one of the highest-altitude lakes.', og: 'R', src: [S.dnpwc] },
    { q: 'Which is the deepest lake of Nepal?', o: ['Rara', 'Shey-Phoksundo', 'Begnas', 'Gosainkunda'], a: 1,
      e: 'Shey-Phoksundo Lake in Dolpa is the deepest lake of Nepal.', og: 'R', src: [S.dnpwc] }
  ]);
  add('ga2', 'Forests, protected areas & wetlands', [
    { q: 'How many national parks are there in Nepal?', o: ['10', '12', '14', '20'], a: 1,
      e: 'Nepal has 12 national parks, 1 wildlife reserve (Koshi Tappu), 1 hunting reserve (Dhorpatan), 6 conservation areas and 13 buffer zones.', og: 'A', on: 'DNPWC', src: [S.dnpwc] },
    { q: 'Which was the first national park of Nepal?', o: ['Sagarmatha', 'Chitwan', 'Langtang', 'Rara'], a: 1,
      e: 'Chitwan National Park was established in 1973 AD (2030 BS) and listed as a World Heritage Site in 1984.', og: 'A', on: 'DNPWC / UNESCO', src: [S.dnpwc, S.unesco] },
    { q: 'Which is the largest national park of Nepal?', o: ['Chitwan', 'Bardiya', 'Shey-Phoksundo', 'Makalu Barun'], a: 2,
      e: 'Shey-Phoksundo National Park (about 3,555 sq km) is the largest national park.', og: 'A', on: 'DNPWC', src: [S.dnpwc] },
    { q: 'Which is the smallest national park of Nepal?', o: ['Rara', 'Khaptad', 'Shivapuri Nagarjun', 'Banke'], a: 0,
      e: 'Rara National Park (about 106 sq km) is the smallest national park.', og: 'A', on: 'DNPWC', src: [S.dnpwc] },
    { q: 'Which is the largest protected area (conservation area) of Nepal?', o: ['Kanchenjunga CA', 'Annapurna CA', 'Manaslu CA', 'Api Nampa CA'], a: 1,
      e: 'Annapurna Conservation Area (about 7,629 sq km) is the largest protected area in Nepal.', og: 'A', on: 'DNPWC', src: [S.dnpwc] },
    { q: 'How many Ramsar sites (wetlands of international importance) does Nepal have?', o: ['8', '9', '10', '12'], a: 2,
      e: 'Nepal has 10 Ramsar sites. Koshi Tappu was the first, listed in 1987.', og: 'A', on: 'Ramsar Sites Information Service', src: [S.ramsar] },
    { q: 'Which are the two natural World Heritage Sites of Nepal?', o: ['Chitwan & Bardiya', 'Sagarmatha & Chitwan', 'Sagarmatha & Langtang', 'Lumbini & Chitwan'], a: 1,
      e: 'Sagarmatha National Park (1979) and Chitwan National Park (1984) are natural sites. Kathmandu Valley and Lumbini are cultural sites.', og: 'A', on: 'UNESCO World Heritage Centre', src: [S.unesco] }
  ]);
  add('ga2', 'Minerals', [
    { q: 'Kharidhunga, known for its magnesite deposit, is located in which district?', o: ['Dolakha', 'Sindhupalchok', 'Makwanpur', 'Udayapur'], a: 0,
      e: 'The Kharidhunga magnesite deposit is in Dolakha district.', og: 'R', src: [['Department of Mines and Geology', 'https://dmgnepal.gov.np/']] },
    { q: 'Limestone, one of Nepal\'s most-used minerals, is mainly used for making:', o: ['Cement', 'Glass only', 'Fertilizer only', 'Steel wire'], a: 0,
      e: 'Limestone is the main raw material of cement; cement industries in Nepal (e.g., in Udayapur, Hetauda, Dang, Palpa) depend on it.', og: 'R', src: [['Department of Mines and Geology', 'https://dmgnepal.gov.np/']] }
  ]);

  /* ---------- 1.3 Diversity, climate, livelihood ---------- */
  add('ga3', 'Geographical diversity', [
    { q: 'The Siwalik range of Nepal is also known as:', o: ['Mahabharat', 'Chure', 'Himal', 'Bhabar'], a: 1,
      e: 'The Siwalik range is called the Chure range. It is the youngest and most fragile mountain range of Nepal.', og: 'R', src: [S.dos] },
    { q: 'Which of the following is an Inner Terai (Bhitri Madhesh) valley?', o: ['Kathmandu', 'Dang', 'Pokhara', 'Jumla'], a: 1,
      e: 'Dang, Chitwan and Surkhet are Inner Terai valleys lying between the Chure and Mahabharat ranges.', og: 'R', src: [S.dos] },
    { q: 'The porous belt of boulders and gravel at the foot of the Chure hills, where streams often disappear underground, is called:', o: ['Terai', 'Bhabar', 'Dun', 'Tar'], a: 1,
      e: 'The Bhabar zone lies at the foot of the Chure; its coarse sediment lets streams sink underground.', og: 'R', src: [] }
  ]);
  add('ga3', 'Climate', [
    { q: 'During which months does Nepal receive most of its rainfall from the summer monsoon?', o: ['December–February', 'March–May', 'June–September', 'October–November'], a: 2,
      e: 'Around 80% of annual rainfall comes from the south-west summer monsoon, June to September.', og: 'R', src: [['Department of Hydrology and Meteorology', 'https://www.dhm.gov.np/']] },
    { q: 'Which area of Nepal receives the highest annual rainfall?', o: ['Lumle (Kaski)', 'Jomsom (Mustang)', 'Biratnagar (Morang)', 'Jumla'], a: 0,
      e: 'Lumle, in Kaski district south of the Annapurna range, records the highest rainfall in Nepal.', og: 'R', src: [['Department of Hydrology and Meteorology', 'https://www.dhm.gov.np/']] },
    { q: 'Upper Mustang receives very little rainfall mainly because it lies in the:', o: ['Rain-shadow area of the Himalaya', 'Path of the monsoon', 'Inner Terai', 'Chure range'], a: 0,
      e: 'Areas north of the main Himalayan range (Mustang, Manang, Dolpa) lie in the rain-shadow and are dry.', og: 'R', src: [] }
  ]);
  add('ga3', 'Livelihood & lifestyle', [
    { q: 'The seasonal movement of herders with their livestock between high summer pastures and low winter pastures is called:', o: ['Shifting cultivation', 'Transhumance', 'Terrace farming', 'Nomadic trade'], a: 1,
      e: 'Transhumance is common in Nepal\'s mountain region (e.g., yak and sheep herding).', og: 'R', src: [] },
    { q: 'In the hilly regions of Nepal, slopes are commonly cultivated using:', o: ['Terrace farming', 'Plantation farming only', 'Ranching', 'Hydroponics'], a: 0,
      e: 'Terraces reduce soil erosion and make farming possible on steep slopes.', og: 'R', src: [] }
  ]);

  /* ---------- 1.4 Modern history ---------- */
  add('ga4', 'Unification & early modern period', [
    { q: 'Prithvi Narayan Shah conquered Kathmandu in which year?', o: ['1801 BS', '1825 BS', '1826 BS', '1831 BS'], a: 1,
      e: 'Kathmandu was conquered on Indra Jatra in 1825 BS (1768 AD). Nuwakot was conquered earlier, in 1801 BS.', og: 'R', src: [] },
    { q: 'The Sugauli Treaty, after the Anglo-Nepal War, was concluded in:', o: ['1814 AD', '1816 AD', '1846 AD', '1923 AD'], a: 1,
      e: 'The Treaty of Sugauli was ratified in 1816 AD (1872 BS); Nepal lost large territories to the British East India Company.', og: 'R', src: [] },
    { q: 'Dharahara (Bhimsen Stambha) was originally built by:', o: ['Jung Bahadur Rana', 'Bhimsen Thapa', 'Prithvi Narayan Shah', 'Chandra Shumsher'], a: 1,
      e: 'Mukhtiyar Bhimsen Thapa built Dharahara in 1832 AD.', og: 'R', src: [] }
  ]);
  add('ga4', 'Rana period & social reforms', [
    { q: 'Rana rule began after which event?', o: ['Bhandarkhal Parva', 'Kot Parva (1903 BS)', 'Alau Parva', 'Sugauli Treaty'], a: 1,
      e: 'Jung Bahadur Kunwar rose to power after the Kot massacre (Kot Parva) in 1903 BS (1846 AD), starting 104 years of Rana rule.', og: 'R', src: [] },
    { q: 'The first Muluki Ain (legal code) of Nepal was promulgated in 1910 BS by:', o: ['Jung Bahadur Rana', 'Bir Shumsher', 'Chandra Shumsher', 'Ranodip Singh'], a: 0,
      e: 'Jung Bahadur Rana promulgated the Muluki Ain in 1910 BS (1854 AD).', og: 'R', src: [] },
    { q: 'Which Rana Prime Minister abolished the Sati system and slavery?', o: ['Jung Bahadur', 'Dev Shumsher', 'Chandra Shumsher', 'Juddha Shumsher'], a: 2,
      e: 'Chandra Shumsher abolished Sati in 1977 BS (1920) and slavery in 1981 BS (1924).', og: 'R', src: [] },
    { q: 'Gorkhapatra, Nepal\'s oldest newspaper, started publication in 1958 BS during the rule of:', o: ['Chandra Shumsher', 'Dev Shumsher', 'Bir Shumsher', 'Mohan Shumsher'], a: 1,
      e: 'Gorkhapatra began in 1958 BS (1901 AD) under the liberal Rana PM Dev Shumsher.', og: 'R', src: [] },
    { q: 'Tri-Chandra College, the first college of Nepal, was established in:', o: ['1910 BS', '1975 BS', '2016 BS', '1958 BS'], a: 1,
      e: 'Tri-Chandra College was established in 1975 BS (1918 AD). Durbar High School (1910 BS) was the first school on modern lines.', og: 'R', src: [] }
  ]);
  add('ga4', 'Democratic movements & political change', [
    { q: 'Which of the following was NOT one of the four martyrs executed in 1997 BS?', o: ['Shukraraj Shastri', 'Dharmabhakta Mathema', 'Gangalal Shrestha', 'B.P. Koirala'], a: 3,
      e: 'The four martyrs were Shukraraj Shastri, Dharmabhakta Mathema, Gangalal Shrestha and Dashrath Chand.', og: 'R', src: [] },
    { q: 'Democracy was established in Nepal, ending Rana rule, in:', o: ['2007 BS', '2015 BS', '2017 BS', '2046 BS'], a: 0,
      e: 'Democracy was declared on Falgun 7, 2007 BS (1951 AD), ending 104 years of Rana rule.', og: 'R', src: [] },
    { q: 'Who became the first elected Prime Minister of Nepal after the general election of 2015 BS?', o: ['Matrika Prasad Koirala', 'B.P. Koirala', 'Tanka Prasad Acharya', 'Ganesh Man Singh'], a: 1,
      e: 'B.P. Koirala of the Nepali Congress became the first elected PM after the 2015 BS (1959) general election.', og: 'R', src: [] },
    { q: 'Nepal was declared a Federal Democratic Republic by the first meeting of the Constituent Assembly on:', o: ['Jestha 15, 2065', 'Asoj 3, 2072', 'Baishakh 11, 2063', 'Mangsir 5, 2063'], a: 0,
      e: 'The first CA meeting on Jestha 15, 2065 (28 May 2008) abolished the monarchy.', w: 'Asoj 3, 2072 is Constitution Day; Mangsir 5, 2063 is the Comprehensive Peace Accord.', og: 'R', src: [] },
    { q: 'The Comprehensive Peace Accord between the Government of Nepal and the CPN (Maoist) was signed on:', o: ['Mangsir 5, 2063', 'Jestha 15, 2065', 'Chaitra 28, 2064', 'Baishakh 11, 2063'], a: 0,
      e: 'The CPA was signed on Mangsir 5, 2063 (21 November 2006), formally ending the armed conflict.', og: 'R', src: [] },
    { q: 'Including the Constitution of Nepal 2072, how many constitutions has Nepal had?', o: ['5', '6', '7', '8'], a: 2,
      e: 'Seven: Government of Nepal Act 2004, Interim Government of Nepal Act 2007, Constitution of the Kingdom of Nepal 2015, Constitution of Nepal 2019, Constitution of the Kingdom of Nepal 2047, Interim Constitution 2063 and Constitution of Nepal 2072.', og: 'R', src: [S.con] }
  ]);
  add('ga4', 'Notable personalities', [
    { q: 'Who is known as "Adikavi" (first poet) of Nepali language?', o: ['Laxmi Prasad Devkota', 'Bhanubhakta Acharya', 'Motiram Bhatta', 'Lekhnath Paudyal'], a: 1,
      e: 'Bhanubhakta Acharya, who wrote the Nepali Ramayana, is honoured as Adikavi.', w: 'Devkota is "Mahakavi"; Lekhnath Paudyal is "Kavi Shiromani".', og: 'R', src: [] },
    { q: '"Muna Madan" was written by:', o: ['Bhanubhakta Acharya', 'Laxmi Prasad Devkota', 'Balkrishna Sama', 'Parijat'], a: 1,
      e: 'Mahakavi Laxmi Prasad Devkota wrote the popular long poem "Muna Madan".', og: 'R', src: [] },
    { q: 'Araniko, the Nepali artisan, is famous for building the White Stupa in:', o: ['Lhasa', 'Beijing', 'Kathmandu', 'Bodh Gaya'], a: 1,
      e: 'Araniko went to China in the 13th century and built the White Stupa (Miaoying Temple) in Beijing during the Yuan dynasty.', og: 'R', src: [] },
    { q: 'Mt. Everest was first climbed by Tenzing Norgay Sherpa and Edmund Hillary on:', o: ['29 May 1953', '29 May 1950', '15 June 1953', '8 May 1978'], a: 0,
      e: 'The first ascent was on 29 May 1953, now marked as International Everest Day.', og: 'R', src: [] }
  ]);

  /* ---------- 1.5 Periodic plan ---------- */
  add('ga5', '16th Plan', [
    { q: 'What is the period of Nepal\'s current (16th) periodic plan?', o: ['FY 2076/77 – 2080/81', 'FY 2081/82 – 2085/86', 'FY 2080/81 – 2084/85', 'FY 2082/83 – 2086/87'], a: 1,
      e: 'The 16th Plan covers FY 2081/82 to 2085/86. The 15th Plan covered 2076/77 to 2080/81.', og: 'A', on: 'National Planning Commission', src: [S.npc, S.plan16] },
    { q: 'What is the central theme (national goal) of the 16th Plan?', o: ['Prosperous Nepal, Happy Nepali', 'Good Governance, Social Justice and Prosperity', 'Poverty Alleviation', 'Graduation from LDC'], a: 1,
      e: 'The 16th Plan is framed around "Good Governance, Social Justice and Prosperity".', w: '"Prosperous Nepal, Happy Nepali" is the long-term national vision.', og: 'A', on: 'National Planning Commission', src: [S.npc, S.plan16] },
    { q: 'What is Nepal\'s long-term national vision adopted with the 15th Plan?', o: ['Prosperous Nepal, Happy Nepali', 'Digital Nepal', 'New Nepal 2030', 'Green Nepal'], a: 0,
      e: 'The long-term vision is "Samriddha Nepal, Sukhi Nepali" (Prosperous Nepal, Happy Nepali), with a horizon up to 2100 BS.', og: 'A', on: 'National Planning Commission', src: [S.npc] },
    { q: 'The 16th Plan aims to reduce the population below the absolute poverty line from about 20.3% to:', o: ['5%', '12%', '15%', '10%'], a: 1,
      e: 'The plan targets reducing poverty to 12% from 20.27% (Nepal Living Standards Survey IV, 2022/23).', og: 'A', on: 'National Planning Commission (as reported)', src: [S.plan16, S.npc] },
    { q: 'According to the Nepal Living Standards Survey IV (2022/23), what share of Nepal\'s population lives below the national poverty line?', o: ['18.7%', '20.27%', '25.16%', '15.0%'], a: 1,
      e: 'NLSS-IV found 20.27% of the population below the poverty line.', og: 'A', on: 'National Statistics Office (NLSS-IV)', src: [S.nso] }
  ]);
  add('ga5', 'Planning history & institutions', [
    { q: 'Nepal\'s first periodic plan was implemented during:', o: ['2013–2018 BS', '2007–2012 BS', '2019–2022 BS', '2027–2032 BS'], a: 0,
      e: 'The First Five-Year Plan ran from 2013 to 2018 BS (1956–1961 AD).', og: 'A', on: 'National Planning Commission', src: [S.npc] },
    { q: 'Who chairs the National Planning Commission of Nepal?', o: ['Finance Minister', 'Prime Minister', 'President', 'Vice-Chairperson of NPC'], a: 1,
      e: 'The Prime Minister is the ex-officio Chairperson of the NPC; the Vice-Chairperson leads its day-to-day work.', og: 'A', on: 'National Planning Commission', src: [S.npc] }
  ]);

  /* ---------- 1.6 SD, environment, S&T ---------- */
  add('ga6', 'Sustainable development', [
    { q: 'How many goals and targets are included in the Sustainable Development Goals (SDGs)?', o: ['8 goals, 21 targets', '17 goals, 169 targets', '17 goals, 231 targets', '15 goals, 169 targets'], a: 1,
      e: 'The 2030 Agenda (adopted September 2015) has 17 goals and 169 targets.', w: '8 goals were the MDGs (2000–2015).', og: 'A', on: 'United Nations', src: [S.sdg] },
    { q: 'The SDGs are to be achieved by the year:', o: ['2025', '2030', '2035', '2045'], a: 1,
      e: 'The SDGs form the 2030 Agenda for Sustainable Development.', og: 'A', on: 'United Nations', src: [S.sdg] },
    { q: 'SDG 13 is about:', o: ['Life below water', 'Climate action', 'Clean water and sanitation', 'Affordable and clean energy'], a: 1,
      e: 'Goal 13 = Climate Action. Goal 6 = Clean Water & Sanitation, Goal 7 = Clean Energy, Goal 14 = Life Below Water.', og: 'A', on: 'United Nations', src: [S.sdg] }
  ]);
  add('ga6', 'Environment, pollution & climate change', [
    { q: 'The Paris Agreement (2015) aims to limit global temperature rise to:', o: ['Well below 2°C, pursuing 1.5°C', 'Below 3°C', 'Exactly 1°C', 'Below 4°C'], a: 0,
      e: 'The Paris Agreement aims to hold warming well below 2°C above pre-industrial levels and pursue efforts to limit it to 1.5°C.', og: 'A', on: 'UNFCCC', src: [S.paris] },
    { q: 'The Montreal Protocol (1987) deals with:', o: ['Greenhouse gas emissions', 'Protection of the ozone layer', 'Wetlands', 'Biodiversity'], a: 1,
      e: 'The Montreal Protocol phases out ozone-depleting substances such as CFCs.', w: 'Ramsar covers wetlands; CBD covers biodiversity; Kyoto/Paris cover GHGs.', og: 'A', on: 'UNEP Ozone Secretariat', src: [S.ozone] },
    { q: 'By which year does Nepal aim to achieve net-zero greenhouse gas emissions (Long-term Strategy, 2021)?', o: ['2030', '2045', '2050', '2070'], a: 1,
      e: 'Nepal\'s Long-term Strategy for Net-zero Emissions (2021) targets net-zero by 2045.', og: 'A', on: 'UNFCCC (Nepal LTS 2021)', src: [S.lts] },
    { q: 'PM2.5, a common air-quality indicator, refers to particles with diameter of:', o: ['2.5 millimetres or less', '2.5 micrometres or less', '25 micrometres or less', '2.5 nanometres or less'], a: 1,
      e: 'PM2.5 = fine particulate matter of 2.5 micrometres (µm) or smaller, which can reach deep into the lungs.', og: 'R', src: [] },
    { q: 'Which gas contributes the most to human-caused global warming?', o: ['Carbon dioxide', 'Oxygen', 'Nitrogen', 'Argon'], a: 0,
      e: 'CO₂ from burning fossil fuels and deforestation is the largest contributor; methane and nitrous oxide are other major GHGs.', og: 'R', src: [S.paris] },
    { q: 'The 30th UN Climate Change Conference (COP30) in 2025 was held in:', o: ['Baku, Azerbaijan', 'Dubai, UAE', 'Belém, Brazil', 'Glasgow, UK'], a: 2,
      e: 'COP30 was held in Belém, Brazil (November 2025). COP29 was in Baku (2024) and COP28 in Dubai (2023).', og: 'A', on: 'UNFCCC', src: [S.cop] }
  ]);
  add('ga6', 'Biodiversity', [
    { q: 'According to the 2022 national tiger survey, how many wild tigers were there in Nepal?', o: ['121', '235', '355', '452'], a: 2,
      e: 'The 2022 survey counted 355 tigers, nearly triple the 121 counted in 2010.', og: 'A', on: 'DNPWC', src: [S.dnpwc] },
    { q: 'The Convention on Biological Diversity (CBD) was opened for signature at the:', o: ['Rio Earth Summit, 1992', 'Stockholm Conference, 1972', 'Kyoto, 1997', 'Johannesburg, 2002'], a: 0,
      e: 'The CBD was opened for signature at the UN Conference on Environment and Development (Earth Summit), Rio de Janeiro, 1992.', og: 'A', on: 'CBD Secretariat', src: [S.cbd] }
  ]);
  add('ga6', 'Science & technology', [
    { q: 'Nepal\'s first satellite, NepaliSat-1, was launched in:', o: ['2017', '2019', '2021', '2023'], a: 1,
      e: 'NepaliSat-1 was launched in April 2019 (deployed from the ISS) under the BIRDS-3 project with NAST.', og: 'R', src: [['Nepal Academy of Science and Technology', 'https://nast.gov.np/']] },
    { q: 'The first computer brought to Nepal (IBM 1401) was used for:', o: ['Election counting', 'Census 2028 BS', 'Banking', 'Telecommunications'], a: 1,
      e: 'The IBM 1401 was brought for processing the 2028 BS (1971) census.', og: 'R', src: [] },
    { q: 'Which act governs electronic records and digital signatures in Nepal?', o: ['Electronic Transactions Act, 2063', 'Right to Information Act, 2064', 'Telecommunications Act, 2053', 'Privacy Act, 2075'], a: 0,
      e: 'The Electronic Transactions Act, 2063 (2008) gives legal recognition to electronic records and digital signatures and covers cyber crime.', og: 'R', src: [['Electronic Transactions Act, 2063 – Nepal Law Commission', 'https://lawcommission.gov.np/']] },
    { q: 'The SI unit of electric current is:', o: ['Volt', 'Ohm', 'Ampere', 'Watt'], a: 2,
      e: 'Ampere is the SI base unit of current. Volt = potential difference, Ohm = resistance, Watt = power.', og: 'R', src: [] },
    { q: 'Deficiency of vitamin C causes:', o: ['Rickets', 'Scurvy', 'Night blindness', 'Beriberi'], a: 1,
      e: 'Scurvy is caused by vitamin C deficiency. Rickets: vitamin D; night blindness: vitamin A; beriberi: vitamin B1.', og: 'R', src: [] },
    { q: 'The speed of light in vacuum is approximately:', o: ['3 × 10⁵ m/s', '3 × 10⁸ m/s', '3 × 10¹⁰ m/s', '340 m/s'], a: 1,
      e: 'c ≈ 3 × 10⁸ m/s (299,792,458 m/s). 340 m/s is roughly the speed of sound in air.', og: 'R', src: [] }
  ]);

  /* ---------- 1.7 International ---------- */
  add('ga7', "Nepal's foreign relations", [
    { q: 'Nepal became a member of the United Nations on:', o: ['24 October 1945', '14 December 1955', '1 August 1955', '8 December 1985'], a: 1,
      e: 'Nepal joined the UN on 14 December 1955.', w: '1 Aug 1955: diplomatic relations with China; 8 Dec 1985: SAARC founded.', og: 'A', on: 'UN Member States', src: [S.unMembers] },
    { q: 'With which country did Nepal first establish formal diplomatic relations?', o: ['India', 'China', 'United Kingdom', 'USA'], a: 2,
      e: 'Nepal\'s relations with the United Kingdom date from 1816; it is the first country with which Nepal established diplomatic relations.', og: 'A', on: 'Ministry of Foreign Affairs', src: [S.mofa] },
    { q: 'Nepal served as a non-permanent member of the UN Security Council in:', o: ['1969–70 and 1988–89', '1975–76 and 1995–96', '2001–02 only', 'Never'], a: 0,
      e: 'Nepal has served twice on the UNSC: 1969–70 and 1988–89.', og: 'A', on: 'Ministry of Foreign Affairs', src: [S.mofa] },
    { q: 'Nepal is a founding member of which movement launched in Belgrade in 1961?', o: ['Commonwealth', 'Non-Aligned Movement', 'G-77', 'ASEAN'], a: 1,
      e: 'Nepal attended the first NAM summit (Belgrade, 1961) as a founding member; non-alignment is a core principle of its foreign policy.', og: 'A', on: 'Ministry of Foreign Affairs', src: [S.mofa] }
  ]);
  add('ga7', 'United Nations', [
    { q: 'The United Nations was founded on:', o: ['26 June 1945', '24 October 1945', '10 December 1948', '1 January 1942'], a: 1,
      e: 'The UN came into existence on 24 October 1945 when the Charter entered into force. The Charter was signed on 26 June 1945 in San Francisco.', og: 'A', on: 'United Nations', src: [S.un, S.unCharter] },
    { q: 'How many member states does the United Nations have?', o: ['191', '192', '193', '195'], a: 2,
      e: 'The UN has 193 member states (South Sudan, 2011, was the latest).', og: 'A', on: 'United Nations', src: [S.unMembers] },
    { q: 'How many principal organs does the UN have under its Charter?', o: ['5', '6', '7', '4'], a: 1,
      e: 'Six: General Assembly, Security Council, ECOSOC, Trusteeship Council, International Court of Justice and Secretariat.', og: 'A', on: 'Charter of the UN', src: [S.unCharter] },
    { q: 'The UN Security Council consists of how many members?', o: ['10', '15', '20', '5'], a: 1,
      e: '15 members: 5 permanent (China, France, Russia, UK, USA) and 10 non-permanent elected for 2-year terms.', og: 'A', on: 'Charter of the UN', src: [S.unCharter] },
    { q: 'The International Court of Justice is located in:', o: ['Geneva', 'New York', 'The Hague', 'Vienna'], a: 2,
      e: 'The ICJ sits at the Peace Palace in The Hague, Netherlands.', og: 'A', on: 'United Nations', src: [S.un] }
  ]);
  add('ga7', 'SAARC', [
    { q: 'SAARC was established on 8 December 1985 in:', o: ['Kathmandu', 'Dhaka', 'New Delhi', 'Colombo'], a: 1,
      e: 'SAARC was founded at the first summit in Dhaka on 8 December 1985.', og: 'A', on: 'SAARC Secretariat', src: [S.saarc] },
    { q: 'Where is the SAARC Secretariat located?', o: ['Dhaka', 'Kathmandu', 'Islamabad', 'Thimphu'], a: 1,
      e: 'The SAARC Secretariat was established in Kathmandu in 1987.', og: 'A', on: 'SAARC Secretariat', src: [S.saarc] },
    { q: 'Which country became the eighth member of SAARC in 2007?', o: ['Myanmar', 'Afghanistan', 'Iran', 'China'], a: 1,
      e: 'Afghanistan joined SAARC in 2007 as the eighth member.', og: 'A', on: 'SAARC Secretariat', src: [S.saarc] },
    { q: 'The 18th (most recent) SAARC Summit was held in 2014 in:', o: ['Islamabad', 'Malé', 'Kathmandu', 'Thimphu'], a: 2,
      e: 'The 18th Summit was held in Kathmandu in November 2014. Nepal also hosted the 3rd (1987) and 11th (2002) summits. The 19th summit (Islamabad, 2016) did not take place.', og: 'A', on: 'SAARC Secretariat', src: [S.saarc] }
  ]);
  add('ga7', 'BIMSTEC', [
    { q: 'BIMSTEC was established in 1997 through the:', o: ['Dhaka Declaration', 'Bangkok Declaration', 'Kathmandu Declaration', 'Colombo Declaration'], a: 1,
      e: 'BIMSTEC was formed by the Bangkok Declaration of 6 June 1997.', og: 'A', on: 'BIMSTEC Secretariat', src: [S.bimstec] },
    { q: 'In which year did Nepal become a full member of BIMSTEC?', o: ['1997', '2000', '2004', '2014'], a: 2,
      e: 'Nepal and Bhutan became full members in 2004.', og: 'A', on: 'BIMSTEC Secretariat', src: [S.bimstec] },
    { q: 'How many member states does BIMSTEC have?', o: ['5', '7', '8', '9'], a: 1,
      e: 'Seven: Bangladesh, Bhutan, India, Myanmar, Nepal, Sri Lanka and Thailand.', og: 'A', on: 'BIMSTEC Secretariat', src: [S.bimstec] },
    { q: 'Where is the permanent Secretariat of BIMSTEC?', o: ['Bangkok', 'Kathmandu', 'Dhaka', 'Colombo'], a: 2,
      e: 'The BIMSTEC Secretariat is in Dhaka, Bangladesh (established 2014).', og: 'A', on: 'BIMSTEC Secretariat', src: [S.bimstec] },
    { q: 'The BIMSTEC Charter was adopted at which summit?', o: ['4th Summit, Kathmandu (2018)', '5th Summit, Colombo (2022)', '3rd Summit, Nay Pyi Taw (2014)', '6th Summit, Bangkok (2025)'], a: 1,
      e: 'The Charter was signed at the 5th Summit hosted by Sri Lanka (Colombo, virtually) in March 2022. Kathmandu hosted the 4th Summit in 2018.', og: 'A', on: 'BIMSTEC Secretariat', src: [S.bimstec] }
  ]);

  /* ---------- 1.8 Constitution ---------- */
  add('ga8', 'General & Preamble', [
    { q: 'The Constitution of Nepal was promulgated by the Constituent Assembly on:', o: ['Jestha 15, 2065', 'Asoj 3, 2072', 'Magh 7, 2072', 'Baishakh 12, 2072'], a: 1,
      e: 'It was promulgated on Asoj 3, 2072 (20 September 2015), celebrated as Constitution Day.', og: 'A', on: 'Constitution of Nepal', src: [S.con] },
    { q: 'The Constitution of Nepal (original) contains:', o: ['35 parts, 308 articles, 9 schedules', '37 parts, 302 articles, 8 schedules', '35 parts, 305 articles, 7 schedules', '25 parts, 167 articles, 5 schedules'], a: 0,
      e: 'The Constitution has 35 parts, 308 articles and 9 schedules.', og: 'A', on: 'Constitution of Nepal', src: [S.con] },
    { q: 'The Second Amendment of the Constitution (2077 BS) was related to:', o: ['Proportional inclusion', 'The new map in the coat of arms (Schedule 3)', 'Citizenship', 'Fundamental rights'], a: 1,
      e: 'The Second Amendment (2077) updated the coat of arms in Schedule 3 to include the new political map with Limpiyadhura, Lipulekh and Kalapani.', og: 'A', on: 'Constitution of Nepal (Second Amendment)', src: [S.con] }
  ]);
  add('ga8', 'Part 1: Preliminary', [
    { q: 'Under Article 2 of the Constitution, sovereignty and state authority of Nepal are vested in:', o: ['The President', 'The Federal Parliament', 'The Nepali people', 'The Constitution'], a: 2,
      e: 'Article 2: The sovereignty and state authority of Nepal are vested in the Nepali people.', w: 'Article 1 says the Constitution is the fundamental law.', og: 'A', on: 'Constitution of Nepal, Art. 2', src: [S.con] },
    { q: 'Which Article declares the Constitution as the fundamental law of Nepal?', o: ['Article 1', 'Article 2', 'Article 4', 'Article 56'], a: 0,
      e: 'Article 1(1): This Constitution is the fundamental law of Nepal; any law inconsistent with it is void to the extent of inconsistency.', og: 'A', on: 'Constitution of Nepal, Art. 1', src: [S.con] },
    { q: 'According to Article 4, Nepal is NOT described as:', o: ['Secular', 'Socialism-oriented', 'Federal democratic republican', 'Unitary'], a: 3,
      e: 'Article 4: Nepal is an independent, indivisible, sovereign, secular, inclusive, democratic, socialism-oriented, federal democratic republican State. It is not unitary.', og: 'A', on: 'Constitution of Nepal, Art. 4', src: [S.con] },
    { q: 'According to Article 7, the official language of Nepal is:', o: ['Nepali in Devanagari script', 'All mother tongues', 'Nepali and English', 'Nepali and Maithili'], a: 0,
      e: 'Article 7(1): Nepali in Devanagari script is the official language. Provinces may also adopt additional official languages (Art. 7(2)).', w: 'All mother tongues are "languages of the nation" under Article 6, not official languages.', og: 'A', on: 'Constitution of Nepal, Art. 6–7', src: [S.con] },
    { q: 'According to Article 9, what is the national bird of Nepal?', o: ['Danphe (Lophophorus)', 'Peacock', 'Kalij pheasant', 'Spiny babbler'], a: 0,
      e: 'Article 9: National flower – Rhododendron (Lali Gurans); national colour – crimson; national animal – cow; national bird – Lophophorus (Danphe).', og: 'A', on: 'Constitution of Nepal, Art. 9', src: [S.con] },
    { q: 'Which is the national colour of Nepal according to the Constitution?', o: ['Blue', 'Crimson', 'White', 'Green'], a: 1,
      e: 'Article 9(3): crimson is the national colour.', og: 'A', on: 'Constitution of Nepal, Art. 9', src: [S.con] }
  ]);
  add('ga8', 'Part 2: Citizenship', [
    { q: 'Citizenship provisions are contained in which part of the Constitution?', o: ['Part 1', 'Part 2', 'Part 3', 'Part 4'], a: 1,
      e: 'Part 2 (Articles 10–15) deals with citizenship.', og: 'A', on: 'Constitution of Nepal, Part 2', src: [S.con] },
    { q: 'Under Article 11, a person is eligible for citizenship by descent if, at the time of his/her birth:', o: ['Only the father was a citizen of Nepal', 'The father or the mother was a citizen of Nepal', 'Both parents were citizens of Nepal', 'The person was born in Nepal'], a: 1,
      e: 'Article 11(2)(b): a person whose father or mother was a citizen of Nepal at the time of his/her birth is a citizen by descent.', og: 'A', on: 'Constitution of Nepal, Art. 11', src: [S.con] },
    { q: 'Non-Resident Nepali citizenship (Article 14) may be granted to a person of Nepali origin who has acquired citizenship of:', o: ['Any SAARC country', 'A country other than SAARC member states', 'India only', 'Any country in the world'], a: 1,
      e: 'Article 14: NRN citizenship (with economic, social and cultural rights) may be granted to persons who acquired citizenship of a foreign country other than SAARC member states.', og: 'A', on: 'Constitution of Nepal, Art. 14', src: [S.con] }
  ]);
  add('ga8', 'Part 3: Fundamental Rights & Duties', [
    { q: 'How many fundamental rights are listed in Part 3 (Articles 16–46) of the Constitution?', o: ['26', '30', '31', '33'], a: 2,
      e: 'Articles 16 to 46 contain 31 fundamental rights. Article 47 is about implementation and Article 48 lists duties.', og: 'A', on: 'Constitution of Nepal, Part 3', src: [S.con] },
    { q: 'Which Article guarantees the right to live with dignity and prohibits laws providing for capital punishment?', o: ['Article 16', 'Article 17', 'Article 18', 'Article 22'], a: 0,
      e: 'Article 16(2): no law shall be made providing for the death penalty.', w: 'Art. 17 = freedom, Art. 18 = equality, Art. 22 = against torture.', og: 'A', on: 'Constitution of Nepal, Art. 16', src: [S.con] },
    { q: 'Under Article 20, an arrested person must be produced before the case-hearing authority within:', o: ['12 hours', '24 hours, excluding journey time', '48 hours', '72 hours'], a: 1,
      e: 'Article 20(3): within 24 hours of arrest, excluding the time needed for the journey.', og: 'A', on: 'Constitution of Nepal, Art. 20', src: [S.con] },
    { q: 'The right to information is guaranteed by:', o: ['Article 19', 'Article 27', 'Article 28', 'Article 30'], a: 1,
      e: 'Article 27: right to information. Article 19 = communication, Article 28 = privacy, Article 30 = clean environment.', og: 'A', on: 'Constitution of Nepal, Art. 27', src: [S.con] },
    { q: 'Which fundamental right includes "food sovereignty"?', o: ['Right to health', 'Right to food', 'Right to employment', 'Right to social security'], a: 1,
      e: 'Article 36 (right to food) includes protection from starvation and the right to food sovereignty.', og: 'A', on: 'Constitution of Nepal, Art. 36', src: [S.con] },
    { q: 'The right to constitutional remedies is provided by Article:', o: ['44', '45', '46', '47'], a: 2,
      e: 'Article 46: remedies for fundamental rights through Articles 133 (Supreme Court) and 144 (High Court).', og: 'A', on: 'Constitution of Nepal, Art. 46', src: [S.con] },
    { q: 'Under Article 47, laws needed to implement fundamental rights had to be made within:', o: ['1 year', '2 years', '3 years', '5 years'], a: 2,
      e: 'Article 47: the State shall make legal provisions for implementation of the fundamental rights within three years of the commencement of the Constitution.', og: 'A', on: 'Constitution of Nepal, Art. 47', src: [S.con] },
    { q: 'Duties of citizens are listed in:', o: ['Article 46', 'Article 47', 'Article 48', 'Article 51'], a: 2,
      e: 'Article 48 lists duties: safeguard nationality, sovereignty and integrity; abide by the Constitution and law; render compulsory service when the State requires; protect public property.', og: 'A', on: 'Constitution of Nepal, Art. 48', src: [S.con] },
    { q: 'Right to clean environment is guaranteed under:', o: ['Article 30', 'Article 35', 'Article 37', 'Article 43'], a: 0,
      e: 'Article 30: every citizen has the right to live in a clean and healthy environment; victims of pollution have the right to compensation.', og: 'A', on: 'Constitution of Nepal, Art. 30', src: [S.con] }
  ]);
  add('ga8', 'Part 4: Directive Principles, Policies & Obligations', [
    { q: 'Part 4 of the Constitution covers which Articles?', o: ['16–48', '49–55', '56–60', '61–73'], a: 1,
      e: 'Part 4 (Directive Principles, Policies and Obligations of the State) covers Articles 49 to 55.', og: 'A', on: 'Constitution of Nepal, Part 4', src: [S.con] },
    { q: 'Under Article 53, the annual report on implementation of directive principles and policies is submitted to:', o: ['The Prime Minister', 'The President', 'The Supreme Court', 'The National Planning Commission'], a: 1,
      e: 'Article 53: the Government of Nepal submits an annual report to the President, who has it laid before the Federal Parliament.', og: 'A', on: 'Constitution of Nepal, Art. 53', src: [S.con] },
    { q: 'According to Article 55, can a court be asked to enforce the directive principles and policies of the State?', o: ['Yes, in the Supreme Court', 'Yes, in the High Court', 'No, they are not justiciable', 'Only through the National Human Rights Commission'], a: 2,
      e: 'Article 55: no question shall be raised in any court as to whether the directive principles, policies and obligations are implemented.', og: 'A', on: 'Constitution of Nepal, Art. 55', src: [S.con] }
  ]);
  add('ga8', 'Part 5: Structure of State & Distribution of Power', [
    { q: 'According to Article 56, the main structure of the Federal Democratic Republic of Nepal has how many levels?', o: ['Two', 'Three', 'Four', 'Five'], a: 1,
      e: 'Article 56(1): Federation, State (Province) and Local level.', og: 'A', on: 'Constitution of Nepal, Art. 56', src: [S.con] },
    { q: 'Under Article 58, residual powers (powers not listed in any schedule) belong to:', o: ['Local level', 'Province', 'Federation', 'Shared equally'], a: 2,
      e: 'Article 58: residual powers are vested in the Federation.', og: 'A', on: 'Constitution of Nepal, Art. 58', src: [S.con] },
    { q: 'Part 5 of the Constitution covers Articles:', o: ['49–55', '56–60', '61–73', '74–100'], a: 1,
      e: 'Part 5 (Structure of State and Distribution of State Power) covers Articles 56 to 60, including financial powers (Art. 59) and distribution of revenue sources (Art. 60).', og: 'A', on: 'Constitution of Nepal, Part 5', src: [S.con] }
  ]);
  add('ga8', 'Schedules', [
    { q: 'How many schedules does the Constitution of Nepal have?', o: ['7', '8', '9', '10'], a: 2,
      e: 'There are 9 schedules (flag, anthem, coat of arms, provinces, and the lists of powers in Schedules 5–9).', og: 'A', on: 'Constitution of Nepal', src: [S.con] },
    { q: 'Schedule 5 of the Constitution lists:', o: ['Provincial powers', 'Federal powers', 'Local level powers', 'Concurrent powers of all three levels'], a: 1,
      e: 'Schedule 5 = Federal powers (35 items); 6 = Provincial (21); 7 = Federal–Provincial concurrent (25); 8 = Local (22); 9 = concurrent powers of all three levels (15).', og: 'A', on: 'Constitution of Nepal, Schedules 5–9', src: [S.con] },
    { q: 'The powers of the local level are listed in which schedule?', o: ['Schedule 6', 'Schedule 7', 'Schedule 8', 'Schedule 9'], a: 2,
      e: 'Schedule 8 lists 22 powers of the local level.', og: 'A', on: 'Constitution of Nepal, Schedule 8', src: [S.con] },
    { q: 'Schedule 4 of the Constitution relates to:', o: ['National anthem', 'Coat of arms', 'Provinces and the districts in each', 'Concurrent powers'], a: 2,
      e: 'Schedule 1 = national flag, 2 = national anthem, 3 = coat of arms, 4 = provinces and districts.', og: 'A', on: 'Constitution of Nepal, Schedule 4', src: [S.con] },
    { q: 'How many items are listed in Schedule 9 (concurrent powers of Federation, Province and Local level)?', o: ['15', '21', '22', '25'], a: 0,
      e: 'Schedule 9 has 15 items. Schedule 6 has 21, Schedule 8 has 22, Schedule 7 has 25.', og: 'A', on: 'Constitution of Nepal, Schedule 9', src: [S.con] }
  ]);

  /* ---------- 1.9 Governance ---------- */
  add('ga9', 'Federal government', [
    { q: 'How many members does the House of Representatives have?', o: ['205', '240', '275', '601'], a: 2,
      e: '275 members: 165 elected by first-past-the-post and 110 by proportional representation (Article 84).', og: 'A', on: 'Constitution of Nepal, Art. 84', src: [S.con, S.ec] },
    { q: 'The National Assembly has how many members?', o: ['59', '56', '60', '65'], a: 0,
      e: '59 members: 56 elected (8 from each of 7 provinces) and 3 nominated by the President (Article 86).', og: 'A', on: 'Constitution of Nepal, Art. 86', src: [S.con] },
    { q: 'What is the term of a member of the National Assembly?', o: ['4 years', '5 years', '6 years', 'Permanent'], a: 2,
      e: 'Members serve 6 years; one-third retire every two years. The National Assembly is a permanent house.', og: 'A', on: 'Constitution of Nepal, Art. 86', src: [S.con] },
    { q: 'The maximum size of the Council of Ministers, including the Prime Minister, is:', o: ['21', '25', '30', 'No limit'], a: 1,
      e: 'Article 76(9): the Council of Ministers shall have no more than 25 ministers including the PM.', og: 'A', on: 'Constitution of Nepal, Art. 76', src: [S.con] },
    { q: 'The President of Nepal is elected by:', o: ['Direct popular vote', 'House of Representatives only', 'An electoral college of the Federal Parliament and Provincial Assemblies', 'The Council of Ministers'], a: 2,
      e: 'Article 62: the electoral college consists of members of the Federal Parliament and the Provincial Assemblies (with weighted votes). The term is 5 years.', og: 'A', on: 'Constitution of Nepal, Art. 62–63', src: [S.con] },
    { q: 'The Supreme Court consists of the Chief Justice and a maximum of how many other justices?', o: ['14', '20', '25', '11'], a: 1,
      e: 'Article 129: the Chief Justice and up to 20 other justices.', og: 'A', on: 'Constitution of Nepal, Art. 129', src: [S.con, ['Supreme Court of Nepal', 'https://supremecourt.gov.np/']] }
  ]);
  add('ga9', 'Provincial government', [
    { q: 'The head of a Province (Pradesh Pramukh) is appointed by:', o: ['The Chief Minister', 'The Provincial Assembly', 'The President', 'The Prime Minister'], a: 2,
      e: 'Article 163: the President appoints the Province Head for a term of five years.', og: 'A', on: 'Constitution of Nepal, Art. 163', src: [S.con] },
    { q: 'In Provincial Assembly elections, what share of members is elected by first-past-the-post?', o: ['50%', '60%', '40%', '75%'], a: 1,
      e: 'Article 176: 60% by FPTP and 40% by proportional representation. Nationally there are 550 provincial assembly members.', og: 'A', on: 'Constitution of Nepal, Art. 176', src: [S.con] },
    { q: 'Gandaki Province has its capital at:', o: ['Pokhara', 'Butwal', 'Birendranagar', 'Hetauda'], a: 0,
      e: 'Pokhara is the capital of Gandaki Province. Birendranagar = Karnali; Hetauda = Bagmati.', og: 'R', src: [S.mofaga] }
  ]);
  add('ga9', 'Local government', [
    { q: 'How many local levels are there in Nepal?', o: ['744', '753', '760', '77'], a: 1,
      e: '753 local levels: 6 metropolitan cities, 11 sub-metropolitan cities, 276 municipalities and 460 rural municipalities.', w: '77 is the number of districts.', og: 'A', on: 'MoFAGA', src: [S.mofaga] },
    { q: 'How many wards are there in Nepal\'s local levels?', o: ['6,743', '7,753', '5,987', '6,553'], a: 0,
      e: 'There are 6,743 wards in the 753 local levels.', og: 'A', on: 'MoFAGA', src: [S.mofaga] },
    { q: 'How many members, including the Ward Chairperson, make up a Ward Committee?', o: ['3', '5', '7', '9'], a: 1,
      e: 'A Ward Committee has a Ward Chairperson and four Ward Members (including women and Dalit women representation) – 5 in total.', og: 'A', on: 'Constitution of Nepal / Local Government Operation Act 2074', src: [S.con, S.lgoa] },
    { q: 'Which body coordinates between local levels within a district?', o: ['District Administration Office', 'District Coordination Committee', 'Chief District Officer', 'Provincial Assembly'], a: 1,
      e: 'The District Assembly forms a District Coordination Committee (Article 220) to coordinate local levels in the district.', og: 'A', on: 'Constitution of Nepal, Art. 220', src: [S.con] }
  ]);
  add('ga9', 'Constitutional bodies', [
    { q: 'The Public Service Commission (Lok Sewa Aayog) of Nepal was established on:', o: ['Asar 1, 2008 BS', 'Falgun 7, 2007 BS', 'Baishakh 14, 2013 BS', 'Asoj 3, 2072 BS'], a: 0,
      e: 'The PSC was established on Asar 1, 2008 BS (15 June 1951); Asar 1 is observed as PSC Day.', og: 'A', on: 'Public Service Commission', src: [S.psc] },
    { q: 'The Public Service Commission is provided for in which Part of the Constitution?', o: ['Part 21', 'Part 22', 'Part 23', 'Part 24'], a: 2,
      e: 'Part 23 (Articles 242–244). Part 21 = CIAA, Part 22 = Auditor General, Part 24 = Election Commission.', og: 'A', on: 'Constitution of Nepal', src: [S.con] },
    { q: 'What is the term of office of the Chairperson and members of the Public Service Commission?', o: ['4 years', '5 years', '6 years', 'Until 65 years of age only'], a: 2,
      e: 'The term is six years (subject to the age limit of 65).', og: 'A', on: 'Constitution of Nepal, Art. 242', src: [S.con] }
  ]);

  /* ---------- 1.10 Civil Service ---------- */
  add('ga10', 'Constitution of civil service & services', [
    { q: 'The Civil Service Act currently applied in Nepal\'s federal civil service was enacted in:', o: ['2049 BS', '2050 BS', '2064 BS', '2074 BS'], a: 0,
      e: 'The Civil Service Act, 2049 (1993); the Civil Service Regulations followed in 2050.', og: 'A', on: 'Civil Service Act, 2049', src: [S.csa] },
    { q: 'How many services are constituted under the Civil Service Act, 2049?', o: ['8', '10', '12', '15'], a: 1,
      e: 'Ten: Economic Planning & Statistics, Engineering, Agriculture, Judicial, Foreign Affairs, Administration, Audit, Forest, Miscellaneous and Education services.', og: 'A', on: 'Civil Service Act, 2049, Sec. 3', src: [S.csa] },
    { q: 'The Computer Engineer post (Gazetted Third Class) falls under which service?', o: ['Nepal Engineering Service', 'Nepal Miscellaneous Service', 'Nepal Administration Service', 'Nepal Education Service'], a: 1,
      e: 'The PSC syllabus and vacancy notice list it under the Nepal Miscellaneous Service.', og: 'A', on: 'PSC syllabus', src: [S.syl] }
  ]);
  add('ga10', 'Organisational structure & posts', [
    { q: 'Which of the following is NOT a gazetted class of the civil service?', o: ['Special Class', 'First Class', 'Third Class', 'Fifth Class'], a: 3,
      e: 'Gazetted classes are Special, First, Second and Third. Classes below Third are non-gazetted.', og: 'A', on: 'Civil Service Act, 2049', src: [S.csa] },
    { q: 'In the Nepal Administration Service, Section Officer belongs to which class?', o: ['Gazetted First Class', 'Gazetted Second Class', 'Gazetted Third Class', 'Non-gazetted First Class'], a: 2,
      e: 'Section Officer = Gazetted Third Class; Under Secretary = Second; Joint Secretary = First; Secretary = Special Class.', og: 'A', on: 'Civil Service Act, 2049', src: [S.csa] },
    { q: 'What is the compulsory retirement age of civil servants under the Civil Service Act?', o: ['55 years', '58 years', '60 years', '65 years'], a: 1,
      e: 'Civil servants retire compulsorily at 58 years of age.', og: 'A', on: 'Civil Service Act, 2049 (as amended)', src: [S.csa] }
  ]);
  add('ga10', 'Fulfilment of vacancies', [
    { q: 'Under the Civil Service Act, what percentage of posts filled through open competition is reserved for inclusive groups?', o: ['33%', '40%', '45%', '50%'], a: 2,
      e: '45% of posts filled by open competition are set aside for inclusive groups and competed for separately among them.', og: 'A', on: 'Civil Service Act, 2049, Sec. 7', src: [S.csa] },
    { q: 'Of the 45% reserved posts, what share goes to women?', o: ['27%', '33%', '22%', '50%'], a: 1,
      e: 'Of the reserved 45%: women 33%, Adivasi/Janajati 27%, Madhesi 22%, Dalit 9%, persons with disabilities 5%, backward region 4%.', og: 'A', on: 'Civil Service Act, 2049, Sec. 7', src: [S.csa] },
    { q: 'Of the 45% reserved posts, what share goes to Dalits?', o: ['4%', '5%', '9%', '22%'], a: 2,
      e: 'Dalit 9% (women 33, Janajati 27, Madhesi 22, Dalit 9, disabled 5, backward region 4 = 100).', og: 'A', on: 'Civil Service Act, 2049, Sec. 7', src: [S.csa] },
    { q: 'Which body conducts examinations and recommends candidates for permanent posts in the federal civil service?', o: ['MoFAGA', 'Public Service Commission', 'Department of Civil Personnel Records', 'Office of the Prime Minister'], a: 1,
      e: 'Under Article 243 of the Constitution, the PSC conducts examinations to select suitable candidates for civil service posts.', og: 'A', on: 'Constitution of Nepal, Art. 243', src: [S.con, S.psc] }
  ]);
  add('ga10', 'Code of conduct', [
    { q: 'Which of the following is prohibited for a civil servant by the code of conduct?', o: ['Maintaining confidentiality of official information', 'Taking part in politics', 'Attending office on time', 'Submitting a property declaration'], a: 1,
      e: 'Civil servants must not take part in politics. The other options are duties a civil servant must follow.', og: 'A', on: 'Civil Service Act, 2049 (code of conduct)', src: [S.csa] },
    { q: 'The main purpose of a code of conduct for civil servants is to:', o: ['Increase salaries', 'Ensure discipline, integrity and impartiality', 'Reduce the number of employees', 'Allow political participation'], a: 1,
      e: 'A code of conduct sets standards of behaviour so civil servants act with discipline, integrity, neutrality and accountability.', og: 'R', src: [S.csa] }
  ]);

  /* ---------- 1.11 Functional scope of public services ---------- */
  add('ga11', 'Concept & scope', [
    { q: 'Which is the best example of a public utility service?', o: ['Drinking water supply', 'Private tuition', 'Luxury hotel service', 'Stock trading'], a: 0,
      e: 'Public utilities (water, electricity, telecom, transport) are essential services provided for the public, usually regulated by the state.', og: 'R', src: [] },
    { q: 'The main objective of public service is to:', o: ['Maximize profit', 'Serve the public interest', 'Favour political supporters', 'Compete with private firms'], a: 1,
      e: 'Public services are delivered in the public interest, guided by equity, accountability and accessibility, not profit.', og: 'R', src: [] },
    { q: '"Serve citizens, not customers" is a key principle of:', o: ['Traditional public administration', 'New Public Management', 'New Public Service', 'Scientific management'], a: 2,
      e: 'Denhardt & Denhardt\'s New Public Service (2000) emphasises serving citizens and democratic values, unlike NPM\'s customer and market focus.', og: 'R', src: [] }
  ]);
  add('ga11', 'Service delivery & governance tools', [
    { q: '"Hello Sarkar", a public grievance handling mechanism, operates under:', o: ['Ministry of Home Affairs', 'Office of the Prime Minister and Council of Ministers', 'Public Service Commission', 'Supreme Court'], a: 1,
      e: 'Hello Sarkar is run by the Office of the Prime Minister and Council of Ministers (OPMCM).', og: 'R', src: [['Office of the Prime Minister and Council of Ministers', 'https://www.opmcm.gov.np/']] },
    { q: 'Nepal\'s Right to Information Act was enacted in:', o: ['2063 BS', '2064 BS', '2072 BS', '2049 BS'], a: 1,
      e: 'The Right to Information Act, 2064; the National Information Commission oversees its implementation.', og: 'A', on: 'Right to Information Act, 2064', src: [['Right to Information Act, 2064 – Nepal Law Commission', 'https://lawcommission.gov.np/'], ['National Information Commission', 'https://www.nic.gov.np/']] },
    { q: 'Which law provides for good governance tools such as the Public Service Charter, public hearing and grievance handling in Nepal?', o: ['Civil Service Act, 2049', 'Good Governance (Management and Operation) Act, 2064', 'Local Government Operation Act, 2074', 'Public Procurement Act, 2063'], a: 1,
      e: 'The Good Governance (Management and Operation) Act, 2064 includes provisions on citizen charters, public hearings and grievance management.', og: 'A', on: 'Good Governance Act, 2064', src: [S.gga] }
  ]);

  /* ---------- 1.12 Public Service Charter ---------- */
  add('ga12', 'Public Service Charter', [
    { q: 'The concept of the Citizen\'s Charter was first introduced in 1991 in:', o: ['India', 'United Kingdom', 'USA', 'Malaysia'], a: 1,
      e: 'The Citizen\'s Charter was launched in the UK in 1991 under Prime Minister John Major.', og: 'R', src: [] },
    { q: 'In Nepal, the Public Service Charter (Nagarik Badapatra) is mandated by:', o: ['Right to Information Act, 2064', 'Good Governance (Management and Operation) Act, 2064', 'Civil Service Act, 2049', 'Constitution, Article 48'], a: 1,
      e: 'The Good Governance Act requires public offices to display a charter of the services they provide.', og: 'A', on: 'Good Governance Act, 2064', src: [S.gga] },
    { q: 'Which of the following is usually NOT included in a Public Service Charter?', o: ['Type of service', 'Fee and time required', 'Responsible officer and grievance process', 'Personal phone numbers of service seekers'], a: 3,
      e: 'A charter lists services, required documents, fees, time taken, responsible officer and grievance procedure. It does not list service seekers\' personal details.', og: 'R', src: [S.gga] },
    { q: 'The main purpose of a Public Service Charter is to:', o: ['Increase government revenue', 'Make service delivery transparent and accountable', 'Hide office procedures', 'Replace laws'], a: 1,
      e: 'It informs citizens about standards of service, making delivery transparent, predictable and accountable.', og: 'R', src: [] }
  ]);

  /* ---------- 1.13 Public policy ---------- */
  add('ga13', 'Concept & definitions', [
    { q: '"Public policy is whatever governments choose to do or not to do." This definition was given by:', o: ['Harold Lasswell', 'Thomas R. Dye', 'David Easton', 'Charles Lindblom'], a: 1,
      e: 'This is Thomas R. Dye\'s widely cited definition.', w: 'Easton defined policy as "authoritative allocation of values"; Lasswell founded the policy sciences.', og: 'R', src: [] },
    { q: 'Who is regarded as the founder of the "policy sciences"?', o: ['Harold Lasswell', 'Woodrow Wilson', 'Max Weber', 'Peter Drucker'], a: 0,
      e: 'Harold Lasswell (The Policy Orientation, 1951) is regarded as the father of policy sciences.', og: 'R', src: [] },
    { q: 'According to Theodore Lowi\'s classification, a progressive income tax is an example of which type of policy?', o: ['Distributive', 'Redistributive', 'Regulatory', 'Constituent'], a: 1,
      e: 'Redistributive policies shift resources between groups (e.g., progressive taxation, welfare).', og: 'R', src: [] }
  ]);
  add('ga13', 'Policy process & models', [
    { q: 'Which is generally the first stage of the policy cycle?', o: ['Policy evaluation', 'Agenda setting / problem identification', 'Policy implementation', 'Policy termination'], a: 1,
      e: 'Typical cycle: agenda setting → formulation → adoption → implementation → evaluation.', og: 'R', src: [] },
    { q: 'The incremental model of policy-making ("muddling through") was proposed by:', o: ['Herbert Simon', 'Charles Lindblom', 'Yehezkel Dror', 'Thomas Dye'], a: 1,
      e: 'Charles Lindblom, "The Science of Muddling Through" (1959).', og: 'R', src: [] },
    { q: 'Assessing whether a policy achieved its intended objectives is called:', o: ['Policy formulation', 'Policy adoption', 'Policy evaluation', 'Agenda setting'], a: 2,
      e: 'Policy evaluation measures outcomes and impact against objectives.', og: 'R', src: [] }
  ]);

  /* ---------- 1.14 Management ---------- */
  add('ga14', 'Management thinkers', [
    { q: 'Who is known as the father of modern management theory and gave the 14 principles of management?', o: ['F.W. Taylor', 'Henri Fayol', 'Max Weber', 'Elton Mayo'], a: 1,
      e: 'Henri Fayol (Administration Industrielle et Générale, 1916) gave the 14 principles of management.', w: 'Taylor = father of scientific management; Weber = bureaucracy; Mayo = Hawthorne studies.', og: 'A', on: 'Britannica', src: [S.fayol] },
    { q: 'Who is known as the father of scientific management?', o: ['F.W. Taylor', 'Henri Fayol', 'Luther Gulick', 'Peter Drucker'], a: 0,
      e: 'Frederick W. Taylor, The Principles of Scientific Management (1911).', og: 'A', on: 'Britannica', src: [S.taylor] },
    { q: 'The acronym POSDCORB was coined by:', o: ['Henri Fayol', 'Luther Gulick', 'Herbert Simon', 'Chester Barnard'], a: 1,
      e: 'Luther Gulick (with Urwick, 1937): Planning, Organizing, Staffing, Directing, Co-ordinating, Reporting, Budgeting.', og: 'R', src: [] },
    { q: 'Management by Objectives (MBO) was popularised by:', o: ['Peter Drucker', 'Abraham Maslow', 'Douglas McGregor', 'Rensis Likert'], a: 0,
      e: 'Peter Drucker introduced MBO in The Practice of Management (1954).', og: 'A', on: 'Britannica', src: [S.drucker] },
    { q: 'Henry Mintzberg grouped managerial roles into three categories. Which is NOT one of them?', o: ['Interpersonal', 'Informational', 'Decisional', 'Financial'], a: 3,
      e: 'Mintzberg\'s 10 roles fall into interpersonal, informational and decisional categories.', og: 'R', src: [] }
  ]);
  add('ga14', 'Planning & organizing', [
    { q: 'Which function of management is considered the primary (first) function?', o: ['Organizing', 'Planning', 'Controlling', 'Directing'], a: 1,
      e: 'Planning comes first; it sets objectives and the course of action for all other functions.', og: 'R', src: [] },
    { q: 'The principle that an employee should receive orders from only one superior is called:', o: ['Unity of direction', 'Unity of command', 'Scalar chain', 'Span of control'], a: 1,
      e: 'Unity of command (Fayol): one subordinate, one boss.', w: 'Unity of direction = one plan for one group of activities with the same objective.', og: 'A', on: 'Britannica – Henri Fayol', src: [S.fayol] },
    { q: 'The number of subordinates a manager can effectively supervise is called:', o: ['Span of control', 'Scalar chain', 'Delegation', 'Centralization'], a: 0,
      e: 'Span of control: a narrow span gives tall structures, a wide span gives flat structures.', og: 'R', src: [] },
    { q: 'A SWOT analysis examines:', o: ['Salary, Work, Output, Time', 'Strengths, Weaknesses, Opportunities, Threats', 'Systems, Workflows, Operations, Tasks', 'Staff, Wages, Objectives, Targets'], a: 1,
      e: 'SWOT examines internal strengths and weaknesses and external opportunities and threats; it is used in strategic planning.', og: 'R', src: [] }
  ]);
  add('ga14', 'Directing, motivation & leadership', [
    { q: 'In Maslow\'s hierarchy of needs, which need is at the lowest level?', o: ['Safety', 'Esteem', 'Physiological', 'Self-actualisation'], a: 2,
      e: 'Order from bottom: physiological → safety → social (belonging) → esteem → self-actualisation.', og: 'A', on: 'Britannica – Abraham Maslow', src: [S.maslow] },
    { q: 'In Herzberg\'s two-factor theory, salary is classified as a:', o: ['Motivator', 'Hygiene factor', 'Self-actualisation need', 'Achievement factor'], a: 1,
      e: 'Hygiene factors (salary, working conditions, supervision, policy) prevent dissatisfaction; motivators (achievement, recognition, the work itself, responsibility, growth) create satisfaction.', og: 'R', src: [] },
    { q: 'Theory X and Theory Y were given by:', o: ['Abraham Maslow', 'Douglas McGregor', 'Frederick Herzberg', 'William Ouchi'], a: 1,
      e: 'Douglas McGregor, The Human Side of Enterprise (1960). Ouchi gave Theory Z.', og: 'R', src: [] },
    { q: 'In the Blake–Mouton Managerial Grid, the (9,9) style is called:', o: ['Impoverished management', 'Country club management', 'Team management', 'Authority-compliance'], a: 2,
      e: '(9,9) = team management, high concern for both people and production. (1,1) = impoverished; (1,9) = country club; (9,1) = authority-compliance.', og: 'R', src: [] },
    { q: 'Victor Vroom\'s expectancy theory states that motivation depends on:', o: ['Expectancy × Instrumentality × Valence', 'Hygiene and motivators', 'Needs hierarchy', 'Equity of inputs and outputs'], a: 0,
      e: 'Vroom (1964): Motivation = Expectancy × Instrumentality × Valence.', w: 'Equity theory is Adams\'.', og: 'R', src: [] },
    { q: 'A leader who makes decisions alone and expects subordinates to obey is following which leadership style?', o: ['Democratic', 'Laissez-faire', 'Autocratic', 'Participative'], a: 2,
      e: 'The autocratic (authoritarian) style centralises decision-making in the leader.', og: 'R', src: [] }
  ]);
  add('ga14', 'Controlling, coordinating & decision-making', [
    { q: 'What is the correct order of the steps of the control process?', o: ['Measure → set standards → correct → compare', 'Set standards → measure performance → compare → take corrective action', 'Compare → measure → set standards → correct', 'Correct → compare → measure → set standards'], a: 1,
      e: 'Control: establish standards, measure actual performance, compare with standards, take corrective action.', og: 'R', src: [] },
    { q: 'The concept of "bounded rationality" and "satisficing" in decision-making was given by:', o: ['Herbert A. Simon', 'Henri Fayol', 'Max Weber', 'Peter Drucker'], a: 0,
      e: 'Herbert Simon (Administrative Behavior, 1947): decision-makers have limited information and capacity, so they choose a satisfactory option rather than the optimal one.', og: 'A', on: 'Britannica – Herbert A. Simon', src: [S.simon] },
    { q: 'Coordination through direct contact, early start, reciprocal relations and continuity is associated with:', o: ['Mary Parker Follett', 'Elton Mayo', 'Chester Barnard', 'Max Weber'], a: 0,
      e: 'Mary Parker Follett gave these four principles of coordination.', og: 'R', src: [] },
    { q: 'Routine, repetitive decisions handled by standard procedures are called:', o: ['Programmed decisions', 'Non-programmed decisions', 'Strategic decisions', 'Crisis decisions'], a: 0,
      e: 'Programmed decisions follow established rules. Non-programmed decisions deal with new or unstructured problems.', og: 'R', src: [] }
  ]);

  /* ---------- 1.15 Planning, budgeting, accounting ---------- */
  add('ga15', 'Budgeting', [
    { q: 'According to Article 119 of the Constitution, the federal budget must be presented to the Federal Parliament on:', o: ['Shrawan 1', 'Jestha 15', 'Asar 1', 'Baishakh 1'], a: 1,
      e: 'Article 119(3): the Finance Minister presents the annual estimates on Jestha 15 every year.', og: 'A', on: 'Constitution of Nepal, Art. 119', src: [S.con, S.mof] },
    { q: 'Nepal\'s fiscal year begins on:', o: ['Baishakh 1', 'Shrawan 1', 'Magh 1', 'Asar 1'], a: 1,
      e: 'The fiscal year runs from Shrawan 1 to the end of Asar.', og: 'A', on: 'Ministry of Finance', src: [S.mof] },
    { q: 'Provincial governments must present their budget by:', o: ['Jestha 15', 'Asar 1', 'Asar 10', 'Shrawan 1'], a: 1,
      e: 'Under the Intergovernmental Fiscal Arrangement Act, 2074, provinces present budgets by Asar 1 and local levels by Asar 10.', og: 'A', on: 'Intergovernmental Fiscal Arrangement Act, 2074', src: [S.igfa] },
    { q: 'The Medium-Term Expenditure Framework (MTEF) in Nepal covers a period of:', o: ['1 year', '3 years', '5 years', '10 years'], a: 1,
      e: 'The MTEF is a rolling three-year expenditure framework linking the annual budget to the periodic plan.', og: 'A', on: 'National Planning Commission', src: [S.npc] },
    { q: 'Zero-based budgeting, where every expense must be justified from zero each year, was developed by:', o: ['Peter Pyhrr', 'Peter Drucker', 'Henri Fayol', 'John Maynard Keynes'], a: 0,
      e: 'Peter Pyhrr developed ZBB at Texas Instruments around 1969–70.', og: 'R', src: [] }
  ]);
  add('ga15', 'Revenue & fiscal federalism', [
    { q: 'What is the standard rate of Value Added Tax (VAT) in Nepal?', o: ['10%', '13%', '15%', '18%'], a: 1,
      e: 'VAT was introduced in 2054 BS (1997) at 13%, which is still the standard rate.', og: 'A', on: 'Inland Revenue Department', src: [S.ird] },
    { q: 'Revenue from VAT and internal excise duty is shared among Federation, Province and Local levels in the ratio:', o: ['50:25:25', '70:15:15', '60:20:20', '80:10:10'], a: 1,
      e: 'Intergovernmental Fiscal Arrangement Act, 2074: 70% federal, 15% provincial, 15% local. Natural-resource royalty is shared 50:25:25.', og: 'A', on: 'Intergovernmental Fiscal Arrangement Act, 2074', src: [S.igfa] },
    { q: 'Which constitutional body recommends the distribution of revenue among the three levels of government?', o: ['Nepal Rastra Bank', 'National Planning Commission', 'National Natural Resources and Fiscal Commission', 'Office of the Auditor General'], a: 2,
      e: 'The NNRFC (Part 26 of the Constitution) recommends revenue distribution, equalisation grants and royalty sharing.', og: 'A', on: 'Constitution of Nepal, Part 26', src: [S.con] }
  ]);
  add('ga15', 'Accounting & audit', [
    { q: 'Which constitutional body audits the accounts of all federal, provincial and local government offices?', o: ['Financial Comptroller General Office', 'Office of the Auditor General', 'Ministry of Finance', 'CIAA'], a: 1,
      e: 'The Auditor General (Part 22 of the Constitution) audits government accounts and reports annually to the President.', w: 'FCGO maintains government accounts and treasury, but does not do the constitutional audit.', og: 'A', on: 'Constitution of Nepal, Part 22', src: [S.con] },
    { q: 'Government accounting, treasury management and consolidated financial statements in Nepal are handled by:', o: ['Nepal Rastra Bank', 'Financial Comptroller General Office (FCGO)', 'Office of the Auditor General', 'Inland Revenue Department'], a: 1,
      e: 'The FCGO, under the Ministry of Finance, manages the treasury (including the Treasury Single Account) and government accounts.', og: 'R', src: [['Financial Comptroller General Office', 'https://www.fcgo.gov.np/']] },
    { q: 'Nepal Rastra Bank, the central bank of Nepal, was established in:', o: ['1994 BS', '2013 BS', '2023 BS', '2058 BS'], a: 1,
      e: 'NRB was established on Baishakh 14, 2013 BS (1956). Nepal Bank Limited, the first commercial bank, was established in 1994 BS.', og: 'A', on: 'Nepal Rastra Bank', src: [S.nrb] }
  ]);

  /* ---------- 1.16 Current affairs ---------- */
  add('ga16', 'National', [
    { q: 'Who became Nepal\'s first woman Prime Minister, sworn in on 12 September 2025 to lead an interim government?', o: ['Bidya Devi Bhandari', 'Sushila Karki', 'Onsari Gharti Magar', 'Sahana Pradhan'], a: 1,
      e: 'Former Chief Justice Sushila Karki became the first woman PM after the September 2025 protests led to K.P. Sharma Oli\'s resignation.', og: 'A', on: 'News On AIR, 13 Sep 2025', src: [S.karki] },
    { q: 'Who was sworn in as Prime Minister of Nepal in March 2026 after the House of Representatives election?', o: ['K.P. Sharma Oli', 'Sher Bahadur Deuba', 'Balendra (Balen) Shah', 'Rabi Lamichhane'], a: 2,
      e: 'Balendra Shah of the Rastriya Swatantra Party was sworn in on 27 March 2026 after the party won a majority in the 5 March 2026 election.', og: 'A', on: 'Dawn, March 2026', src: [S.balen] },
    { q: 'In October 2026 the UN General Assembly extended Nepal\'s preparatory period for graduation from the Least Developed Country (LDC) category until:', o: ['24 November 2026', '24 November 2027', '24 November 2029', '31 December 2030'], a: 2,
      e: 'Graduation was originally scheduled for 24 November 2026. The UNGA extended Nepal\'s (and Bangladesh\'s) preparatory period to 24 November 2029.', og: 'A', on: 'Kathmandu Post, 30 Oct 2026', src: [S.ldc, S.ldcUn] },
    { q: 'Who was the first woman Chief Justice of Nepal?', o: ['Sushila Karki', 'Kalyan Shrestha', 'Sapana Pradhan Malla', 'Bidya Devi Bhandari'], a: 0,
      e: 'Sushila Karki became the first woman Chief Justice in 2016 (2073 BS).', og: 'R', src: [['Supreme Court of Nepal', 'https://supremecourt.gov.np/']] },
    { q: 'Who was the first woman President of Nepal?', o: ['Sushila Karki', 'Bidya Devi Bhandari', 'Onsari Gharti Magar', 'Shailaja Acharya'], a: 1,
      e: 'Bidya Devi Bhandari was elected in 2015 and served two terms. Onsari Gharti Magar was the first woman Speaker.', og: 'R', src: [] }
  ]);
  add('ga16', 'International', [
    { q: 'The 2026 FIFA World Cup was co-hosted by:', o: ['Qatar', 'USA, Canada and Mexico', 'Brazil and Argentina', 'Saudi Arabia'], a: 1,
      e: 'The 2026 World Cup, the first with 48 teams, was hosted by the USA, Canada and Mexico.', og: 'A', on: 'FIFA', src: [S.fifa] },
    { q: 'COP29 (UN Climate Change Conference, 2024) was held in:', o: ['Dubai', 'Baku', 'Belém', 'Sharm el-Sheikh'], a: 1,
      e: 'COP29 was in Baku, Azerbaijan (2024). COP27 = Sharm el-Sheikh, COP28 = Dubai, COP30 = Belém.', og: 'A', on: 'UNFCCC', src: [S.cop] }
  ]);

  /* =====================================================================
     SECTION 2 – GENERAL REASONING (original practice questions)
     ===================================================================== */

  /* ---------- 2.1 Logical reasoning ---------- */
  add('lr', 'Verbal ability (incl. jumbled words & common sense)', [
    { q: 'Choose the word closest in meaning to BENEVOLENT.', o: ['Cruel', 'Kind', 'Lazy', 'Proud'], a: 1, e: 'Benevolent = well-meaning and kindly.', og: 'R' },
    { q: 'Choose the word opposite in meaning to SCARCE.', o: ['Rare', 'Abundant', 'Little', 'Short'], a: 1, e: 'Scarce = insufficient; its opposite is abundant.', og: 'R' },
    { q: 'Rearrange the letters L P A E N to form the name of a country. What is the last letter?', o: ['N', 'L', 'E', 'A'], a: 1, e: 'The letters form NEPAL, whose last letter is L.', og: 'R' },
    { q: 'Which of the following is ESSENTIAL for a newspaper?', o: ['Advertisement', 'Cartoon', 'News', 'Photograph'], a: 2, e: 'A newspaper can exist without ads, cartoons or photos, but not without news.', og: 'R' }
  ]);
  add('lr', 'Alphanumeric series', [
    { q: 'Find the next term: A, C, F, J, O, ?', o: ['T', 'U', 'V', 'S'], a: 1, e: 'Positions 1, 3, 6, 10, 15 (+2, +3, +4, +5). Next is 15 + 6 = 21 = U.', og: 'R' },
    { q: 'Find the next term: AZ, BY, CX, ?', o: ['DY', 'DW', 'EW', 'DV'], a: 1, e: 'The first letter moves forward (A, B, C, D) and the second moves backward (Z, Y, X, W).', og: 'R' },
    { q: 'Find the next term: B2, D4, F6, ?', o: ['G7', 'H8', 'H7', 'I9'], a: 1, e: 'The letters skip one (B, D, F, H) and the number equals the letter\'s position (H = 8).', og: 'R' }
  ]);
  add('lr', 'Reasoning analogies', [
    { q: 'Doctor : Hospital :: Teacher : ?', o: ['Book', 'School', 'Student', 'Class test'], a: 1, e: 'Workplace relationship: a doctor works in a hospital and a teacher in a school.', og: 'R' },
    { q: 'Pen : Write :: Knife : ?', o: ['Sharp', 'Cut', 'Steel', 'Kitchen'], a: 1, e: 'Tool–function relationship.', og: 'R' },
    { q: 'ACE : BDF :: GIK : ?', o: ['HJL', 'HIJ', 'GJL', 'IKM'], a: 0, e: 'Each letter moves +1: G→H, I→J, K→L.', og: 'R' }
  ]);
  add('lr', 'Classification', [
    { q: 'Find the odd one out.', o: ['Apple', 'Mango', 'Potato', 'Banana'], a: 2, e: 'The potato is a tuber (vegetable); the others are fruits.', og: 'R' },
    { q: 'Find the odd one out.', o: ['Koshi', 'Gandaki', 'Karnali', 'Rara'], a: 3, e: 'Rara is a lake; the others are river systems.', og: 'R' },
    { q: 'Find the odd one out.', o: ['AE', 'IO', 'UA', 'BC'], a: 3, e: 'All the others are pairs of vowels; BC is a pair of consonants.', og: 'R' }
  ]);
  add('lr', 'Coding-decoding', [
    { q: 'If NEPAL is coded as OFQBM, how is INDIA coded?', o: ['JOEJB', 'JMEJB', 'HOEJB', 'JOEHB'], a: 0, e: 'Each letter is shifted +1: I→J, N→O, D→E, I→J, A→B.', og: 'R' },
    { q: 'If CAT = 24 (sum of letter positions), what is DOG?', o: ['24', '26', '27', '25'], a: 1, e: 'D(4) + O(15) + G(7) = 26. Check: C(3) + A(1) + T(20) = 24.', og: 'R' },
    { q: 'If BOOK is written as KOOB, how is PAGE written?', o: ['EGAP', 'GAPE', 'EPAG', 'PEGA'], a: 0, e: 'The word is written in reverse order.', og: 'R' }
  ]);
  add('lr', 'Order & ranking', [
    { q: 'Ram is 7th from the top and 26th from the bottom in a class. How many students are in the class?', o: ['32', '33', '31', '34'], a: 0, e: 'Total = 7 + 26 − 1 = 32.', og: 'R' },
    { q: 'In a row, Sita is 12th from the left and 9th from the right. How many people are in the row?', o: ['21', '20', '19', '22'], a: 1, e: 'Total = 12 + 9 − 1 = 20.', og: 'R' }
  ]);
  add('lr', 'Distance & directions', [
    { q: 'Hari walks 5 km north, turns right and walks 3 km, then turns right again and walks 5 km. Where is he now from the starting point?', o: ['3 km west', '3 km east', '5 km north', '8 km east'], a: 1, e: 'North 5, then east 3, then south 5 (cancelling the north). He ends 3 km east of the start.', og: 'R' },
    { q: 'A man walks 6 km east and then 8 km north. How far is he from the starting point?', o: ['14 km', '10 km', '12 km', '2 km'], a: 1, e: 'By Pythagoras: √(6² + 8²) = √100 = 10 km.', og: 'R' },
    { q: 'Facing north, a person turns 90° clockwise and then 180°. Which direction is the person facing now?', o: ['North', 'East', 'South', 'West'], a: 3, e: 'North → (90° clockwise) East → (180°) West.', og: 'R' }
  ]);
  add('lr', 'Analytical & logical reasoning (incl. matrix)', [
    { q: 'P, Q, R, S and T sit in a row facing north. P is at the extreme left, S is at the extreme right, R is in the middle and T is immediately to the right of R. Who sits between P and R?', o: ['Q', 'T', 'S', 'Nobody'], a: 0, e: 'Positions: P(1), R(3), T(4), S(5), so Q must be in position 2, between P and R.', og: 'R' },
    { q: 'Pointing to a boy, Sita says, "He is the son of my father\'s only son." How is the boy related to Sita?', o: ['Brother', 'Son', 'Nephew', 'Cousin'], a: 2, e: 'Sita\'s father\'s only son is Sita\'s brother, and his son is Sita\'s nephew.', og: 'R' },
    { q: 'Find the missing number in the matrix:<table><tr><td>2</td><td>3</td><td>6</td></tr><tr><td>4</td><td>5</td><td>20</td></tr><tr><td>3</td><td>7</td><td>?</td></tr></table>', html: true,
      o: ['10', '21', '24', '18'], a: 1, e: 'In each row, the third number = first × second: 2×3 = 6, 4×5 = 20, 3×7 = 21.', og: 'R' },
    { q: 'A is taller than B, and C is shorter than B. Who is the shortest?', o: ['A', 'B', 'C', 'Cannot be determined'], a: 2, e: 'A > B > C, so C is the shortest.', og: 'R' }
  ]);
  var AR = ['Both A and R are true, and R is the correct explanation of A', 'Both A and R are true, but R is NOT the correct explanation of A', 'A is true, but R is false', 'A is false, but R is true'];
  add('lr', 'Assertion & reason', [
    { q: 'Assertion (A): Water boils at a lower temperature at high altitudes.\nReason (R): Atmospheric pressure decreases with altitude.', fixed: true, o: AR, a: 0, e: 'Lower air pressure lowers the boiling point, so R explains A.', og: 'R' },
    { q: 'Assertion (A): Mount Everest is the highest peak in the world.\nReason (R): Mount Everest lies in Karnali Province.', fixed: true, o: AR, a: 2, e: 'A is true. R is false: Everest is in Solukhumbu district, Koshi Province.', og: 'R' },
    { q: 'Assertion (A): Rara is the deepest lake of Nepal.\nReason (R): Rara Lake lies in Mugu district.', fixed: true, o: AR, a: 3, e: 'A is false (Shey-Phoksundo is the deepest; Rara is the largest). R is true.', og: 'R' },
    { q: 'Assertion (A): The Sun appears to rise in the east.\nReason (R): The Earth rotates from west to east.', fixed: true, o: AR, a: 0, e: 'Because the Earth rotates west to east, the Sun appears to rise in the east.', og: 'R' }
  ]);
  add('lr', 'Statement & conclusion', [
    { q: 'Statements: All engineers are graduates. Some graduates are employed.\nConclusions: I. Some engineers are employed. II. Some graduates are engineers.', o: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], a: 1,
      e: '"All engineers are graduates" means some graduates are engineers, so II follows. The employed graduates may not include any engineers, so I does not necessarily follow.', og: 'R' },
    { q: 'Statements: All cats are animals. All animals are mortal.\nConclusions: I. All cats are mortal. II. Some mortals are cats.', o: ['Only I follows', 'Only II follows', 'Both follow', 'Neither follows'], a: 2,
      e: 'Cats ⊂ animals ⊂ mortals, so all cats are mortal (I), and therefore some mortals are cats (II).', og: 'R' }
  ]);
  add('lr', 'Input-output', [
    { q: 'A machine rearranges numbers. In each step it moves the smallest remaining number to just after the numbers already arranged; the others keep their order.\nInput: 23 8 15 4\nStep 1: 4 23 8 15\nWhat is Step 2?', o: ['4 8 23 15', '4 8 15 23', '4 23 15 8', '8 4 23 15'], a: 0,
      e: 'The smallest remaining number after 4 is 8. Moving it next gives 4 8 23 15. Step 3 would be 4 8 15 23.', og: 'R' }
  ]);
  add('lr', 'Venn diagram', [
    { q: 'In a group of 50 people, 30 like tea, 25 like coffee and 10 like both. How many like neither?', o: ['5', '10', '15', '0'], a: 0, e: 'Tea or coffee = 30 + 25 − 10 = 45, so neither = 50 − 45 = 5.', og: 'R' },
    { q: 'Which arrangement best represents Women, Mothers and Doctors?', o: ['Three separate circles', 'Mothers inside Women; Doctors overlapping both', 'Women inside Mothers inside Doctors', 'Doctors inside Mothers'], a: 1,
      e: 'All mothers are women (subset). Some doctors are women and some are mothers, so the Doctors circle overlaps both.', og: 'R' }
  ]);

  /* ---------- 2.2 Numerical reasoning ---------- */
  add('nr', 'Arithmetic series', [
    { q: 'Find the next number: 2, 6, 12, 20, 30, ?', o: ['40', '42', '44', '36'], a: 1, e: 'The terms are n(n+1): 1×2, 2×3, 3×4, 4×5, 5×6, so next is 6×7 = 42.', og: 'R' },
    { q: 'Find the next number: 5, 11, 23, 47, ?', o: ['94', '95', '96', '71'], a: 1, e: 'Each term is ×2 + 1: 47 × 2 + 1 = 95.', og: 'R' },
    { q: 'Find the wrong number: 2, 5, 10, 17, 28, 37', o: ['10', '17', '28', '37'], a: 2, e: 'The pattern is n² + 1: 2, 5, 10, 17, 26, 37, so 28 should be 26.', og: 'R' },
    { q: 'Find the next number: 3, 9, 27, 81, ?', o: ['162', '243', '324', '108'], a: 1, e: 'Each term is ×3: 81 × 3 = 243.', og: 'R' }
  ]);
  add('nr', 'Analogy', [
    { q: '4 : 16 :: 7 : ?', o: ['28', '49', '14', '56'], a: 1, e: 'The relation is n : n², so 7² = 49.', og: 'R' },
    { q: '3 : 28 :: 4 : ?', o: ['64', '65', '17', '48'], a: 1, e: 'The relation is n : n³ + 1: 3³ + 1 = 28, so 4³ + 1 = 65.', og: 'R' }
  ]);
  add('nr', 'Classification', [
    { q: 'Find the odd one out: 2, 3, 5, 9, 11', o: ['2', '5', '9', '11'], a: 2, e: '9 is not prime (3 × 3); the rest are primes.', og: 'R' },
    { q: 'Find the odd one out: 16, 25, 36, 48, 64', o: ['25', '36', '48', '64'], a: 2, e: '48 is not a perfect square.', og: 'R' }
  ]);
  add('nr', 'Arithmetical reasoning & operations (incl. coding)', [
    { q: 'Simplify: 18 ÷ 3 × 2 + 4 − 1', o: ['15', '6', '7', '13'], a: 0, e: 'By BODMAS, ÷ and × go left to right: 18 ÷ 3 = 6, then 6 × 2 = 12, then 12 + 4 − 1 = 15.', og: 'R' },
    { q: 'A father is three times as old as his son. After 15 years he will be twice as old as his son. What is the father\'s present age?', o: ['30', '45', '60', '40'], a: 1, e: 'Let son = s and father = 3s. Then 3s + 15 = 2(s + 15), so s = 15 and the father is 45.', og: 'R' },
    { q: 'If 3 # 4 = 25 and 6 # 8 = 100, then 5 # 12 = ?', o: ['144', '169', '60', '17'], a: 1, e: 'a # b = a² + b²: 9 + 16 = 25 and 36 + 64 = 100, so 25 + 144 = 169.', og: 'R' }
  ]);
  add('nr', 'Fraction', [
    { q: 'Find 3/4 of 2/5 of 200.', o: ['60', '80', '75', '50'], a: 0, e: '2/5 of 200 = 80, and 3/4 of 80 = 60.', og: 'R' },
    { q: 'Which fraction is the largest?', o: ['2/3', '3/5', '5/8', '7/11'], a: 0, e: 'In decimals: 0.667, 0.600, 0.625, 0.636, so 2/3 is largest.', og: 'R' }
  ]);
  add('nr', 'Percentage', [
    { q: 'What is 25% of 480?', o: ['100', '120', '125', '96'], a: 1, e: '480 × 25/100 = 120.', og: 'R' },
    { q: 'A price is increased by 20% and then decreased by 20%. What is the net change?', o: ['No change', '4% decrease', '4% increase', '2% decrease'], a: 1, e: '1.2 × 0.8 = 0.96, a 4% decrease. (Shortcut: −x²/100 = −4%.)', og: 'R' },
    { q: 'The price of sugar rises by 25%. By what percentage must consumption be reduced to keep expenditure the same?', o: ['25%', '20%', '15%', '22.5%'], a: 1, e: 'Reduction = 25/(100 + 25) × 100 = 20%.', og: 'R' },
    { q: 'A town\'s population of 10,000 grows by 10% each year. What will it be after 2 years?', o: ['12,000', '12,100', '11,000', '12,210'], a: 1, e: '10,000 × 1.1 × 1.1 = 12,100.', og: 'R' }
  ]);
  add('nr', 'Ratio', [
    { q: 'Divide Rs. 1,200 in the ratio 2 : 3 : 5. What is the largest share?', o: ['Rs. 500', 'Rs. 600', 'Rs. 360', 'Rs. 400'], a: 1, e: 'Total parts = 10, so each part = 120. Largest = 5 × 120 = Rs. 600.', og: 'R' },
    { q: 'If a : b = 2 : 3 and b : c = 4 : 5, find a : b : c.', o: ['2 : 3 : 5', '8 : 12 : 15', '8 : 12 : 10', '4 : 6 : 5'], a: 1, e: 'Make b common (LCM of 3 and 4 is 12): a : b = 8 : 12 and b : c = 12 : 15, so a : b : c = 8 : 12 : 15.', og: 'R' }
  ]);
  add('nr', 'Average', [
    { q: 'The average of 5 numbers is 20. When one number is removed, the average of the rest becomes 18. Which number was removed?', o: ['20', '28', '22', '18'], a: 1, e: 'Total = 100 and the remaining 4 total 72, so the removed number is 28.', og: 'R' },
    { q: 'What is the average of the first 10 natural numbers?', o: ['5', '5.5', '6', '10'], a: 1, e: '(1 + 10)/2 = 5.5.', og: 'R' }
  ]);
  add('nr', 'Profit & loss', [
    { q: 'An item bought for Rs. 800 is sold for Rs. 1,000. What is the profit percentage?', o: ['20%', '25%', '200%', '15%'], a: 1, e: 'Profit = 200 and 200/800 × 100 = 25%. (Profit % is calculated on cost price.)', og: 'R' },
    { q: 'By selling an article for Rs. 900, a shopkeeper loses 10%. What is the cost price?', o: ['Rs. 990', 'Rs. 1,000', 'Rs. 810', 'Rs. 950'], a: 1, e: 'SP = 0.9 × CP, so CP = 900/0.9 = 1,000.', og: 'R' },
    { q: 'An article marked at Rs. 2,000 is sold at a 10% discount, earning a 20% profit. What is its cost price?', o: ['Rs. 1,500', 'Rs. 1,600', 'Rs. 1,440', 'Rs. 1,800'], a: 0, e: 'SP = 2,000 × 0.9 = 1,800, and CP = 1,800/1.2 = 1,500.', og: 'R' }
  ]);
  add('nr', 'Time & work', [
    { q: 'A can finish a job in 10 days and B in 15 days. How long will they take together?', o: ['5 days', '6 days', '12.5 days', '25 days'], a: 1, e: '1/10 + 1/15 = 5/30 = 1/6 of the job per day, so 6 days.', og: 'R' },
    { q: 'A can do a job in 12 days. A and B together can do it in 8 days. How long would B alone take?', o: ['20 days', '24 days', '16 days', '4 days'], a: 1, e: 'B = 1/8 − 1/12 = 1/24 of the job per day, so 24 days.', og: 'R' },
    { q: 'A pipe fills a tank in 6 hours, but a leak empties the full tank in 12 hours. With the leak, how long will it take to fill the tank?', o: ['8 hours', '12 hours', '18 hours', '9 hours'], a: 1, e: '1/6 − 1/12 = 1/12 of the tank per hour, so 12 hours.', og: 'R' }
  ]);
  add('nr', 'Date & calendar', [
    { q: '1 January 2025 was a Wednesday. What day of the week was 1 January 2026?', o: ['Wednesday', 'Thursday', 'Friday', 'Tuesday'], a: 1, e: '2025 is not a leap year: 365 days = 52 weeks + 1 odd day, so Wednesday + 1 = Thursday.', og: 'R' },
    { q: 'Today is Monday. What day will it be after 61 days?', o: ['Friday', 'Saturday', 'Sunday', 'Thursday'], a: 1, e: '61 = 8 × 7 + 5, so Monday + 5 days = Saturday.', og: 'R' },
    { q: 'Which of the following years is a leap year?', o: ['1900', '2000', '2100', '2200'], a: 1, e: 'Century years are leap years only if divisible by 400; 2000 is, but 1900, 2100 and 2200 are not.', og: 'R' },
    { q: 'How many odd days are there in a leap year?', o: ['0', '1', '2', '3'], a: 2, e: '366 = 52 weeks + 2 days.', og: 'R' }
  ]);
  var DS = ['Statement I alone is sufficient, but II alone is not', 'Statement II alone is sufficient, but I alone is not', 'Both statements together are needed', 'Each statement alone is sufficient'];
  add('nr', 'Data sufficiency', [
    { q: 'What is the value of x?\nI. 2x + 3 = 11\nII. x² = 16', fixed: true, o: DS, a: 0, e: 'I gives x = 4. II gives x = 4 or −4, which is not a unique answer.', og: 'R' },
    { q: 'What is the area of the rectangle?\nI. Its length is 8 cm.\nII. Its perimeter is 26 cm.', fixed: true, o: DS, a: 2, e: 'Together: 2(8 + w) = 26, so w = 5 and the area is 40 cm². Neither statement alone is enough.', og: 'R' },
    { q: 'Is the integer n even?\nI. n = 2k for some integer k.\nII. n + 1 is odd.', fixed: true, o: DS, a: 3, e: 'Each statement alone proves that n is even.', og: 'R' }
  ]);
  var DT = 'Number of candidates who passed an exam:<table><tr><th>Year</th><th>Passed</th></tr><tr><td>2079</td><td>120</td></tr><tr><td>2080</td><td>150</td></tr><tr><td>2081</td><td>180</td></tr></table>';
  add('nr', 'Data interpretation & verification', [
    { q: DT + 'By what percentage did the number of passed candidates increase from 2079 to 2081?', html: true, o: ['30%', '50%', '60%', '25%'], a: 1, e: '(180 − 120)/120 × 100 = 50%.', og: 'R' },
    { q: DT + 'What is the average number of passed candidates per year?', html: true, o: ['140', '150', '160', '450'], a: 1, e: '(120 + 150 + 180)/3 = 450/3 = 150.', og: 'R' },
    { q: DT + 'What percentage of all passed candidates (2079–2081) passed in 2081?', html: true, o: ['33.3%', '40%', '36%', '45%'], a: 1, e: '180/450 × 100 = 40%.', og: 'R' },
    { q: 'A report says a college has 500 students: Science 180, Management 200 and Humanities 140. By how much does the stated total differ from the sum of the faculties?', o: ['0', '20', '40', '60'], a: 1, e: '180 + 200 + 140 = 520, so the stated total of 500 is off by 20.', og: 'R' }
  ]);

  /* ---------- 2.3 Spatial reasoning (figures drawn as SVG) ---------- */
  function svg(inner, w, h) { w = w || 64; h = h || 64; return '<svg class="fig" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" aria-hidden="true">' + inner + '</svg>'; }
  function arrow(deg) { return svg('<g transform="rotate(' + deg + ' 32 32)"><line x1="32" y1="54" x2="32" y2="18" stroke="currentColor" stroke-width="4"/><polygon points="32,8 22,22 42,22" fill="currentColor"/></g>'); }
  function polyPts(n, r, cx, cy) {
    var p = [];
    for (var i = 0; i < n; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / n; p.push((cx + r * Math.cos(a)).toFixed(1) + ',' + (cy + r * Math.sin(a)).toFixed(1)); }
    return p.join(' ');
  }
  function poly(n, filled, extra) { return svg('<polygon points="' + polyPts(n, 24, 32, 33) + '" fill="' + (filled ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="3"/>' + (extra || '')); }
  function circle(filled) { return svg('<circle cx="32" cy="32" r="22" fill="' + (filled ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="3"/>'); }
  function rect(w, h, filled) { return svg('<rect x="' + (32 - w / 2) + '" y="' + (32 - h / 2) + '" width="' + w + '" height="' + h + '" fill="' + (filled ? 'currentColor' : 'none') + '" stroke="currentColor" stroke-width="3"/>'); }
  function quad(pos) { // pos 0=TL 1=TR 2=BR 3=BL
    var xy = [[8, 8], [32, 8], [32, 32], [8, 32]][pos];
    return svg('<rect x="8" y="8" width="48" height="48" fill="none" stroke="currentColor" stroke-width="3"/><line x1="32" y1="8" x2="32" y2="56" stroke="currentColor" stroke-width="2"/><line x1="8" y1="32" x2="56" y2="32" stroke="currentColor" stroke-width="2"/><rect x="' + xy[0] + '" y="' + xy[1] + '" width="24" height="24" fill="currentColor"/>');
  }
  function dots(n) {
    var s = '';
    for (var i = 0; i < n; i++) s += '<circle cx="' + (32 + (i - (n - 1) / 2) * 7) + '" cy="36" r="2.6" fill="currentColor"/>';
    return s;
  }
  function many(kind, n) { // n small shapes in a row
    var s = '', step = 64 / (n + 1);
    for (var i = 1; i <= n; i++) {
      var x = i * step;
      if (kind === 'c') s += '<circle cx="' + x + '" cy="32" r="6" fill="currentColor"/>';
      if (kind === 's') s += '<rect x="' + (x - 6) + '" y="26" width="12" height="12" fill="currentColor"/>';
      if (kind === 't') s += '<polygon points="' + x + ',25 ' + (x - 7) + ',39 ' + (x + 7) + ',39" fill="currentColor"/>';
    }
    return svg(s);
  }
  function checker(cells) { // 2x2 block, cells = [TL,TR,BL,BR] booleans
    var s = '<rect x="8" y="8" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2"/>';
    [[8, 8], [32, 8], [8, 32], [32, 32]].forEach(function (p, i) { if (cells[i]) s += '<rect x="' + p[0] + '" y="' + p[1] + '" width="24" height="24" fill="currentColor"/>'; });
    return svg(s);
  }
  function row(figs) { return '<div class="fig-row">' + figs.join('') + '<span class="qmark">?</span></div>'; }

  add('sr', 'Figure series', [
    { html: true, q: 'Which figure comes next in the series?' + row([arrow(0), arrow(45), arrow(90), arrow(135)]),
      o: [arrow(180), arrow(225), arrow(90), arrow(0)], a: 0, e: 'The arrow turns 45° clockwise each step: 0°, 45°, 90°, 135°, then 180° (pointing down).', og: 'R' },
    { html: true, q: 'Which figure comes next in the series?' + row([poly(3), poly(4), poly(5), poly(6)]),
      o: [poly(8), poly(7), poly(5), poly(6)], a: 1, e: 'The number of sides increases by one each step (3, 4, 5, 6), so the next figure has 7 sides.', og: 'R' },
    { html: true, q: 'Which figure comes next in the series?' + row([quad(0), quad(1), quad(2), quad(3)]),
      o: [quad(1), quad(2), quad(0), quad(3)], a: 2, e: 'The shaded square moves clockwise: top-left → top-right → bottom-right → bottom-left → back to top-left.', og: 'R' }
  ]);
  add('sr', 'Figure analogy', [
    { html: true, q: 'Figure 1 is related to Figure 2 in the same way as Figure 3 is related to which option?<div class="fig-row">' + circle(false) + '<b>:</b>' + circle(true) + '<b>::</b>' + poly(3, false) + '<b>:</b><span class="qmark">?</span></div>',
      o: [poly(3, true), poly(3, false), poly(4, true), circle(true)], a: 0, e: 'The outline shape becomes filled, so the empty triangle becomes a filled triangle.', og: 'R' },
    { html: true, q: 'Figure 1 is related to Figure 2 in the same way as Figure 3 is related to which option?<div class="fig-row">' + arrow(0) + '<b>:</b>' + arrow(180) + '<b>::</b>' + arrow(90) + '<b>:</b><span class="qmark">?</span></div>',
      o: [arrow(90), arrow(0), arrow(270), arrow(45)], a: 2, e: 'The arrow is rotated 180°. Rotating the right-pointing arrow (90°) by 180° gives a left-pointing arrow (270°).', og: 'R' }
  ]);
  add('sr', 'Figure classification', [
    { html: true, q: 'Which figure is different from the others?', o: [circle(true), rect(40, 40, true), poly(3, true), poly(5, false)], a: 3,
      e: 'Three figures are filled; the pentagon is only an outline.', og: 'R' },
    { html: true, q: 'Which figure is different from the others?', o: [rect(40, 40), rect(48, 28), poly(4), poly(3)], a: 3,
      e: 'The square, rectangle and rhombus all have four sides; the triangle has three.', og: 'R' }
  ]);
  var MX = '<table><tr><td>' + many('c', 1) + '</td><td>' + many('c', 2) + '</td><td>' + many('c', 3) + '</td></tr>' +
    '<tr><td>' + many('s', 1) + '</td><td>' + many('s', 2) + '</td><td>' + many('s', 3) + '</td></tr>' +
    '<tr><td>' + many('t', 1) + '</td><td>' + many('t', 2) + '</td><td><span class="qmark">?</span></td></tr></table>';
  add('sr', 'Figure matrix', [
    { html: true, q: 'Which figure completes the matrix?' + MX, o: [many('t', 2), many('t', 3), many('s', 3), many('t', 4)], a: 1,
      e: 'Each row uses one shape and the count increases 1, 2, 3 across the row, so the last cell has three triangles.', og: 'R' }
  ]);
  var CB = function () {
    var s = '';
    for (var r = 0; r < 4; r++) for (var c = 0; c < 4; c++) {
      if (r >= 2 && c >= 2) continue;
      if ((r + c) % 2 === 0) s += '<rect x="' + (4 + c * 22) + '" y="' + (4 + r * 22) + '" width="22" height="22" fill="currentColor"/>';
    }
    s += '<rect x="4" y="4" width="88" height="88" fill="none" stroke="currentColor" stroke-width="2"/>' +
      '<rect x="48" y="48" width="44" height="44" fill="none" stroke="currentColor" stroke-dasharray="4 3" stroke-width="2"/>' +
      '<text x="70" y="77" text-anchor="middle" font-size="22" font-weight="700" fill="currentColor">?</text>';
    return svg(s, 96, 96);
  }();
  add('sr', 'Pattern completion', [
    { html: true, q: 'Which piece completes the pattern (dashed area)?<div class="fig-row">' + CB + '</div>',
      o: [checker([true, false, false, true]), checker([false, true, true, false]), checker([true, true, true, true]), checker([false, false, false, false])], a: 0,
      e: 'It is a checkerboard: a cell is filled when (row + column) is even. In the missing block, the top-left and bottom-right cells are filled.', og: 'R' }
  ]);
  var TRI = svg('<polygon points="32,6 6,58 58,58" fill="none" stroke="currentColor" stroke-width="2"/><line x1="32" y1="6" x2="23.3" y2="58" stroke="currentColor" stroke-width="2"/><line x1="32" y1="6" x2="40.7" y2="58" stroke="currentColor" stroke-width="2"/>', 64, 64);
  var RECTX = svg('<rect x="6" y="14" width="52" height="36" fill="none" stroke="currentColor" stroke-width="2"/><line x1="6" y1="14" x2="58" y2="50" stroke="currentColor" stroke-width="2"/><line x1="58" y1="14" x2="6" y2="50" stroke="currentColor" stroke-width="2"/>');
  var GRID = svg('<rect x="8" y="8" width="48" height="48" fill="none" stroke="currentColor" stroke-width="2"/><line x1="32" y1="8" x2="32" y2="56" stroke="currentColor" stroke-width="2"/><line x1="8" y1="32" x2="56" y2="32" stroke="currentColor" stroke-width="2"/>');
  add('sr', 'Embedded images', [
    { html: true, q: 'How many triangles are there in this figure?<div class="fig-row">' + RECTX + '</div>', o: ['4', '6', '8', '10'], a: 2,
      e: 'There are 4 small triangles meeting at the centre, plus 4 larger triangles (each diagonal splits the rectangle into 2): 4 + 4 = 8.', og: 'R' },
    { html: true, q: 'How many triangles are there in this figure?<div class="fig-row">' + TRI + '</div>', o: ['3', '5', '6', '7'], a: 2,
      e: 'Two lines from the apex divide the base into 3 parts. Triangles = 3 + 2 + 1 = 6 (formula n(n+1)/2 with n = 3).', og: 'R' },
    { html: true, q: 'How many squares are there in this figure?<div class="fig-row">' + GRID + '</div>', o: ['4', '5', '6', '8'], a: 1,
      e: '4 small squares + 1 large square = 5.', og: 'R' }
  ]);
  var HOUSE = svg('<polyline points="10,58 10,28 54,28 54,58 10,58 54,28 32,8 10,28 54,58" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/>');
  var SQX = svg('<rect x="10" y="10" width="44" height="44" fill="none" stroke="currentColor" stroke-width="2"/><line x1="10" y1="10" x2="54" y2="54" stroke="currentColor" stroke-width="2"/><line x1="54" y1="10" x2="10" y2="54" stroke="currentColor" stroke-width="2"/>');
  var PLUS = svg('<line x1="32" y1="8" x2="32" y2="56" stroke="currentColor" stroke-width="3"/><line x1="8" y1="32" x2="56" y2="32" stroke="currentColor" stroke-width="3"/>');
  var TWOC = svg('<circle cx="18" cy="32" r="12" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="46" cy="32" r="12" fill="none" stroke="currentColor" stroke-width="2"/>');
  add('sr', 'Image formation & analysis (incl. rule detection)', [
    { html: true, q: 'Which figure follows the same rule as the series?' + row([poly(3, false, dots(1)), poly(4, false, dots(2)), poly(5, false, dots(3))]),
      o: [poly(6, false, dots(4)), poly(6, false, dots(3)), poly(5, false, dots(4)), poly(7, false, dots(5))], a: 0,
      e: 'Rule: dots = sides − 2, and the sides increase by one each step. The next figure is a hexagon with 4 dots.', og: 'R' },
    { html: true, q: 'Which figure can be drawn in one continuous stroke, without lifting the pen or retracing any line?', o: [SQX, HOUSE, PLUS, TWOC], a: 1,
      e: 'A figure can be drawn in one stroke only if it is connected and has 0 or 2 points where an odd number of lines meet. The "house" has exactly 2 such points (its bottom corners). The square with diagonals and the plus sign have 4, and the two circles are not connected.', og: 'R' }
  ]);
  add('sr', 'Mirror & water images', [
    { html: true, q: 'Which is the mirror image of <span class="plain">NEPAL</span> when a mirror is placed vertically to its right?',
      o: ['<span class="mx">NEPAL</span>', '<span class="plain">LAPEN</span>', '<span class="my">NEPAL</span>', '<span class="r180">NEPAL</span>'], a: 0,
      e: 'A vertical mirror reverses left and right: the letter order is reversed and every letter is flipped horizontally.', w: '"LAPEN" only reverses the order without flipping letters; the upside-down version is the water image; the fully inverted one is a 180° rotation.', og: 'R' },
    { html: true, q: 'Which is the water image (reflection in water below) of <span class="plain">EXAM</span>?',
      o: ['<span class="mx">EXAM</span>', '<span class="my">EXAM</span>', '<span class="r180">EXAM</span>', '<span class="plain">MAXE</span>'], a: 1,
      e: 'A water image flips top and bottom while left-to-right order stays the same.', og: 'R' },
    { q: 'A clock shows 3:15. What time does its mirror image appear to show?', o: ['9:45', '8:45', '3:45', '9:15'], a: 1,
      e: 'Mirror time = 11:60 − actual time = 11:60 − 3:15 = 8:45.', og: 'R' }
  ]);
  add('sr', 'Cubes & dice', [
    { q: 'On a standard die, opposite faces add up to 7. Which number is opposite 2?', o: ['3', '4', '5', '6'], a: 2, e: '2 + 5 = 7.', og: 'R' },
    { q: 'Two views of the same die show the faces (6, 2, 3) and (6, 4, 5). Which number is opposite 1?', o: ['2', '4', '5', '6'], a: 3,
      e: 'Faces 2, 3, 4 and 5 all appear next to 6, so they are adjacent to 6. The only face left for the opposite of 6 is 1, so 6 is opposite 1.', og: 'R' },
    { q: 'A cube painted on all faces is cut into 27 equal small cubes. How many small cubes have exactly two painted faces?', o: ['8', '12', '6', '1'], a: 1,
      e: 'With n = 3, the number is 12 × (n − 2) = 12 (one on each edge). Three faces = 8 corners, one face = 6, none = 1.', og: 'R' },
    { q: 'A cube painted on all faces is cut into 64 equal small cubes. How many small cubes have no painted face?', o: ['4', '8', '16', '24'], a: 1,
      e: 'With n = 4, the inner cubes = (n − 2)³ = 2³ = 8.', og: 'R' }
  ]);
  add('sr', 'Paper folding & cutting', [
    { q: 'A square sheet is folded in half, then folded in half again. One hole is punched through all layers. How many holes appear when it is unfolded?', o: ['2', '4', '6', '8'], a: 1,
      e: 'Two folds make 4 layers, so one punch gives 4 holes.', og: 'R' },
    { q: 'A sheet is folded in half three times. One hole is punched through all layers. How many holes appear when it is unfolded?', o: ['3', '6', '8', '9'], a: 2,
      e: 'Three folds make 2³ = 8 layers, so 8 holes.', og: 'R' }
  ]);

  /* =====================================================================
     ⭐ HIGH-PRIORITY BATCH 1 – Constitution (Parts 1–5, Schedules) & Governance
     Article-level questions in the style Lok Sewa commonly uses.
     All are adapted from the Constitution of Nepal (2015); article numbers checked.
     ===================================================================== */
  function H(t, st, list) {
    list.forEach(function (x) {
      x.hp = true; x.og = 'A';
      x.on = 'Constitution of Nepal, ' + x.on;
      x.src = x.src || [S.con];
    });
    add(t, st, list);
  }

  H('ga8', 'Part 1: Preliminary', [
    { q: 'Which Article of the Constitution defines the "Nation" as all the Nepali people with multi-ethnic, multi-lingual, multi-religious and multi-cultural characteristics, united by allegiance to national independence, territorial integrity, national interest and prosperity?', o: ['Article 2', 'Article 3', 'Article 4', 'Article 5'], a: 1, on: 'Art. 3',
      e: 'Article 3 defines the Nation. Art. 2 = sovereignty, Art. 4 = State of Nepal, Art. 5 = national interest.' },
    { q: 'Under the explanation to Article 4, "secular" means:', o: ['Prohibition of all religions in public life', 'Protection of religion and culture being practised since ancient times, and religious and cultural freedom', 'A Hindu state with freedom for other religions', 'State funding of all religions equally'], a: 1, on: 'Art. 4 (Explanation)',
      e: 'The explanation to Article 4 says secular means protection of religion and culture practised since ancient times and religious and cultural freedom.' },
    { q: 'Safeguarding Nepal\'s freedom, sovereignty, territorial integrity, nationality, independence and dignity is described in the Constitution as:', o: ['Fundamental duty', 'National interest', 'Directive principle', 'State policy'], a: 1, on: 'Art. 5',
      e: 'Article 5 describes these as the national interest of Nepal.' },
    { q: 'According to Article 6, which languages are the "languages of the nation"?', o: ['Nepali only', 'Nepali and English', 'All mother tongues spoken in Nepal', 'Languages of the provinces only'], a: 2, on: 'Art. 6',
      e: 'Article 6: all mother tongues spoken in Nepal are languages of the nation. Article 7 makes Nepali in Devanagari script the official language.' },
    { q: 'Under Article 7, a Province may adopt as its additional official language(s):', o: ['English', 'One or more languages spoken by a majority of people in the Province', 'Any foreign language', 'Only Sanskrit'], a: 1, on: 'Art. 7',
      e: 'A Province may, by its law, determine one or more national languages spoken by a majority of people within the Province as official language(s) in addition to Nepali.' },
    { q: 'The method of drawing the national flag of Nepal is given in:', o: ['Schedule 1', 'Schedule 2', 'Schedule 3', 'Article 9'], a: 0, on: 'Art. 8 & Schedule 1',
      e: 'Article 8 says the national flag is as given in Schedule 1. Schedule 2 = national anthem, Schedule 3 = coat of arms.' }
  ]);

  H('ga8', 'Part 2: Citizenship', [
    { q: 'Article 10 provides for single federal citizenship with:', o: ['Dual citizenship', 'Provincial identity', 'District identity', 'Caste identity'], a: 1, on: 'Art. 10',
      e: 'Article 10: there shall be a provision of single federal citizenship with provincial identity.' },
    { q: 'Under Article 10, which is correct?', o: ['Citizens by naturalization cannot be deprived of citizenship', 'No citizen of Nepal shall be deprived of the right to obtain citizenship', 'Citizenship may be withdrawn by the Province', 'Citizenship is given only on marriage'], a: 1, on: 'Art. 10',
      e: 'Article 10: no citizen of Nepal shall be deprived of the right to obtain citizenship.' },
    { q: 'A child found within Nepal whose father and mother are not known is treated as:', o: ['A citizen by naturalization', 'A citizen of Nepal by descent until the parents are traced', 'A refugee', 'A non-resident Nepali'], a: 1, on: 'Art. 11',
      e: 'Article 11: such a minor shall be a citizen of Nepal by descent until the father or mother is traced.' },
    { q: 'A foreign woman married to a Nepali citizen may acquire:', o: ['Citizenship by descent', 'Naturalized citizenship of Nepal', 'Non-resident Nepali citizenship', 'Honorary citizenship'], a: 1, on: 'Art. 11',
      e: 'Article 11: a foreign woman married to a Nepali citizen may, if she wishes, acquire naturalized citizenship as provided by federal law.' },
    { q: 'Article 12 allows a person to obtain a citizenship certificate:', o: ['Only in the father\'s name', 'With gender identity, in the name of the mother or father', 'Only after age 25', 'Only through the Province'], a: 1, on: 'Art. 12',
      e: 'Article 12: a person who has obtained citizenship by descent may obtain a certificate with gender identity, in the name of his/her mother or father.' }
  ]);

  H('ga8', 'Part 3: Fundamental Rights & Duties', [
    { q: 'Which Article guarantees freedoms such as opinion and expression, assembling peaceably without arms, forming political parties and unions, moving and residing anywhere in Nepal, and practising any profession?', o: ['Article 16', 'Article 17', 'Article 18', 'Article 19'], a: 1, on: 'Art. 17',
      e: 'Article 17 (right to freedom). Article 18 = equality, Article 19 = communication.' },
    { q: 'Special legal provisions for the protection, empowerment or development of socially or culturally backward groups, without it being considered discrimination, are allowed under:', o: ['Article 18 (equality)', 'Article 24 (untouchability)', 'Article 42 (social justice)', 'Article 51 (state policies)'], a: 0, on: 'Art. 18',
      e: 'Article 18 (right to equality): the State may make special provisions by law for such groups. Positive discrimination does not violate equality.' },
    { q: 'Prior censorship of any news item, article, editorial or other publication is prohibited by:', o: ['Article 17', 'Article 19', 'Article 27', 'Article 28'], a: 1, on: 'Art. 19',
      e: 'Article 19 (right to communication) prohibits prior censorship. It also bars closure, seizure or cancellation of registration of a press or media outlet for publishing news.' },
    { q: 'The right of a victim of crime to get information about the investigation and proceedings, and to justice including compensation and social rehabilitation, is in:', o: ['Article 20', 'Article 21', 'Article 22', 'Article 23'], a: 1, on: 'Art. 21',
      e: 'Article 21 (rights of victims of crime). Art. 20 = justice, Art. 22 = against torture, Art. 23 = against preventive detention.' },
    { q: 'A person subjected to physical or mental torture or cruel, inhuman or degrading treatment while in detention has the right to compensation under:', o: ['Article 20', 'Article 21', 'Article 22', 'Article 29'], a: 2, on: 'Art. 22',
      e: 'Article 22 (right against torture): such an act is punishable by law and the victim has the right to compensation.' },
    { q: 'Article 23 permits preventive detention only when there is sufficient ground of imminent threat to:', o: ['Any person\'s property', 'Sovereignty, territorial integrity, or public peace and order of Nepal', 'A political party', 'An election'], a: 1, on: 'Art. 23',
      e: 'Article 23: no person shall be held in preventive detention unless there is sufficient ground of imminent threat to the sovereignty, territorial integrity or public peace and order of Nepal.' },
    { q: 'The right against untouchability and discrimination is guaranteed by:', o: ['Article 18', 'Article 24', 'Article 29', 'Article 40'], a: 1, on: 'Art. 24',
      e: 'Article 24 prohibits untouchability and discrimination in any form, in private or public places, on grounds of origin, caste, tribe, community, profession, occupation or physical condition.' },
    { q: 'Under Article 26 (freedom of religion), which act is prohibited?', o: ['Professing one\'s religion', 'Converting another person from one religion to another', 'Managing religious places', 'Practising one\'s culture'], a: 1, on: 'Art. 26',
      e: 'Article 26: no person shall act or make others act to convert a person from one religion to another, or disturb the religion of others.' },
    { q: 'Privacy of person, residence, property, document, data, correspondence and character is protected by:', o: ['Article 27', 'Article 28', 'Article 19', 'Article 25'], a: 1, on: 'Art. 28',
      e: 'Article 28 (right to privacy). Art. 27 = information, Art. 25 = property.' },
    { q: 'Trafficking in human beings, slavery, servitude and forced labour are prohibited under:', o: ['Article 22', 'Article 24', 'Article 29', 'Article 34'], a: 2, on: 'Art. 29',
      e: 'Article 29 (right against exploitation).' },
    { q: 'Under Article 31, every citizen has the right to:', o: ['Free education up to the university level', 'Free and compulsory basic education and free education up to the secondary level', 'Free education up to grade 8 only', 'Compulsory education up to grade 12'], a: 1, on: 'Art. 31',
      e: 'Article 31: free and compulsory basic education and free education up to the secondary level. Art. 31: every Nepali community has the right to education in its mother tongue.' },
    { q: 'The right to language and culture is in:', o: ['Article 31', 'Article 32', 'Article 33', 'Article 26'], a: 1, on: 'Art. 32',
      e: 'Article 32: every person and community has the right to use their language and participate in cultural life.' },
    { q: 'The right to employment, including the right to choose employment, is guaranteed by:', o: ['Article 33', 'Article 34', 'Article 35', 'Article 43'], a: 0, on: 'Art. 33',
      e: 'Article 33 = employment. Article 34 = labour (fair labour practice, trade unions, collective bargaining).' },
    { q: 'The rights to form trade unions and to collective bargaining are part of:', o: ['Article 17 (freedom)', 'Article 33 (employment)', 'Article 34 (labour)', 'Article 43 (social security)'], a: 2, on: 'Art. 34',
      e: 'Article 34 (right regarding labour): fair labour practice, appropriate remuneration and social security, forming and joining trade unions, and collective bargaining.' },
    { q: 'Under Article 35, no one shall be deprived of:', o: ['Free specialist treatment', 'Emergency health services', 'Free medicines of all kinds', 'Treatment abroad'], a: 1, on: 'Art. 35',
      e: 'Article 35: every citizen has the right to free basic health services from the State, and no one shall be deprived of emergency health services.' },
    { q: 'The right to appropriate housing is guaranteed by:', o: ['Article 36', 'Article 37', 'Article 43', 'Article 25'], a: 1, on: 'Art. 37',
      e: 'Article 37: every citizen has the right to appropriate housing, and no citizen shall be evicted from his/her residence except in accordance with law.' },
    { q: 'Under Article 38, women have the right to participate in all State bodies on the basis of:', o: ['33% reservation only', 'The principle of proportional inclusion', 'Merit only', 'Nomination by political parties'], a: 1, on: 'Art. 38',
      e: 'Article 38: women have the right to participate in all bodies of the State on the basis of the principle of proportional inclusion. Art. 38 gives equal rights in property and family affairs.' },
    { q: 'Prohibition of employing children in factories, mines or similar hazardous work is part of:', o: ['Article 29', 'Article 34', 'Article 39', 'Article 43'], a: 2, on: 'Art. 39',
      e: 'Article 39 (rights of the child) prohibits employing children in factories, mines or hazardous work, and prohibits child marriage, trafficking and recruitment into the army, police or armed groups.' },
    { q: 'Free education with scholarship from primary to higher education for Dalit students is provided under:', o: ['Article 31', 'Article 40', 'Article 42', 'Article 18'], a: 1, on: 'Art. 40',
      e: 'Article 40 (rights of Dalit) includes free education with scholarship from primary to higher education, and participation in State bodies on the basis of proportional inclusion.' },
    { q: 'Senior citizens\' right to special protection and social security from the State is guaranteed by:', o: ['Article 41', 'Article 42', 'Article 43', 'Article 44'], a: 0, on: 'Art. 41',
      e: 'Article 41 = senior citizens. Art. 42 = social justice, Art. 43 = social security, Art. 44 = consumer.' },
    { q: 'The right to social security for indigent citizens, incapacitated and helpless citizens, helpless single women, persons with disabilities, children and endangered ethnic groups is in:', o: ['Article 41', 'Article 42', 'Article 43', 'Article 38'], a: 2, on: 'Art. 43',
      e: 'Article 43 (right to social security).' },
    { q: 'The right to obtain quality goods and services, and compensation for loss from substandard goods, is under:', o: ['Article 36', 'Article 43', 'Article 44', 'Article 51'], a: 2, on: 'Art. 44',
      e: 'Article 44 (rights of the consumer).' },
    { q: '"No citizen shall be exiled" is guaranteed by:', o: ['Article 17', 'Article 23', 'Article 45', 'Article 46'], a: 2, on: 'Art. 45',
      e: 'Article 45 (right against exile).' },
    { q: 'Under Article 25 (right to property), the State may acquire private property:', o: ['Never', 'Only for public interest, by providing compensation as per law', 'Whenever it wishes, without compensation', 'Only with the approval of the Supreme Court'], a: 1, on: 'Art. 25',
      e: 'Article 25–(3): the State shall not acquire or requisition property except for public interest, and then only with compensation in accordance with law.' }
  ]);

  H('ga8', 'Part 4: Directive Principles, Policies & Obligations', [
    { q: 'Article 52 lays down the obligation of the State to:', o: ['Hold elections every five years', 'Make Nepal prosperous by protecting and promoting fundamental rights and human rights', 'Maintain a standing army', 'Collect revenue'], a: 1, on: 'Art. 52',
      e: 'Article 52: it shall be the obligation of the State to make Nepal a prosperous and affluent country by protecting and promoting fundamental rights and human rights, and pursuing the directive principles and policies.' },
    { q: 'Monitoring the progressive implementation of the directive principles, policies and obligations is done by:', o: ['The National Human Rights Commission', 'A committee of the Federal Parliament', 'The Supreme Court', 'The National Planning Commission'], a: 1, on: 'Art. 54',
      e: 'Article 54: there shall be a committee in the Federal Parliament to monitor and evaluate whether the directive principles, policies and obligations are being implemented progressively.' },
    { q: 'The economic objective of the State under Article 50 is to build:', o: ['A capitalist market economy', 'A socialism-oriented, independent and prosperous economy', 'A state-controlled command economy', 'An aid-based economy'], a: 1, on: 'Art. 50',
      e: 'Article 50: to achieve sustainable economic development and make the national economy independent, self-reliant and progressive, in order to build a socialism-oriented economy.' }
  ]);

  H('ga8', 'Part 5: Structure of State & Distribution of Power', [
    { q: 'According to Article 56, the Local level includes:', o: ['Wards, villages and towns', 'Village Institutions, Municipalities and District Assemblies', 'Only Metropolitan and Sub-Metropolitan Cities', 'District Coordination Committees and wards'], a: 1, on: 'Art. 56',
      e: 'Article 56: the Local level comprises Village Institutions, Municipalities and District Assemblies.' },
    { q: 'Article 56 allows the creation of special, protected or autonomous regions for:', o: ['Military purposes', 'Social, cultural protection or economic development', 'Tourism only', 'Foreign investment'], a: 1, on: 'Art. 56',
      e: 'Article 56: special, protected or autonomous regions may be set up by federal law for social, cultural protection or economic development.' },
    { q: 'Which Article deals with the distribution of State power through the Schedules?', o: ['Article 56', 'Article 57', 'Article 59', 'Article 60'], a: 1, on: 'Art. 57',
      e: 'Article 57: powers of Federation (Sch. 5), Province (Sch. 6), concurrent Federation–Province (Sch. 7), Local (Sch. 8) and concurrent of all three (Sch. 9).' },
    { q: 'Distribution of revenue sources among the Federation, Provinces and Local levels is governed by:', o: ['Article 58', 'Article 59', 'Article 60', 'Article 251'], a: 2, on: 'Art. 60',
      e: 'Article 60 (distribution of revenue sources). Article 59 = financial powers. Article 58 = residual powers.' }
  ]);

  H('ga8', 'Schedules', [
    { q: 'Which subject is an exclusive power of the Federation (Schedule 5)?', o: ['Province police administration', 'Central bank and monetary policy', 'Basic and secondary education', 'Town police'], a: 1, on: 'Schedule 5',
      e: 'The central bank, monetary policy, currency, defence, foreign affairs, passports and citizenship are federal powers. Province police = Schedule 6; basic and secondary education and town police = Schedule 8 (local).' },
    { q: '"Basic and secondary education" is listed as a power of:', o: ['The Federation (Schedule 5)', 'The Province (Schedule 6)', 'The Local level (Schedule 8)', 'None'], a: 2, on: 'Schedule 8',
      e: 'Schedule 8 (local level powers) includes basic and secondary education.' },
    { q: 'A Province Public Service Commission is a power listed in:', o: ['Schedule 5', 'Schedule 6', 'Schedule 8', 'Schedule 9'], a: 1, on: 'Schedule 6',
      e: 'Schedule 6 (provincial powers) includes the Province Public Service Commission and Province police administration.' },
    { q: 'How many items are listed in Schedule 5 (federal powers)?', o: ['21', '25', '35', '22'], a: 2, on: 'Schedule 5',
      e: 'Schedule 5 has 35 items; 6 has 21; 7 has 25; 8 has 22; 9 has 15.' },
    { q: 'How many items are listed in Schedule 6 (provincial powers)?', o: ['21', '22', '25', '15'], a: 0, on: 'Schedule 6',
      e: 'Schedule 6 lists 21 provincial powers.' }
  ]);

  H('ga9', 'Federal government', [
    { q: 'Under Article 76(1), the President appoints as Prime Minister:', o: ['The senior-most member of the House', 'The leader of the parliamentary party with a majority in the House of Representatives', 'The person recommended by the National Assembly', 'The leader of the largest party in the National Assembly'], a: 1, on: 'Art. 76(1)',
      e: 'Article 76(1): the leader of the parliamentary party commanding a majority in the HoR. 76(2) covers coalitions and 76(3) the largest party.' },
    { q: 'A Prime Minister appointed under Article 76(2) or 76(3) must obtain a vote of confidence from the House of Representatives within:', o: ['15 days', '30 days', '45 days', '60 days'], a: 1, on: 'Art. 76(4)',
      e: 'Article 76(4): a vote of confidence within 30 days of appointment.' },
    { q: 'If no Prime Minister can be appointed or the PM under Article 76(5) fails the vote of confidence, the President dissolves the HoR on the PM\'s recommendation and fixes elections within:', o: ['3 months', '6 months', '1 year', '45 days'], a: 1, on: 'Art. 76(7)',
      e: 'Article 76(7): elections must be held within six months.' },
    { q: 'What is the minimum age to be elected President of Nepal?', o: ['35 years', '40 years', '45 years', '50 years'], a: 2, on: 'Art. 64',
      e: 'Article 64: at least 45 years of age, and qualified to be a member of the Federal Parliament.' },
    { q: 'Under Article 70, the President and the Vice-President shall be of:', o: ['The same party', 'Different gender or community', 'The same province', 'Different religions'], a: 1, on: 'Art. 70',
      e: 'Article 70: the election of the President and Vice-President shall be held so as to represent different gender or community.' },
    { q: 'In whom is the executive power of Nepal vested under the Constitution?', o: ['The President', 'The Council of Ministers', 'The Federal Parliament', 'The Prime Minister alone'], a: 1, on: 'Art. 75',
      e: 'Article 75: the executive power of Nepal is vested in the Council of Ministers.' },
    { q: 'The Attorney General of Nepal is appointed by the President on the recommendation of:', o: ['The Chief Justice', 'The Prime Minister', 'The Judicial Council', 'The Constitutional Council'], a: 1, on: 'Art. 157',
      e: 'Article 157: the President appoints the Attorney General on the recommendation of the Prime Minister.' }
  ]);

  H('ga9', 'Federal Parliament & law-making', [
    { q: 'What is the minimum age to become a member of the House of Representatives?', o: ['21 years', '25 years', '30 years', '35 years'], a: 1, on: 'Art. 87',
      e: 'Article 87: 25 years for the HoR; 35 years for the National Assembly.' },
    { q: 'What is the minimum age to become a member of the National Assembly?', o: ['25 years', '30 years', '35 years', '45 years'], a: 2, on: 'Art. 87',
      e: 'Article 87: 35 years for the National Assembly.' },
    { q: 'What is the minimum representation of women among the members elected from each party to the Federal Parliament?', o: ['One-fourth', 'One-third', 'Half', '40%'], a: 1, on: 'Art. 84',
      e: 'Article 84: at least one-third of the total members elected from each party in the Federal Parliament must be women.' },
    { q: 'Of the 8 National Assembly members elected from each Province, the Constitution requires at least:', o: ['2 women, 1 Dalit', '3 women, 1 Dalit, and 1 person with disability or from a minority', '4 women only', '1 woman, 1 Madhesi, 1 Dalit'], a: 1, on: 'Art. 86',
      e: 'Article 86: 56 members (8 from each Province) including at least three women, one Dalit, and one person with disability or from a minority.' },
    { q: 'The Speaker and Deputy Speaker of the House of Representatives must be:', o: ['From the same party', 'Of different gender, with one of them a woman, and from different parties', 'Both from the ruling party', 'Elected by the National Assembly'], a: 1, on: 'Art. 91',
      e: 'Article 91: one of the Speaker and Deputy Speaker shall be a woman, and they shall be from different parties.' },
    { q: 'In a state of emergency, the term of the House of Representatives may be extended by up to:', o: ['6 months', '1 year', '2 years', 'It cannot be extended'], a: 1, on: 'Art. 85',
      e: 'Article 85: the term is five years; in an emergency it may be extended by federal law by up to one year.' },
    { q: 'A Money Bill can be introduced only in:', o: ['The National Assembly', 'The House of Representatives', 'A joint sitting', 'Either House'], a: 1, on: 'Federal legislative procedure',
      e: 'A Money Bill is introduced only in the House of Representatives. The National Assembly can only send suggestions on it.' },
    { q: 'Within how many days must the National Assembly return a Money Bill passed by the House of Representatives?', o: ['7 days', '15 days', '1 month', '2 months'], a: 1, on: 'Federal legislative procedure',
      e: 'The National Assembly must return a Money Bill with its suggestions within 15 days. For other bills the time is two months.' },
    { q: 'Within how many days must the President certify a bill presented for authentication?', o: ['7 days', '15 days', '30 days', '60 days'], a: 1, on: 'Art. 113',
      e: 'Article 113: the President shall certify a bill within 15 days. A non-Money Bill may be returned once for reconsideration.' },
    { q: 'An Ordinance issued by the President ceases to be effective if not adopted within how many days of the commencement of the next session of Parliament?', o: ['30 days', '45 days', '60 days', '90 days'], a: 2, on: 'Art. 114',
      e: 'Article 114: an Ordinance is tabled at the next session and ceases to be effective if not adopted within 60 days of the session\'s commencement.' },
    { q: 'A motion of no-confidence against the Prime Minister may be tabled by at least what share of the total members of the House of Representatives?', o: ['One-tenth', 'One-fourth', 'One-third', 'One-half'], a: 1, on: 'Art. 100',
      e: 'Article 100: one-fourth of the total members. It cannot be tabled within the first two years of the PM\'s appointment, nor within one year after a failed motion.' },
    { q: 'A no-confidence motion against the Prime Minister cannot be tabled within how long after the PM\'s appointment?', o: ['6 months', '1 year', '2 years', '3 years'], a: 2, on: 'Art. 100',
      e: 'Article 100: no motion of no-confidence within the first two years of the appointment.' },
    { q: 'An impeachment motion against the President must be passed by:', o: ['A simple majority of the HoR', 'Two-thirds of the total members of the Federal Parliament', 'Three-fourths of the National Assembly', 'Two-thirds of the Provincial Assemblies'], a: 1, on: 'Art. 101',
      e: 'Article 101: the motion is tabled by one-fourth of total HoR members and passed by a two-thirds majority of the total members of the Federal Parliament.' }
  ]);

  H('ga9', 'Judiciary', [
    { q: 'The Chief Justice of Nepal is appointed by the President on the recommendation of:', o: ['The Judicial Council', 'The Constitutional Council', 'The Prime Minister', 'The Federal Parliament'], a: 1, on: 'Art. 129',
      e: 'The Chief Justice is appointed on the recommendation of the Constitutional Council. Other Supreme Court justices are appointed on the recommendation of the Judicial Council.' },
    { q: 'What is the term of office of the Chief Justice of Nepal?', o: ['5 years', '6 years', '7 years', 'Until 70 years of age'], a: 1, on: 'Art. 129',
      e: 'The Chief Justice serves six years. Supreme Court justices retire at 65.' },
    { q: 'Who chairs the Judicial Council?', o: ['The Minister for Law', 'The Chief Justice', 'The Prime Minister', 'The President'], a: 1, on: 'Art. 153',
      e: 'Article 153: Judicial Council = Chief Justice (Chair), Law Minister, senior-most SC Justice, a legal expert nominated by the President on the PM\'s recommendation, and a senior advocate nominated by the Nepal Bar Association.' },
    { q: 'How many High Courts are there in Nepal?', o: ['5', '7', '14', '16'], a: 1, on: 'Art. 139',
      e: 'There is one High Court in each Province: 7 High Courts.' }
  ]);

  H('ga9', 'Emergency & constitutional amendment', [
    { q: 'A declaration of emergency must be approved by the House of Representatives within:', o: ['15 days', '1 month', '3 months', '6 months'], a: 1, on: 'Art. 273',
      e: 'Article 273: within one month, by a two-thirds majority of the members present. It remains in force for three months and may be extended once by another three months.' },
    { q: 'A bill to amend the Constitution must be passed by:', o: ['A simple majority of each House', 'Two-thirds of the total members of each House', 'Three-fourths of the Federal Parliament', 'A referendum only'], a: 1, on: 'Art. 274',
      e: 'Article 274: a two-thirds majority of the then total members of both Houses. Amendments contrary to self-determination, sovereignty vested in the people, independence and territorial integrity are not allowed.' },
    { q: 'An amendment that alters the boundary of a Province or matters in Schedule 6 requires:', o: ['Approval by the Supreme Court', 'Consent of the majority of the concerned Provincial Assembly(ies)', 'A national referendum', 'Approval by the Constitutional Council'], a: 1, on: 'Art. 274',
      e: 'Article 274: such a bill must be sent to the concerned Provincial Assembly(ies), which must approve it by majority within three months.' },
    { q: 'Who chairs the Constitutional Council that recommends appointments of the Chief Justice and the chiefs of constitutional bodies?', o: ['The President', 'The Prime Minister', 'The Chief Justice', 'The Speaker'], a: 1, on: 'Art. 284',
      e: 'Article 284: PM (Chair), Chief Justice, Speaker, Chair of the National Assembly, Leader of the Opposition, and Deputy Speaker.' }
  ]);

  H('ga9', 'Provincial government', [
    { q: 'The provincial Council of Ministers, including the Chief Minister, cannot exceed what share of the total members of the Provincial Assembly?', o: ['10%', '15%', '20%', '25%'], a: 2, on: 'Art. 168',
      e: 'Article 168: the Council of Ministers shall not exceed 20% of the total members of the Provincial Assembly.' },
    { q: 'The Provincial legislature of Nepal is:', o: ['Bicameral', 'Unicameral', 'Tricameral', 'Nominated'], a: 1, on: 'Art. 175',
      e: 'Article 175: each Province has a unicameral Provincial Assembly.' },
    { q: 'The Inter-Provincial Council, set up to settle political disputes between the Federation and Provinces, is chaired by:', o: ['The President', 'The Prime Minister', 'The Chief Justice', 'The senior-most Chief Minister'], a: 1, on: 'Art. 234',
      e: 'Article 234: Inter-Provincial Council – PM (Chair), Home Minister, Finance Minister and all Chief Ministers.' }
  ]);

  H('ga9', 'Local government', [
    { q: 'The Judicial Committee at the local level is coordinated by:', o: ['The Chairperson/Mayor', 'The Vice-Chairperson/Deputy Mayor', 'The Chief Administrative Officer', 'A ward chairperson'], a: 1, on: 'Art. 217',
      e: 'Article 217: a three-member judicial committee coordinated by the Vice-Chairperson (rural municipality) or Deputy Mayor (municipality).' },
    { q: 'What is the term of office of elected local-level officials?', o: ['4 years', '5 years', '6 years', '3 years'], a: 1, on: 'Art. 225',
      e: 'Article 225: the term of the local level is five years.' },
    { q: 'The relations between the Federation, Provinces and Local levels are based on the principles of:', o: ['Command and control', 'Cooperation, coexistence and coordination', 'Competition and autonomy', 'Hierarchy and supervision'], a: 1, on: 'Art. 232',
      e: 'Article 232: relations among the three levels are based on cooperation, coexistence and coordination.' }
  ]);

  H('ga9', 'Constitutional bodies', [
    { q: 'How many constitutional commissions/bodies are provided in the Constitution (Parts 21–27)?', o: ['7', '10', '13', '15'], a: 2, on: 'Parts 21–27',
      e: 'There are 13: CIAA, Auditor General, PSC, Election Commission, NHRC and NNRFC, plus the seven commissions in Part 27 (Women, Dalit, Inclusion, Indigenous Nationalities, Madhesi, Tharu and Muslim).' },
    { q: 'The Commission for the Investigation of Abuse of Authority (CIAA) is provided in:', o: ['Part 21, Article 238', 'Part 22, Article 240', 'Part 23, Article 242', 'Part 25, Article 248'], a: 0, on: 'Art. 238',
      e: 'CIAA = Part 21 (Art. 238). Auditor General = Part 22 (Art. 240). PSC = Part 23 (Art. 242). NHRC = Part 25 (Art. 248).' },
    { q: 'The Election Commission consists of:', o: ['A Chief Election Commissioner and 2 Commissioners', 'A Chief Election Commissioner and 4 Commissioners', '7 Commissioners', 'A Chief Election Commissioner only'], a: 1, on: 'Art. 245',
      e: 'Article 245: a Chief Election Commissioner and four other Election Commissioners.' },
    { q: 'The National Human Rights Commission is provided in which Article?', o: ['Article 238', 'Article 245', 'Article 248', 'Article 252'], a: 2, on: 'Art. 248',
      e: 'Article 248 (Part 25). Art. 252 = National Women Commission.' },
    { q: 'Which commission is NOT among the "Other Commissions" of Part 27?', o: ['National Dalit Commission', 'Tharu Commission', 'National Natural Resources and Fiscal Commission', 'Muslim Commission'], a: 2, on: 'Parts 26–27',
      e: 'The NNRFC has its own Part (26). Part 27 covers the Women, Dalit, Inclusion, Indigenous Nationalities, Madhesi, Tharu and Muslim commissions.' },
    { q: 'Under Article 265, the commissions in Part 27 are to be reviewed after:', o: ['5 years', '10 years', '15 years', '20 years'], a: 1, on: 'Art. 265',
      e: 'Article 265: the Federal Parliament shall review these commissions ten years after the commencement of the Constitution.' }
  ]);


  /* =====================================================================
     ⭐ HIGH-PRIORITY BATCH 2 – themes from REAL Lok Sewa 7th-level Paper I exams
     (NEA Engineer 7th 2081 & 2083, Nepal Telecom Civil Engineer 7th 2081 – subjective
     general papers). The original questions were subjective, so these MCQs are adapted
     from the topics examiners chose, not copied.
     ===================================================================== */
  var NEA83 = ['Real exam paper: NEA Engineer 7th, Paper I, Lok Sewa 2083/01/11 (educatenepal)', 'https://blog.educatenepal.com/2026/04/nea-question-for-engineersurvey.html'];
  var NEA81 = ['Real exam paper: NEA Engineer/Survey Engineer 7th, Paper I, Lok Sewa 2081/02/15 (educatenepal)', 'https://blog.educatenepal.com/2024/06/nea-lok-sewa-engineer-survey-engineer.html'];
  var NTC81 = ['Real exam paper: Nepal Telecom Civil Engineer 7th, Paper I, Lok Sewa 2081/04/32 (educatenepal)', 'https://blog.educatenepal.com/2024/09/nepal-telecom-civil-engineer-7th-lok.html'];
  function T(t, st, theme, list) {
    list.forEach(function (x) { x.hp = true; x.og = 'A'; x.on = 'exam theme – ' + theme; });
    add(t, st, list);
  }

  T('ga11', 'Service delivery & governance tools', 'NEA 7th 2081 & 2083 (PPP)', [
    { q: 'Which law governs Public-Private Partnership (PPP) projects and investment in Nepal?', o: ['Public-Private Partnership and Investment Act, 2075', 'Public Procurement Act, 2063', 'Company Act, 2063', 'Industrial Enterprises Act, 2076'], a: 0,
      e: 'The Public-Private Partnership and Investment Act, 2075 (2019) governs PPP and large investment projects; the Investment Board Nepal handles large projects under it.',
      src: [['Investment Board Nepal', 'https://ibn.gov.np/'], NEA83, NEA81] },
    { q: 'In a BOOT model of PPP, "BOOT" stands for:', o: ['Build, Own, Operate, Transfer', 'Buy, Own, Operate, Trade', 'Build, Operate, Own, Tax', 'Borrow, Own, Operate, Transfer'], a: 0,
      e: 'Build-Own-Operate-Transfer: the private party builds, owns and operates the project for a concession period, then transfers it to the government. Many hydropower projects in Nepal use this model.',
      src: [['Investment Board Nepal', 'https://ibn.gov.np/'], NEA83] },
    { q: 'The Investment Board Nepal, which facilitates large and PPP projects, is chaired by:', o: ['The Finance Minister', 'The Prime Minister', 'The Governor of Nepal Rastra Bank', 'The Industry Minister'], a: 1,
      e: 'The Investment Board Nepal is chaired by the Prime Minister.', src: [['Investment Board Nepal', 'https://ibn.gov.np/'], NEA81] }
  ]);
  T('ga11', 'Service delivery & governance tools', 'NEA 7th 2083 (good governance)', [
    { q: 'Which of the following is NOT generally listed as a characteristic of good governance (UN-ESCAP)?', o: ['Accountability', 'Transparency', 'Rule of law', 'Secrecy in decision-making'], a: 3,
      e: 'UN-ESCAP lists eight characteristics: participation, rule of law, transparency, responsiveness, consensus orientation, equity and inclusiveness, effectiveness and efficiency, and accountability. Secrecy is the opposite of transparency.',
      src: [['UN-ESCAP: What is Good Governance?', 'https://www.unescap.org/resources/what-good-governance'], NEA83] },
    { q: 'The Lok Sewa 2083 NEA paper asked about the bases for conducting administrative functions under which Act?', o: ['Civil Service Act, 2049', 'Good Governance (Management and Operation) Act, 2064', 'Right to Information Act, 2064', 'Local Government Operation Act, 2074'], a: 1,
      e: 'Question 7 of that paper was on the principles of good governance and the bases for administrative functions under the Good Governance (Management and Operation) Act, 2064, which makes it a high-priority law to study.', src: [S.gga, NEA83] }
  ]);
  T('ga14', 'Directing, motivation & leadership', 'NEA 7th 2083 (motivation & red tape)', [
    { q: '"Red tape" in public administration refers to:', o: ['Excessive rules, formalities and paperwork that delay action', 'A method of motivating staff', 'Security classification of files', 'The budget approval process'], a: 0,
      e: 'Red tape means excessive bureaucratic rules and procedures that slow down service delivery. The 2083 NEA paper asked how motivation theories can reduce it.', src: [NEA83] }
  ]);
  T('ga14', 'Controlling, coordinating & decision-making', 'NTC 7th 2081 (conflict management)', [
    { q: 'In the Thomas–Kilmann model of conflict management, the style that is high on both assertiveness and cooperativeness is:', o: ['Avoiding', 'Accommodating', 'Collaborating', 'Compromising'], a: 2,
      e: 'The five modes are competing, collaborating, compromising, avoiding and accommodating. Collaborating seeks a win-win outcome and is high on both dimensions.', src: [NTC81] },
    { q: 'A wider span of control usually results in:', o: ['A taller organisation with more levels', 'A flatter organisation with fewer levels', 'No change in structure', 'More managers per employee'], a: 1,
      e: 'More subordinates per manager means fewer hierarchy levels, giving a flat structure. The NTC 2081 paper asked how span of control affects organisational structure.', src: [NTC81] }
  ]);
  T('ga14', 'Planning & organizing', 'NEA 7th 2081 (strategic management)', [
    { q: 'What is the usual sequence of the strategic management process?', o: ['Implementation → formulation → scanning → evaluation', 'Environmental scanning → strategy formulation → implementation → evaluation and control', 'Evaluation → scanning → implementation → formulation', 'Formulation → evaluation → scanning → implementation'], a: 1,
      e: 'Strategic management: environmental scanning (e.g., SWOT) → formulation → implementation → evaluation and control.', src: [NEA81] }
  ]);
  T('ga2', 'Water resources & hydropower', 'NEA 7th 2081 & 2083 (energy, IPPs)', [
    { q: 'Which is the largest source of energy consumption in Nepal?', o: ['Petroleum products', 'Hydroelectricity', 'Traditional biomass (fuelwood, agricultural residue, dung)', 'Coal'], a: 2,
      e: 'Traditional biomass still supplies the largest share of Nepal\'s total energy consumption, although electricity use is growing. The 2083 NEA paper asked about Nepal\'s energy resources.', src: [['Water and Energy Commission Secretariat', 'https://www.wecs.gov.np/'], NEA83] },
    { q: 'In Nepal, Independent Power Producers (IPPs) usually sell their electricity through a Power Purchase Agreement (PPA) with:', o: ['Nepal Rastra Bank', 'Nepal Electricity Authority', 'Investment Board Nepal', 'Department of Electricity Development'], a: 1,
      e: 'NEA is the main off-taker and signs PPAs with IPPs. The Department of Electricity Development issues licences. Both NEA papers (2081, 2083) asked about IPPs and PPAs.', src: [S.nea, NEA81, NEA83] }
  ]);
  T('ga9', 'Constitutional bodies', 'NEA 7th 2081 & NTC 2081 (corruption)', [
    { q: 'Which Act is the main anti-corruption law of Nepal, with offences investigated by the CIAA?', o: ['Prevention of Corruption Act, 2059', 'Good Governance Act, 2064', 'Civil Service Act, 2049', 'Money Laundering Prevention Act, 2064'], a: 0,
      e: 'The Prevention of Corruption Act, 2059 defines corruption offences. The CIAA investigates abuse of authority by public officials and files cases in the Special Court.', src: [['Commission for the Investigation of Abuse of Authority', 'https://ciaa.gov.np/'], NEA81, NTC81] }
  ]);


  /* =====================================================================
     ⭐ HIGH-PRIORITY BATCH 3 – "How many districts / local levels / constituencies" type
     ===================================================================== */
  var OKH = ['Onlinekhabar: Census 2078 – Lumbini’s 6 hill and 6 Terai districts; Terai holds ~53% of population', 'https://www.onlinekhabar.com/?p=1070740'];
  var SCH4 = ['Constitution of Nepal, Schedule 4 – Nepal Law Commission', 'https://lawcommission.gov.np/'];
  function C(st, on, list) { list.forEach(function (x) { x.hp = true; x.og = 'A'; x.on = on; }); add('ga1', st, list); }

  C('Physical geography', 'Census 2078 ecological-belt classification', [
    { q: 'Under the current 77-district structure (Census 2078), how many districts are in the Mountain (Himalayan) belt?', o: ['14', '16', '19', '20'], a: 1,
      e: 'Mountain 16, Hill 40, Terai 21 (total 77). The 16: Taplejung, Sankhuwasabha, Solukhumbu, Dolakha, Sindhupalchok, Rasuwa, Manang, Mustang, Dolpa, Jumla, Kalikot, Mugu, Humla, Bajura, Bajhang, Darchula.',
      src: [S.census, OKH] },
    { q: 'Under the current 77-district structure (Census 2078), how many districts are in the Hill belt?', o: ['39', '40', '41', '35'], a: 1,
      e: 'Hill = 40. Under the old 75 districts it was 39; when Rukum (a hill district) was split into Rukum East and Rukum West, the count rose to 40. The Kathmandu Valley districts are counted as Hill.',
      w: '39 is the old (75-district) figure.', src: [S.census, OKH] },
    { q: 'Under the current 77-district structure (Census 2078), how many districts are in the Terai belt (including Inner Terai)?', o: ['20', '21', '22', '18'], a: 1,
      e: 'Terai = 21. Under the old 75 districts it was 20; Nawalparasi (Terai) was split into Nawalparasi East (Nawalpur) and Nawalparasi West (Parasi). Inner Terai districts such as Dang, Chitwan and Surkhet are counted in the Terai belt.',
      w: '20 is the old (75-district) figure.', src: [S.census, OKH] },
    { q: 'Before the 2015 restructuring (75 districts), the number of Mountain, Hill and Terai districts was:', o: ['16, 39, 20', '16, 40, 21', '15, 40, 20', '20, 35, 20'], a: 0,
      e: '75 districts = 16 Mountain + 39 Hill + 20 Terai. With the split of Rukum and Nawalparasi it became 16 + 40 + 21 = 77.', src: [S.census] },
    { q: 'Which province has the largest number of Mountain (Himalayan) districts?', o: ['Koshi', 'Bagmati', 'Karnali', 'Sudurpashchim'], a: 2,
      e: 'Karnali has 5 (Dolpa, Jumla, Kalikot, Mugu, Humla). Koshi 3, Bagmati 3, Sudurpashchim 3, Gandaki 2 (Manang, Mustang); Madhesh and Lumbini have none. 5+3+3+3+2 = 16.', src: [S.census, SCH4] },
    { q: 'Which of the following provinces has NO Mountain (Himalayan) district?', o: ['Gandaki', 'Lumbini', 'Karnali', 'Koshi'], a: 1,
      e: 'Lumbini (6 Hill + 6 Terai) and Madhesh (all 8 Terai) have no Mountain district. Gandaki has Manang and Mustang.', src: [S.census, OKH] },
    { q: 'Which of the following is NOT a Mountain (Himalayan) district?', o: ['Kalikot', 'Bajura', 'Jajarkot', 'Rasuwa'], a: 2,
      e: 'Jajarkot is a Hill district of Karnali. Kalikot, Bajura and Rasuwa are among the 16 Mountain districts.', src: [S.census] },
    { q: 'According to Census 2078, Rukum East district is classified in which ecological belt?', o: ['Mountain', 'Hill', 'Terai', 'Inner Terai'], a: 1,
      e: 'Census 2078 counts Lumbini as 6 Hill districts (Rukum East, Rolpa, Pyuthan, Gulmi, Arghakhanchi, Palpa) and 6 Terai districts. Rukum East is therefore a Hill district.', src: [OKH, S.census] },
    { q: 'All the districts of which province lie in the Terai belt?', o: ['Lumbini', 'Madhesh', 'Koshi', 'Sudurpashchim'], a: 1,
      e: 'All 8 districts of Madhesh Province (Saptari, Siraha, Dhanusha, Mahottari, Sarlahi, Rautahat, Bara, Parsa) are Terai districts.', src: [SCH4, S.census] }
  ]);
  C('Demography (Census 2078)', 'Census 2078', [
    { q: 'According to Census 2078, approximately what share of Nepal\'s population lives in the Terai?', o: ['About 33%', 'About 43%', 'About 53%', 'About 63%'], a: 2,
      e: 'About 53% lives in the Terai; most of the decade\'s population growth was in the Terai.', src: [OKH, S.census] },
    { q: 'According to Census 2078, the population growth rate of the Mountain (Himalayan) belt was:', o: ['Above 2%', 'About 1%', 'About 0.5%', 'Slightly negative'], a: 3,
      e: 'The Mountain belt\'s growth rate was about −0.05% per year (it was 0.54% in Census 2068), reflecting out-migration.', src: [OKH] }
  ]);
  C('Socio-cultural & economic geography', 'Constitution Schedule 4 / MoFAGA / Election Commission', [
    { q: 'Which province has the largest number of districts?', o: ['Bagmati (13)', 'Koshi (14)', 'Lumbini (12)', 'Gandaki (11)'], a: 1,
      e: 'Districts per province: Koshi 14, Madhesh 8, Bagmati 13, Gandaki 11, Lumbini 12, Karnali 10, Sudurpashchim 9 = 77.', src: [SCH4] },
    { q: 'Which province has the fewest districts?', o: ['Madhesh', 'Karnali', 'Sudurpashchim', 'Gandaki'], a: 0,
      e: 'Madhesh has 8 districts (Sudurpashchim 9, Karnali 10, Gandaki 11).', src: [SCH4] },
    { q: 'How many districts are there in Karnali Province?', o: ['9', '10', '11', '12'], a: 1,
      e: 'Karnali: Dolpa, Mugu, Humla, Jumla, Kalikot, Dailekh, Jajarkot, Rukum West, Salyan, Surkhet = 10.', src: [SCH4] },
    { q: 'Which province has the largest number of local levels?', o: ['Madhesh (136)', 'Koshi (137)', 'Bagmati (119)', 'Lumbini (109)'], a: 1,
      e: 'Local levels: Koshi 137, Madhesh 136, Bagmati 119, Lumbini 109, Sudurpashchim 88, Gandaki 85, Karnali 79 = 753.', src: [S.mofaga] },
    { q: 'Which province has the fewest local levels?', o: ['Gandaki', 'Karnali', 'Sudurpashchim', 'Madhesh'], a: 1,
      e: 'Karnali has 79 local levels, the fewest. Gandaki has 85.', src: [S.mofaga] },
    { q: 'Which province has the most House of Representatives (FPTP) constituencies?', o: ['Madhesh (32)', 'Bagmati (33)', 'Koshi (28)', 'Lumbini (26)'], a: 1,
      e: 'Constituencies: Bagmati 33, Madhesh 32, Koshi 28, Lumbini 26, Gandaki 18, Sudurpashchim 16, Karnali 12 = 165.', src: [S.ec] },
    { q: 'Which district has the largest number of House of Representatives constituencies?', o: ['Morang', 'Jhapa', 'Kathmandu', 'Rupandehi'], a: 2,
      e: 'Kathmandu district has 10 FPTP constituencies, the most of any district.', src: [S.ec] },
    { q: 'Before federalism, Nepal was divided into how many development regions and zones?', o: ['5 development regions, 14 zones', '7 regions, 14 zones', '5 regions, 75 zones', '4 regions, 14 zones'], a: 0,
      e: 'There were 5 development regions, 14 zones (anchal) and 75 districts. They were replaced by 7 provinces and 77 districts under the Constitution of 2072.', src: [S.con] }
  ]);


  /* =====================================================================
     ⭐ HIGH-PRIORITY BATCH 4 – Civil Service Act 2049 / Regulations 2050 (and related)
     Mixed formats: direct, NOT-type, statement-based, matching, calculation.
     ns = "not fully sure" note shown to the learner.
     ===================================================================== */
  var NOTICE = ['PSC vacancy notice 789/083-84 (collegenp copy)', 'https://www.collegenp.com/vacancy/lok-sewa-aayog-vacancy-2083-for-section-officer-and-health'];
  var PCA = ['Prevention of Corruption Act, 2059 – Nepal Law Commission', 'https://lawcommission.gov.np/'];
  function V(st, list) { list.forEach(function (x) { x.hp = true; if (!x.og) x.og = 'A'; if (!x.on) x.on = 'Civil Service Act, 2049 (as amended)'; if (!x.src) x.src = [S.csa]; }); add('ga10', st, list); }

  V('Fulfilment of vacancies', [
    { q: 'What share of posts filled through open competition is NOT reserved (open to all candidates)?', o: ['45%', '50%', '55%', '67%'], a: 2,
      e: '45% is reserved for inclusive groups, so 55% remains open to all. Example: the 2083/84 Computer Engineer notice had 67 posts, with 37 open (≈55%) and 30 reserved (≈45%).', src: [S.csa, NOTICE] },
    { q: 'Of ALL posts filled through open competition, what percentage goes to the women\'s reserved category?', o: ['33%', '14.85%', '15%', '12.15%'], a: 1,
      e: 'Women get 33% of the 45% reserved share: 0.45 × 33 = 14.85% of all posts.', w: '33% is the share within the reserved 45%, not of all posts. 12.15% is the Adivasi/Janajati share (0.45 × 27).' },
    { q: 'Of ALL posts filled through open competition, what percentage goes to the Dalit reserved category?', o: ['9%', '4.05%', '2.25%', '1.8%'], a: 1,
      e: 'Dalit = 9% of the 45% reserved share: 0.45 × 9 = 4.05%. (Disabled: 0.45 × 5 = 2.25%; backward region: 0.45 × 4 = 1.8%.)' },
    { q: 'Which of the following is NOT one of the six groups for which posts are reserved under the Civil Service Act?', o: ['Madhesi', 'Persons with disabilities', 'Muslim', 'Backward region'], a: 2,
      e: 'The six groups are women, Adivasi/Janajati, Madhesi, Dalit, persons with disabilities, and backward region. Muslims compete under these categories or in the open category; there is no separate Muslim quota in the Act.' },
    { q: 'Match the reserved group with its share of the reserved 45%:\n(1) Women  (2) Adivasi/Janajati  (3) Madhesi  (4) Dalit\n(p) 22%  (q) 9%  (r) 33%  (s) 27%', o: ['1-r, 2-s, 3-p, 4-q', '1-s, 2-r, 3-q, 4-p', '1-r, 2-p, 3-s, 4-q', '1-p, 2-s, 3-r, 4-q'], a: 0,
      e: 'Women 33%, Adivasi/Janajati 27%, Madhesi 22%, Dalit 9% (plus disabled 5% and backward region 4%, totalling 100%).' },
    { q: 'For the 2083/84 open competition for Gazetted Third Class posts, what was the upper age limit for women candidates?', o: ['35 years', '38 years', '40 years', '45 years'], a: 2,
      e: 'The notice set 21 to 35 years, with 40 for women and persons with disabilities (age counted on the last date of the application deadline).', src: [NOTICE], on: 'PSC vacancy notice 789/083-84' },
    { q: 'Which districts are generally treated as the "backward region" (पिछडिएको क्षेत्र) for civil service reservation?', o: ['Achham, Kalikot, Jajarkot, Jumla, Dolpa, Bajura, Bajhang, Mugu, Humla', 'All 16 Mountain districts', 'All districts of Madhesh Province', 'All districts of Sudurpashchim Province'], a: 0,
      e: 'The backward region covers nine districts: Achham, Kalikot, Jajarkot, Jumla, Dolpa, Bajura, Bajhang, Mugu and Humla.',
      ns: 'I am fairly but not fully sure of the exact list of nine districts; confirm in the Civil Service Act/Regulations or a PSC notice.' },
    { q: 'Before taking departmental action of a serious nature against a civil servant, consultation must be made with:', o: ['The Supreme Court', 'The Public Service Commission', 'The National Human Rights Commission', 'The Auditor General'], a: 1,
      e: 'Article 243 of the Constitution requires consultation with the PSC on principles of departmental action against civil servants (e.g., removal or dismissal).', src: [S.con, S.psc], on: 'Constitution of Nepal, Art. 243' }
  ]);

  V('Organisational structure & posts', [
    { q: 'Which statement about civil service classes is correct?', o: ['Gazetted Third Class is higher than Gazetted Second Class', 'The Secretary is a Special Class post', 'A Section Officer is a non-gazetted post', 'An Under Secretary is a Gazetted First Class post'], a: 1,
      e: 'Special Class = Secretary; Gazetted First = Joint Secretary; Gazetted Second = Under Secretary; Gazetted Third = Section Officer (7th level).' },
    { q: 'Arrange the posts from senior to junior: (1) Under Secretary (2) Secretary (3) Section Officer (4) Joint Secretary', o: ['2, 4, 1, 3', '4, 2, 1, 3', '2, 1, 4, 3', '3, 1, 4, 2'], a: 0,
      e: 'Secretary (Special) → Joint Secretary (First) → Under Secretary (Second) → Section Officer (Third).' },
    { q: 'The service records (sheet roll) of civil servants are kept by:', o: ['Public Service Commission', 'Department of National Personnel Records (Kitab Khana)', 'Office of the Auditor General', 'Ministry of Finance'], a: 1,
      e: 'The Department of National Personnel Records (Rashtriya Kitab Khana) under MoFAGA keeps civil servants\' personal records and handles pension authorisation.', src: [S.mofaga] },
    { q: 'After how many years of service does a civil servant become entitled to a pension?', o: ['10 years', '15 years', '20 years', '25 years'], a: 2,
      e: 'A civil servant with 20 or more years of service gets a pension. Those with 5 to less than 20 years get a gratuity.' },
    { q: 'A civil servant with at least 5 years but less than 20 years of service, on leaving service, is entitled to:', o: ['Pension', 'Gratuity', 'Nothing', 'Family pension only'], a: 1,
      e: 'Gratuity for 5 to under 20 years of service; pension for 20 years or more.' },
    { q: 'What is the probation period for a newly appointed civil servant on a permanent post?', o: ['3 months for all', '6 months for men, 1 year for women', '1 year (6 months for women)', '2 years'], a: 2,
      e: 'The probation period is one year, and six months for women.', ns: 'I believe women\'s probation was reduced to six months by amendment; confirm against the current text of the Act.' },
    { q: 'Civil Service Day in Nepal is observed on:', o: ['Asar 1', 'Bhadra 22', 'Falgun 7', 'Mangsir 4'], a: 1,
      e: 'Civil Service Day is observed on Bhadra 22, the day the Civil Service Act came into force. Asar 1 is PSC Day.', ns: 'I am fairly but not fully sure of the date Bhadra 22; please confirm.' }
  ]);

  V('Code of conduct', [
    { q: 'Which of the following is NOT a departmental punishment of the "special" (major) category?', o: ['Removal from service without disqualification for future government service', 'Dismissal from service with disqualification for future government service', 'Censure', 'None of the above'], a: 2,
      e: 'Censure is an ordinary (minor) punishment. Removal and dismissal are special punishments.' },
    { q: 'What is the difference between "removal" (सेवाबाट हटाउने) and "dismissal" (बर्खास्त) from service?', o: ['There is no difference', 'Removal does not bar future government service; dismissal disqualifies the person from future government service', 'Dismissal is temporary', 'Removal applies only to gazetted officers'], a: 1,
      e: 'A dismissed civil servant is disqualified from future government service; a removed civil servant is not.' },
    { q: 'Before imposing a departmental punishment, the authority must:', o: ['Inform the media', 'Give the civil servant a reasonable opportunity to defend himself/herself', 'Obtain court approval', 'Suspend the employee for one year'], a: 1,
      e: 'The principle of natural justice requires a show-cause notice and an opportunity to defend before punishment.' },
    { q: 'Under the Prevention of Corruption Act, a public official must submit details of his/her property within how many days after the end of each fiscal year?', o: ['30 days', '35 days', '60 days', '90 days'], a: 2,
      e: 'Public officials must submit property details within 60 days of the end of each fiscal year.', src: [PCA], on: 'Prevention of Corruption Act, 2059',
      ns: 'I am fairly sure of 60 days; confirm against the current Act and any amendment.' },
    { q: 'Which statement about civil servants and politics is correct?', o: ['They may contest elections while in service', 'They may hold party office', 'They must not take part in politics', 'They may campaign for candidates outside office hours'], a: 2,
      e: 'The code of conduct prohibits civil servants from taking part in politics.' }
  ]);

  V('Constitution of civil service & services', [
    { q: 'Leave entitlement – match correctly: (1) Casual leave (2) Festival leave (3) Paternity leave\n(p) 6 days per year (q) 12 days per year (r) 15 days', o: ['1-q, 2-p, 3-r', '1-p, 2-q, 3-r', '1-r, 2-p, 3-q', '1-q, 2-r, 3-p'], a: 0,
      e: 'Casual leave 12 days/year, festival leave 6 days/year, paternity leave 15 days.', ns: 'These are the commonly cited figures under the Civil Service Regulations; confirm against the latest amendment.' },
    { q: 'How many days of sick leave is a civil servant entitled to per year?', o: ['6 days', '10 days', '12 days', '15 days'], a: 2,
      e: 'Sick leave is 12 days per year and can be accumulated.', ns: 'Commonly cited figure; confirm against the current Regulations.' },
    { q: 'How many days of maternity leave is a female civil servant entitled to?', o: ['60 days', '90 days', '98 days', '120 days'], a: 2,
      e: 'Maternity leave is 98 days, in line with the Labour Act 2074 standard.', ns: 'I believe the civil service figure was raised from 60 to 98 days by amendment; please confirm.' },
    { q: 'Which statement is correct?', o: ['The Civil Service Act was enacted in 2050 and the Regulations in 2049', 'The Civil Service Act was enacted in 2049 and the Regulations in 2050', 'Both were enacted in 2064', 'The Civil Service Act was enacted after the 2072 Constitution'], a: 1,
      e: 'The Civil Service Act came in 2049 BS and the Civil Service Regulations in 2050 BS.' }
  ]);


  /* =====================================================================
     ⭐ HIGH-PRIORITY BATCH 5 – Current affairs 2082–83, 16th Plan, Budget 2083/84
     All checked by web search in Mangsir 2083 (Nov 2026).
     ===================================================================== */
  var CA = {
    budget: ['Annapurna Express: Government unveils budget of Rs 2.12 trillion for FY 2083/84', 'https://theannapurnaexpress.com/story/64692/'],
    budget2: ['Ratopati: Budget of NPR 21 kharba 24 arba for FY 2083/084 (full text)', 'https://english.ratopati.com/story/64731/this-is-the-annual-budget-for-the-upcoming-fiscal-year-2083084-with-full-text'],
    speaker: ['Kathmandu Post (5 Apr 2026): DP Aryal elected Speaker unopposed', 'https://kathmandupost.com/politics/2026/04/05/dp-aryal-elected-speaker-unopposed'],
    cj: ['Kathmandu Post (20 May 2026): Sharma sworn in as Chief Justice amid backlash over seniority bypass', 'https://kathmandupost.com/national/2026/05/20/sharma-sworn-in-as-chief-justice-amid-backlash-over-seniority-bypass'],
    cj2: ['The Himalayan Times: Dr Manoj Kumar Sharma sworn in as Nepal’s 33rd Chief Justice', 'https://thehimalayantimes.com/kathmandu/dr-manoj-kumar-sharma-sworn-in-as-nepals-33rd-chief-justice'],
    genz: ['JURIST: Gen Z protests in Nepal – 19 deaths, PM resignation, social media ban repeal', 'https://www.jurist.org/news/2025/09/gen-z-protests-in-nepal-result-in-19-deaths-prime-minister-resignation-and-social-media-ban-repeal/'],
    nobel: ['NobelPrize.org – Nobel Peace Prize 2026', 'https://www.nobelprize.org/prizes/peace/2026/summary/'],
    t20: ['ICC: History scripted as India capture T20 World Cup crown', 'https://www.icc-cricket.com/tournaments/mens-t20-world-cup-2026/news/live-india-new-zealand-chase-world-cup-glory'],
    wc: ['NPR (19 Jul 2026): Spain is the 2026 World Cup champion', 'https://www.npr.org/2026/07/19/nx-s1-5899071/2026-world-cup-fifa-argentina-spain-final-championship'],
    unsg: ['Al Jazeera (15 Nov 2026): How will the next UN chief be picked?', 'https://www.aljazeera.com/news/2026/11/15/secret-votes-and-vetoes-how-will-the-next-un-chief-be-picked'],
    plan: ['Annapurna Express: What does the 16th Five-year plan look like?', 'https://theannapurnaexpress.com/story/48888']
  };
  function N(t, st, on, list) { list.forEach(function (x) { x.hp = true; if (!x.og) x.og = 'A'; if (!x.on) x.on = on; }); add(t, st, list); }

  N('ga15', 'Budgeting', 'Budget speech FY 2083/84 (news reports)', [
    { q: 'What is the total size of Nepal\'s federal budget for FY 2083/84?', o: ['Rs 1.86 trillion', 'Rs 1.964 trillion', 'Rs 2.124 trillion', 'Rs 21.24 trillion'], a: 2,
      e: 'Rs 2.124 trillion (Rs 2,124.34 arba), i.e. about Rs 21 kharba 24 arba in Nepali units. FY 2082/83\'s budget was Rs 1.964 trillion, so it is about 25% larger.',
      w: '"21.24 trillion" is a common unit mistake: 21.24 kharba = 2.124 trillion (1 trillion = 10 kharba).', src: [CA.budget, CA.budget2] },
    { q: 'Who presented the federal budget for FY 2083/84?', o: ['Bishnu Prasad Paudel', 'Rameshore Khanal', 'Swarnim Wagle', 'Prakash Sharan Mahat'], a: 2,
      e: 'Finance Minister Dr. Swarnim Wagle presented it on Jestha 15, 2083 (29 May 2026) at a joint meeting of the Federal Parliament.', src: [CA.budget, CA.budget2] },
    { q: 'In the FY 2083/84 budget, roughly what share is allocated to capital expenditure?', o: ['About 10%', 'About 20%', 'About 40%', 'About 60%'], a: 1,
      e: 'Capital expenditure is about Rs 431 billion (≈20.3%); current expenditure ≈59.8%; financial management ≈19.9%.', src: [CA.budget] },
    { q: 'What economic growth target was set in the FY 2083/84 budget?', o: ['5%', '6%', '7%', '9%'], a: 2,
      e: 'The budget targets 7% growth and aims to keep inflation within 6%.', src: [CA.budget] },
    { q: 'The FY 2083/84 budget aims to keep inflation within:', o: ['4%', '5%', '6%', '8%'], a: 2,
      e: 'The inflation ceiling is 6% (growth target 7%).', src: [CA.budget] }
  ]);

  N('ga5', '16th Plan', '16th Plan (NPC, as reported)', [
    { q: 'What literacy rate does the 16th Plan target by its end (FY 2085/86)?', o: ['80%', '85%', '90%', '95%'], a: 1,
      e: 'The plan aims to raise literacy from 76.2% (Census 2078) to 85%.', src: [CA.plan, S.plan16] },
    { q: 'The 16th Plan targets raising average life expectancy to:', o: ['70 years', '71.3 years', '73 years', '75 years'], a: 2,
      e: 'From 71.3 years to 73 years.', src: [CA.plan], ns: 'Reported in news coverage of the plan; I could not open the official NPC document to confirm.' },
    { q: 'Which statement about the 16th Plan is correct?', o: ['It covers FY 2076/77–2080/81', 'Its theme is "Good Governance, Social Justice and Prosperity"', 'It aims to raise poverty to 20%', 'It is Nepal\'s first plan after federalism'], a: 1,
      e: 'The 16th Plan (FY 2081/82–2085/86) is themed "Good Governance, Social Justice and Prosperity" and aims to cut poverty to 12%. The 15th Plan was the first full plan after federalism.', src: [CA.plan, S.plan16] }
  ]);

  N('ga16', 'National', 'News reports 2025–26', [
    { q: 'The "Gen Z" protests of 8 September 2025 were immediately triggered by the government\'s decision to:', o: ['Raise fuel prices', 'Block 26 unregistered social media platforms', 'Postpone elections', 'Ban street protests in Kathmandu'], a: 1,
      e: 'On 4 September 2025 the government ordered 26 unregistered platforms (Facebook, YouTube, X, WhatsApp, etc.) blocked. Protests against the ban and corruption turned deadly on 8 September, with 19 killed. The ban was lifted, PM K.P. Sharma Oli resigned on 9 September, and Sushila Karki became interim PM on 12 September.', src: [CA.genz] },
    { q: 'When was the House of Representatives election held after the 2025 dissolution of Parliament?', o: ['Mangsir 2082 (Nov 2025)', '5 March 2026 (Falgun 2082)', 'Baishakh 2083 (April 2026)', 'It has not been held yet'], a: 1,
      e: 'The election was held on 5 March 2026. The Rastriya Swatantra Party won 182 of 275 seats.', src: [S.balen] },
    { q: 'How many of the 275 House of Representatives seats did the Rastriya Swatantra Party (RSP) win in the March 2026 election?', o: ['98', '138', '182', '200'], a: 2,
      e: 'RSP won 182 seats (an outright majority, close to two-thirds). Nepali Congress won 38 and CPN-UML 25.', src: [S.balen] },
    { q: 'Who was elected Speaker of the House of Representatives in April 2026?', o: ['Dev Raj Ghimire', 'Dol Prasad (DP) Aryal', 'Agni Sapkota', 'Indira Rana Magar'], a: 1,
      e: 'Dol Prasad Aryal of the RSP was elected unopposed on 5 April 2026, becoming the 10th Speaker. Under Article 91, the Deputy Speaker must then be a woman from a different party.', src: [CA.speaker] },
    { q: 'Who was sworn in as Nepal\'s 33rd Chief Justice in May 2026?', o: ['Prakash Man Singh Raut', 'Sapana Pradhan Malla', 'Manoj Kumar Sharma', 'Bishowambhar Prasad Shrestha'], a: 2,
      e: 'Dr. Manoj Kumar Sharma took the oath on 19 May 2026 after the parliamentary hearing. He was appointed over more senior justices, which caused debate. He succeeded Prakash Man Singh Raut.', src: [CA.cj, CA.cj2] },
    { q: 'Match the office with the person (as of Mangsir 2083):\n(1) President (2) Prime Minister (3) Speaker (4) Chief Justice\n(p) Manoj Kumar Sharma (q) Ram Chandra Paudel (r) Dol Prasad Aryal (s) Balendra Shah', o: ['1-q, 2-s, 3-r, 4-p', '1-s, 2-q, 3-r, 4-p', '1-q, 2-r, 3-s, 4-p', '1-q, 2-s, 3-p, 4-r'], a: 0,
      e: 'President Ram Chandra Paudel, PM Balendra Shah, Speaker Dol Prasad Aryal, Chief Justice Manoj Kumar Sharma.', src: [S.balen, CA.speaker, CA.cj] },
    { q: 'Arrange in chronological order: (1) Balendra Shah sworn in as PM (2) Sushila Karki sworn in as interim PM (3) DP Aryal elected Speaker (4) Manoj Kumar Sharma sworn in as Chief Justice', o: ['2, 1, 3, 4', '1, 2, 3, 4', '2, 3, 1, 4', '2, 1, 4, 3'], a: 0,
      e: 'Karki: 12 Sep 2025 → Shah: 27 Mar 2026 → Aryal: 5 Apr 2026 → Sharma: 19 May 2026.', src: [S.karki, S.balen, CA.speaker, CA.cj] },
    { q: 'Ram Chandra Paudel is Nepal\'s ______ President.', o: ['First', 'Second', 'Third', 'Fourth'], a: 2,
      e: 'Ram Baran Yadav (1st, 2008), Bidya Devi Bhandari (2nd, 2015), Ram Chandra Paudel (3rd, 2023).', og: 'R' }
  ]);

  N('ga16', 'International', 'News reports 2026', [
    { q: 'Who won the 2026 Nobel Peace Prize?', o: ['María Corina Machado', 'Navi Pillay', 'Nihon Hidankyo', 'Narges Mohammadi'], a: 1,
      e: 'Navanethem (Navi) Pillay of South Africa, former UN High Commissioner for Human Rights, "for her efforts to promote peace and international law" (announced 9 Oct 2026). Machado won in 2025, Nihon Hidankyo in 2024, Mohammadi in 2023.', src: [CA.nobel] },
    { q: 'Which country won the 2026 FIFA World Cup?', o: ['Argentina', 'France', 'Spain', 'Brazil'], a: 2,
      e: 'Spain beat Argentina 1–0 after extra time on 19 July 2026 at MetLife Stadium (New York New Jersey). Spain\'s second title after 2010.', src: [CA.wc] },
    { q: 'Which team won the ICC Men\'s T20 World Cup 2026?', o: ['India', 'New Zealand', 'Australia', 'Sri Lanka'], a: 0,
      e: 'India beat New Zealand in the final at Ahmedabad on 8 March 2026, becoming the first team to win three T20 titles and to defend the title. The tournament was co-hosted by India and Sri Lanka.', src: [CA.t20] },
    { q: 'The UN Secretary-General is appointed by:', o: ['The Security Council alone', 'The General Assembly on the recommendation of the Security Council', 'The International Court of Justice', 'A vote of all heads of state'], a: 1,
      e: 'Article 97 of the UN Charter: the General Assembly appoints the Secretary-General on the Security Council\'s recommendation. António Guterres\'s term ends on 31 December 2026; selection of his successor was under way in November 2026.', src: [S.unCharter, CA.unsg] },
    { q: 'The 2026 Winter Olympic Games were hosted by:', o: ['Beijing, China', 'Milan–Cortina d\'Ampezzo, Italy', 'Salt Lake City, USA', 'Sapporo, Japan'], a: 1,
      e: 'Milan and Cortina d\'Ampezzo, Italy, hosted the 2026 Winter Olympics. The 2028 Summer Olympics will be in Los Angeles.', og: 'R', src: [['International Olympic Committee', 'https://www.olympics.com/']] }
  ]);

  /* ---- Not-fully-sure flags on earlier questions ---- */
  var NS = {
    'Kharidhunga, known for its magnesite deposit': 'Widely cited, but I could not check it against a Department of Mines and Geology document.',
    'Which area of Nepal receives the highest annual rainfall?': 'Lumle is the commonly cited answer; some sources name other stations in the same Annapurna south-slope area.',
    'An amendment that alters the boundary of a Province': 'The rule (consent of the Provincial Assembly) is certain; check the exact time limit (three months) in Article 274.',
    'How many High Courts are there in Nepal?': 'Seven High Courts is certain; I am less sure that the Article number is 139.',
    'Under the current 77-district structure (Census 2078), how many districts are in the Mountain': 'Worked out from census reporting (Lumbini = 6 hill + 6 Terai); the official CBS belt table could not be opened to confirm directly.',
    'Under the current 77-district structure (Census 2078), how many districts are in the Hill belt': 'Worked out from census reporting; the official CBS belt table could not be opened to confirm directly.',
    'Under the current 77-district structure (Census 2078), how many districts are in the Terai belt': 'Worked out from census reporting; the official CBS belt table could not be opened to confirm directly.',
    'Which province has the most House of Representatives (FPTP) constituencies?': 'From memory of the 2072 delimitation; please confirm the province totals on election.gov.np.',
    'Which statement about civil service classes is correct?': null
  };

  Q.forEach(function (q) {
    Object.keys(NS).forEach(function (k) { if (NS[k] && q.q.indexOf(k) === 0) q.ns = NS[k]; });
  });


  /* ---- Syllabus-fit flags (checked against the official syllabus PDF) ---- */
  var OUT = 'Outside this syllabus: it came from NEA/NTC papers with a different syllabus. Low priority for the Computer Engineer exam.';
  var SY = [
    ['A declaration of emergency must be approved', 'border', 'Borderline: emergency (Art. 273) is outside Parts 1–5; it fits only loosely under 1.9 governance.'],
    ['A bill to amend the Constitution', 'border', 'Borderline: amendment (Art. 274) is outside Parts 1–5; it fits only loosely under 1.9 governance.'],
    ['An amendment that alters the boundary of a Province', 'border', 'Borderline: amendment (Art. 274) is outside Parts 1–5.'],
    ['Who chairs the Constitutional Council', 'border', 'Borderline: the Constitutional Council (Art. 284) is outside Parts 1–5; it fits loosely under 1.9 governance.'],
    ['Which Act is the main anti-corruption law', 'border', 'Borderline: anti-corruption law is not named in the syllabus; it fits loosely under governance and the code of conduct.'],
    ['Which law governs Public-Private Partnership', 'border', 'Borderline: PPP is not named in the syllabus; it fits loosely under 1.15 government planning.'],
    ['In a BOOT model of PPP', 'border', 'Borderline: PPP is not named in the syllabus; it fits loosely under 1.15 government planning.'],
    ['The Investment Board Nepal, which facilitates', 'border', 'Borderline: PPP is not named in the syllabus; it fits loosely under 1.15 government planning.'],
    ['Leave entitlement – match correctly', 'border', 'Borderline: syllabus 1.10 lists the constitution of civil service, structure, posts, vacancy fulfilment and code of conduct. Leave (a service condition) is not listed.'],
    ['How many days of sick leave', 'border', 'Borderline: leave is a service condition not listed in syllabus 1.10.'],
    ['How many days of maternity leave', 'border', 'Borderline: leave is a service condition not listed in syllabus 1.10.'],
    ['After how many years of service does a civil servant become entitled to a pension', 'border', 'Borderline: pension is a service condition not listed in syllabus 1.10.'],
    ['A civil servant with at least 5 years but less than 20 years', 'border', 'Borderline: gratuity is a service condition not listed in syllabus 1.10.'],
    ['What is the probation period', 'border', 'Borderline: probation is a service condition not listed in syllabus 1.10.']
  ];
  Q.forEach(function (q) {
    SY.forEach(function (r) { if (q.q.indexOf(r[0]) === 0) { q.sy = r[1]; q.syNote = r[2]; } });
    if (q.t === 'ga9' && q.st === 'Constitutional bodies' && !q.sy) { q.sy = 'border'; q.syNote = 'Borderline: constitutional bodies (Parts 21–27) are outside Parts 1–5; they fit loosely under 1.9 governance. The PSC itself is also relevant to 1.10.'; }
  });

  Q.forEach(shuffleOptions);
  window.LS_QUESTIONS = Q;
})();
