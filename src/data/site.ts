// Jedini izvor podataka za sajt: kontakt, zone, cene.
// Cene su okvirne, za rad bez materijala, u dinarima. Izvor: analiza-cena.md (03.12.2026).

export const FIRM = {
  name: 'VodoMajstor',
  tagline: 'Vodoinstalater, Beograd',
  phoneDisplay: '064 130 3308',
  phoneIntl: '+381641303308',
  city: 'Beograd',
  area: 'Rakovica',
  experience: 'više od 20 godina',
  author: 'NinexData',
  authorUrl: 'https://www.ninexdata.com',
  siteUrl: 'https://ninexdata.github.io',
};

export const TEL = `tel:${FIRM.phoneIntl}`;
export const VIBER = `viber://chat?number=${encodeURIComponent(FIRM.phoneIntl)}`;

/** Najmanja cena jedne intervencije (dolazak je uračunat u nju). */
export const MIN_JOB = 3000;

export type Item = {
  id: string;
  name: string;
  min: number;
  max: number;
  unit?: 'kom' | 'm';
  /** true: cena se dogovara posle pregleda */
  deal?: boolean;
};

export type Category = {
  id: string;
  name: string;
  short: string;
  icon: string;
  items: Item[];
};

export const CATEGORIES: Category[] = [
  {
    id: 'curenje',
    name: 'Curenje i cevi',
    short: 'Pukla cev, curenje iz zida ili ispod sudopere, zamena dotrajalih cevi.',
    icon: 'pipe',
    items: [
      { id: 'cur-sanacija', name: 'Sanacija curenja na dostupnoj cevi', min: 5000, max: 9000 },
      { id: 'cur-deo', name: 'Zamena dela vodovodne cevi', min: 3000, max: 5000, unit: 'm' },
      { id: 'cur-zid', name: 'Curenje u zidu, otvaranje i popravka', min: 8000, max: 14000 },
      { id: 'cur-kupatilo', name: 'Nova vodovodna i odvodna instalacija kupatila', min: 45000, max: 65000, deal: true },
    ],
  },
  {
    id: 'bojleri',
    name: 'Bojleri',
    short: 'Ugradnja, zamena, čišćenje kamenca, grejač, termostat i ventil.',
    icon: 'boiler',
    items: [
      { id: 'boj-servis', name: 'Servis bojlera sa čišćenjem kamenca', min: 5000, max: 7000 },
      { id: 'boj-zamena', name: 'Zamena bojlera (skidanje starog i ugradnja novog)', min: 7000, max: 10000 },
      { id: 'boj-novi', name: 'Ugradnja novog bojlera', min: 6000, max: 9000 },
      { id: 'boj-protocni', name: 'Ugradnja protočnog ili malog bojlera', min: 3000, max: 4000 },
      { id: 'boj-grejac', name: 'Zamena grejača', min: 3000, max: 4500 },
      { id: 'boj-termostat', name: 'Zamena termostata', min: 2000, max: 3000 },
      { id: 'boj-ventil', name: 'Zamena sigurnosnog ventila', min: 2000, max: 3000 },
    ],
  },
  {
    id: 'slavine',
    name: 'Slavine i baterije',
    short: 'Zamena baterije, kertridža, creva i ugaonih ventila.',
    icon: 'tap',
    items: [
      { id: 'sla-stojeca', name: 'Zamena stojeće baterije (lavabo, sudopera)', min: 3000, max: 4500 },
      { id: 'sla-zidna', name: 'Zamena zidne ili tuš baterije', min: 2500, max: 4000 },
      { id: 'sla-kertridz', name: 'Zamena kertridža ili dihtunga', min: 1500, max: 2500 },
      { id: 'sla-crevo', name: 'Zamena fleksibilnog creva', min: 1500, max: 2500 },
      { id: 'sla-ventil', name: 'Zamena ugaonog (EK) ventila', min: 2500, max: 4000 },
    ],
  },
  {
    id: 'wc',
    name: 'WC i vodokotlići',
    short: 'Vodokotlić koji curi ili ne puni, zamena šolje, ugradni kotlići.',
    icon: 'toilet',
    items: [
      { id: 'wc-popravka', name: 'Popravka vodokotlića (plovak, zvono, ventil)', min: 2500, max: 4500 },
      { id: 'wc-kotlic', name: 'Zamena spoljnog vodokotlića', min: 3000, max: 4500 },
      { id: 'wc-ugradni', name: 'Servis ugradnog vodokotlića', min: 3500, max: 5500 },
      { id: 'wc-solja', name: 'Zamena WC šolje', min: 5000, max: 8000 },
      { id: 'wc-monoblok', name: 'Ugradnja monobloka', min: 4000, max: 6000 },
    ],
  },
  {
    id: 'odgusenje',
    name: 'Odgušenje',
    short: 'Lavabo, sudopera, kada, WC, slivnik, grana i vertikala zgrade.',
    icon: 'drain',
    items: [
      { id: 'odg-lavabo', name: 'Odgušenje lavaboa, sudopere, kade ili tuša', min: 3000, max: 5000 },
      { id: 'odg-wc', name: 'Odgušenje WC šolje', min: 4000, max: 7000 },
      { id: 'odg-slivnik', name: 'Odgušenje podnog slivnika', min: 2500, max: 4000 },
      { id: 'odg-masinsko', name: 'Mašinsko odgušenje kanalizacione grane', min: 8000, max: 15000 },
      { id: 'odg-vertikala', name: 'Odgušenje vertikale u zgradi', min: 8000, max: 20000, deal: true },
    ],
  },
  {
    id: 'sanitarije',
    name: 'Sanitarije i mašine',
    short: 'Lavabo, sudopera, kada, tuš kabina, sifoni, veš i sudo mašine.',
    icon: 'bath',
    items: [
      { id: 'san-lavabo', name: 'Ugradnja lavaboa', min: 3500, max: 6000 },
      { id: 'san-sudopera', name: 'Ugradnja sudopere', min: 3500, max: 5000 },
      { id: 'san-kabina', name: 'Ugradnja tuš kabine', min: 7000, max: 11000 },
      { id: 'san-kada', name: 'Zamena kade', min: 5000, max: 8000 },
      { id: 'san-sifon', name: 'Zamena sifona', min: 2000, max: 3000 },
      { id: 'san-masina', name: 'Priključak mašine za veš ili sudove', min: 2500, max: 3500 },
    ],
  },
  {
    id: 'ventili',
    name: 'Ventili i vodomeri',
    short: 'Glavni ventil stana, propusni ventili, razvod kod vodomera.',
    icon: 'valve',
    items: [
      { id: 'ven-propusni', name: 'Zamena propusnog ventila', min: 2500, max: 4500 },
      { id: 'ven-glavni', name: 'Zamena glavnog ventila stana', min: 5000, max: 9000 },
      { id: 'ven-zid', name: 'Zamena ventila u zidu (sa otvaranjem)', min: 6000, max: 12000 },
      { id: 'ven-vodomer', name: 'Prepravka razvoda kod vodomera', min: 6000, max: 12000, deal: true },
    ],
  },
  {
    id: 'zgrade',
    name: 'Zgrade i veći radovi',
    short: 'Vertikale, glavni ventili većih prečnika, cevi u dvorištu i do objekta.',
    icon: 'building',
    items: [
      { id: 'zgr-vertikala', name: 'Zamena vodovodne vertikale u zgradi', min: 0, max: 0, deal: true },
      { id: 'zgr-ventil', name: 'Zamena glavnog ventila većeg prečnika', min: 0, max: 0, deal: true },
      { id: 'zgr-dvoriste', name: 'Cev u dvorištu ili do objekta', min: 0, max: 0, deal: true },
      { id: 'zgr-pregled', name: 'Pregled instalacije i ponuda', min: 0, max: 0, deal: true },
    ],
  },
];

export type When = { id: string; name: string; note: string; add: number };
export const WHEN: When[] = [
  { id: 'zakazano', name: 'Zakazano', note: 'Termin po dogovoru, radnim danom', add: 0 },
  { id: 'hitno', name: 'Hitno, isti dan', note: 'Dolazak čim majstor može', add: 2000 },
  { id: 'noc', name: 'Noć, vikend ili praznik', note: 'Po dogovoru telefonom', add: 5000 },
];

export type Zone = { id: number; name: string; add: number; places: string[] };
// Zone se računaju od Rakovice.
export const ZONES: Zone[] = [
  { id: 1, name: 'Zona 1', add: 0, places: ['Rakovica', 'Čukarica', 'Voždovac', 'Savski venac'] },
  { id: 2, name: 'Zona 2', add: 1000, places: ['Vračar', 'Stari grad', 'Novi Beograd', 'Zvezdara', 'Palilula', 'Zemun', 'Surčin', 'Barajevo'] },
  { id: 3, name: 'Zona 3', add: 2500, places: ['Grocka', 'Sopot', 'Obrenovac', 'Lazarevac', 'Mladenovac'] },
];

export const din = (n: number) => n.toLocaleString('de-DE') + ' din';
/** "3.000 do 5.000 din" */
export const span = (a: number, b: number) => (a === b ? din(a) : `${a.toLocaleString('de-DE')} do ${din(b)}`);

export const lowestPrice = (c: Category) => {
  const priced = c.items.filter((i) => i.min > 0);
  return priced.length ? Math.max(MIN_JOB, Math.min(...priced.map((i) => i.min))) : 0;
};

export const FAQ = [
  {
    q: 'Da li se dolazak plaća posebno?',
    a: `U zoni 1 (Rakovica, Čukarica, Voždovac, Savski venac) dolazak je uračunat u cenu posla. Za udaljenije opštine dodaje se od ${din(1000)} do ${din(2500)}. Najmanja cena jedne intervencije je ${din(MIN_JOB)}.`,
  },
  {
    q: 'Da li je materijal uračunat u cenu?',
    a: 'Ne. Cene na sajtu su za rad. Delove možete kupiti sami ili ih majstor donosi, po ceni iz prodavnice. To se dogovara pre dolaska.',
  },
  {
    q: 'Da li radite noću i vikendom?',
    a: 'Da, hitne intervencije su moguće i noću, vikendom i praznikom, po dogovoru telefonom.',
  },
  {
    q: 'Kako da pošaljem sliku kvara?',
    a: 'Uslikajte mesto kvara i pošaljite sliku ili kratak snimak na Viber, na broj 064 130 3308. Tako majstor unapred zna koje delove i alat da ponese.',
  },
  {
    q: 'Koje delove Beograda pokrivate?',
    a: 'Ceo Beograd, od Rakovice do Zemuna, Grocke i Obrenovca. Cena dolaska zavisi od zone.',
  },
  {
    q: 'Radite li i veće poslove za zgrade?',
    a: 'Da. Zamena vertikala, glavnih ventila većih prečnika i cevi do objekta radi se po dogovoru, posle pregleda na licu mesta.',
  },
];
