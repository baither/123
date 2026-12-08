export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export const NAV_ITEMS: NavItem[] = [
  { id: 'program', label: 'Naš program', href: '#program' },
  { id: 'nacela', label: 'Naša načela', href: '#nacela' },
  { id: 'projekti', label: 'Projekti', href: '#projekti' },
  { id: 'o-nama', label: 'O nama', href: '#o-nama' },
  { id: 'kontakt', label: 'Kontakt', href: '#kontakt' },
];

export interface BudgetItem {
  id: 'transparentnost' | 'digitalizacija' | 'mentalno-zdravlje';
  label: string;
  shortLabel: string;
  amount: number;
  amountFormatted: string;
  percentage: number;
  color: string;
  description: string;
}

export interface PolicyPillar {
  number: string;
  id: string;
  title: string;
  headline: string;
  points: string[];
  theme: 'light' | 'dark' | 'cream';
  relatedProjectId?: 'transparentnost' | 'digitalizacija' | 'mentalno-zdravlje';
}

export interface PrincipleItem {
  title: string;
  description: string;
  index: string;
}

export interface ProjectProposal {
  id: 'transparentnost' | 'digitalizacija' | 'mentalno-zdravlje';
  title: string;
  budget: string;
  summary: string;
  tag: string;
  objectives: string[];
  outcomes: string[];
  metrics: string[];
  timeline: { phase: string; period: string; focus: string }[];
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BUDGET_DATA: BudgetItem[] = [
  {
    id: 'transparentnost',
    label: 'Transparentnost javne potrošnje',
    shortLabel: 'Transparentnost',
    amount: 300000,
    amountFormatted: '300.000 KM',
    percentage: 30,
    color: '#142D48',
    description:
      'Razvoj otvorenog portala za praćenje javnih nabavki, budžetskih stavki i realizacije javnih projekata u realnom vremenu.',
  },
  {
    id: 'digitalizacija',
    label: 'Digitalizacija javnih usluga',
    shortLabel: 'Digitalizacija',
    amount: 400000,
    amountFormatted: '400.000 KM',
    percentage: 40,
    color: '#E9B938',
    description:
      'Digitalizacija najčešćih administrativnih postupaka, elektronsko podnošenje zahtjeva i smanjenje potrebe za fizičkim odlascima na šaltere.',
  },
  {
    id: 'mentalno-zdravlje',
    label: 'Dostupnija podrška mentalnom zdravlju',
    shortLabel: 'Mentalno zdravlje',
    amount: 300000,
    amountFormatted: '300.000 KM',
    percentage: 30,
    color: '#3B5978',
    description:
      'Mreža besplatnog i anonimnog psihološkog savjetovanja za mlade, jasne upute o postojećim uslugama i saradnja sa lokalnim zdravstvenim ustanovama.',
  },
];

export const POLICY_PILLARS: PolicyPillar[] = [
  {
    number: '01',
    id: 'program-01',
    title: 'TRANSPARENTNOST',
    headline: 'Javni novac nije ničija privatna stvar.',
    points: [
      'Transparentnije javne nabavke.',
      'Jednostavniji pristup podacima o javnoj potrošnji.',
      'Jasnije praćenje budžetskih projekata.',
      'Veća odgovornost institucija.',
    ],
    theme: 'light',
    relatedProjectId: 'transparentnost',
  },
  {
    number: '02',
    id: 'program-02',
    title: 'DIGITALIZACIJA',
    headline: 'Manje papira. Više vremena.',
    points: [
      'Digitalizacija administrativnih postupaka.',
      'Jednostavnije podnošenje zahtjeva.',
      'Manje nepotrebnih odlazaka na šaltere.',
      'Povezivanje javnih usluga gdje je to institucionalno moguće.',
    ],
    theme: 'dark',
    relatedProjectId: 'digitalizacija',
  },
  {
    number: '03',
    id: 'program-03',
    title: 'MENTALNO ZDRAVLJE',
    headline: 'Pomoć ne smije biti privilegija.',
    points: [
      'Bolja dostupnost psihološke podrške.',
      'Poseban fokus na mlade.',
      'Informisanje o postojećim uslugama.',
      'Saradnja sa stručnim i zdravstvenim institucijama.',
    ],
    theme: 'cream',
    relatedProjectId: 'mentalno-zdravlje',
  },
  {
    number: '04',
    id: 'program-04',
    title: 'PROFESIONALNA ADMINISTRACIJA',
    headline: 'Sposobnost prije poznanstva.',
    points: [
      'Zapošljavanje na osnovu kompetencija.',
      'Jasniji kriteriji za napredovanje.',
      'Odgovornost za rezultate.',
      'Profesionalnija javna uprava.',
    ],
    theme: 'dark',
  },
  {
    number: '05',
    id: 'program-05',
    title: 'PRILIKE ZA MLADE',
    headline: 'Budućnost se ne gradi odlaskom.',
    points: [
      'Povezivanje obrazovanja i tržišta rada.',
      'Podrška stručnom usavršavanju.',
      'Više prilika za praksu.',
      'Stvaranje uslova za ostanak mladih.',
    ],
    theme: 'light',
  },
];

export const PRINCIPLES: PrincipleItem[] = [
  {
    index: '01',
    title: 'Odgovornost',
    description: 'Javna funkcija znači javnu odgovornost.',
  },
  {
    index: '02',
    title: 'Transparentnost',
    description: 'Građani imaju pravo znati kako se troši njihov novac.',
  },
  {
    index: '03',
    title: 'Kompetentnost',
    description: 'Znanje i sposobnost moraju biti važniji od veza.',
  },
  {
    index: '04',
    title: 'Sloboda',
    description: 'Institucije trebaju štititi prava i slobode pojedinca.',
  },
  {
    index: '05',
    title: 'Jednake prilike',
    description: 'Svako treba imati poštenu šansu.',
  },
];

export const PROJECT_PROPOSALS: ProjectProposal[] = [
  {
    id: 'transparentnost',
    title: 'TRANSPARENTNOST',
    budget: '300.000 KM',
    tag: 'Prijedlog pilot-projekta',
    summary:
      'Koncept javne potrošnje sa pristupačnim budžetskim informacijama, pregledom ugovora i jasnim praćenjem realizacije projekata.',
    objectives: [
      'Uspostaviti jedinstveni javni preglednik budžetskih stavki i javnih nabavki u razumljivom formatu za građane.',
      'Omogućiti praćenje statusa kapitalnih i lokalnih projekata od raspisivanja tendera do završetka radova.',
      'Standardizirati objavu otvorenih podataka (open data) za odabrane pilot-institucije.',
    ],
    outcomes: [
      'Građani i novinari mogu u nekoliko klikova provjeriti gdje i kako se troši javni novac.',
      'Smanjen prostor za netransparentne anekse ugovora i kašnjenja bez obrazloženja.',
      'Veći nivo povjerenja kroz redovno i mjerljivo izvještavanje.',
    ],
    metrics: [
      'Procenat objavljenih ugovora i budžetskih stavki u mašinski čitljivom formatu (ilustrativni cilj: 90%+ u pilot-općinama).',
      'Prosječno vrijeme potrebno građaninu da pronađe informaciju o javnoj nabavci (ilustrativni cilj: ispod 60 sekundi).',
      'Broj aktivnih mjesečnih korisnika i preuzetih otvorenih skupova podataka.',
    ],
    timeline: [
      { phase: 'Faza 1', period: 'Mjesec 1 – 3', focus: 'Mapiranje podataka, pravni okvir i dizajn strukture otvorenih budžeta.' },
      { phase: 'Faza 2', period: 'Mjesec 4 – 7', focus: 'Razvoj web platforme, integracija podataka i testiranje sa građanima.' },
      { phase: 'Faza 3', period: 'Mjesec 8 – 10', focus: 'Javno lansiranje pilot-portala za odabrane institucije.' },
      { phase: 'Faza 4', period: 'Mjesec 11 – 12', focus: 'Evaluacija korištenja, korekcije i izvještaj o rezultatima.' },
    ],
  },
  {
    id: 'digitalizacija',
    title: 'DIGITALIZACIJA',
    budget: '400.000 KM',
    tag: 'Prijedlog pilot-projekta',
    summary:
      'Koncept za jednostavniji digitalni pristup odabranim javnim uslugama, bez nepotrebnih odlazaka na šaltere i dupliranja dokumenata.',
    objectives: [
      'Digitalizirati 5 do 8 najčešćih administrativnih zahtjeva koje građani i mali biznisi podnose na lokalnom nivou.',
      'Omogućiti jasno praćenje statusa predmeta putem interneta uz jasne rokove rješavanja.',
      'Povezati postojeće registre tamo gdje to dozvoljavaju važeće nadležnosti kako građani ne bi donosili iste potvrde više puta.',
    ],
    outcomes: [
      'Znatno kraće vrijeme čekanja i manje fizičkih dolazaka na šaltere.',
      'Manje administrativnih grešaka zahvaljujući vođenim digitalnim obrascima.',
      'Brža i predvidljivija obrada zahtjeva za građane i privredu.',
    ],
    metrics: [
      'Vrijeme obrade zahtjeva prije i poslije digitalizacije (ilustrativni cilj: skraćenje za 40–50%).',
      'Udio zahtjeva podnesenih elektronskim putem u odnosu na šalterske prijave.',
      'Ocjena zadovoljstva korisnika jednostavnošću procesa.',
    ],
    timeline: [
      { phase: 'Faza 1', period: 'Mjesec 1 – 3', focus: 'Analiza najopterećenijih šaltera i odabir prioritetnih usluga.' },
      { phase: 'Faza 2', period: 'Mjesec 4 – 8', focus: 'Razvoj digitalnih obrazaca, sigurnosna provjera i obuka službenika.' },
      { phase: 'Faza 3', period: 'Mjesec 9 – 10', focus: 'Pilot-primjena u partnerskim službama uz podršku korisnicima.' },
      { phase: 'Faza 4', period: 'Mjesec 11 – 12', focus: 'Mjerenje uštede vremena i priprema za širenje na druge usluge.' },
    ],
  },
  {
    id: 'mentalno-zdravlje',
    title: 'MENTALNO ZDRAVLJE',
    budget: '300.000 KM',
    tag: 'Prijedlog pilot-projekta',
    summary:
      'Koncept za bolju dostupnost psihološke podrške, sa posebnim fokusom na mlade, jasne informacije i saradnju sa zdravstvenim ustanovama.',
    objectives: [
      'Uspostaviti pristupačnu tačku za prve konsultacije i usmjeravanje mladih ka stručnoj psihološkoj pomoći.',
      'Kreirati jasan, provjeren pregled postojećih javnih i besplatnih servisa mentalnog zdravlja na jednom mjestu.',
      'Ojačati saradnju između škola, fakulteta, centara za mentalno zdravlje i licenciranih stručnjaka.',
    ],
    outcomes: [
      'Smanjenje stigme i brži dolazak do prve stručne podrške bez finansijskih prepreka.',
      'Bolja informisanost mladih i roditelja o tome kome i kako se mogu obratiti.',
      'Rasterećenje hitnih službi kroz pravovremenu prevenciju i savjetovanje.',
    ],
    metrics: [
      'Prosječno vrijeme čekanja na prvi razgovor sa stručnjakom (ilustrativni cilj: do 7 dana).',
      'Broj održanih individualnih i grupnih savjetodavnih sesija u okviru pilot-godine.',
      'Geografska i starosna pokrivenost korisnika programa.',
    ],
    timeline: [
      { phase: 'Faza 1', period: 'Mjesec 1 – 2', focus: 'Mapiranje postojećih ustanova i potpisivanje protokola o saradnji.' },
      { phase: 'Faza 2', period: 'Mjesec 3 – 5', focus: 'Angažman stručnog tima i pokretanje informativnog vodiča.' },
      { phase: 'Faza 3', period: 'Mjesec 6 – 10', focus: 'Pružanje besplatnih termina podrške i radionica u zajednici.' },
      { phase: 'Faza 4', period: 'Mjesec 11 – 12', focus: 'Stručna evaluacija efekata i preporuke za dugoročno finansiranje.' },
    ],
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Šta je pokret JASNO i da li je ovo stvarna politička stranka?',
    answer:
      'JASNO je fiktivni građanski reformski pokret kreiran kao vizualna i konceptualna demonstracija modernog pristupa javnim politikama u Bosni i Hercegovini. Svi prijedlozi, budžeti i kontakti na ovoj stranici služe kao ilustrativan primjer.',
  },
  {
    id: 'faq-2',
    question: 'Da li je budžet od 1.000.000 KM postojeći državni budžet?',
    answer:
      'Ne. Budžet od 1.000.000 KM predstavlja isključivo prijedlog jednogodišnjeg pilot-programa (300.000 KM za transparentnost, 400.000 KM za digitalizaciju i 300.000 KM za podršku mentalnom zdravlju). Svi iznosi i ciljevi su ilustrativni prijedlozi.',
  },
  {
    id: 'faq-3',
    question: 'Kako se uvažavaju ustavne i administrativne nadležnosti u BiH?',
    answer:
      'Svaki prijedlog u programu JASNO polazi od realnog ustavnog uređenja Bosne i Hercegovine. Implementacija pojedinih mjera zavisi od nadležnosti općina, kantona, entiteta i državnog nivoa, te se fokusira na korake koji su provodivi kroz saradnju nadležnih institucija.',
  },
  {
    id: 'faq-4',
    question: 'Zašto je fokus stavljen baš na ova tri pilot-prioriteta?',
    answer:
      'Zato što su to oblasti u kojima građani najbrže mogu osjetiti stvarnu promjenu: uvid u to kako se troši javni novac, ušteda vremena kroz manje birokratije i dostupna briga za mentalno zdravlje mladih.',
  },
];
