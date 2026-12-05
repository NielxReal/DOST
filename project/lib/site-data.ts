export const navLinks = [
  { label: 'Home', href: '#top' },
  { label: 'About', href: '#about' },
  { label: 'Programs', href: '#programs' },
  { label: 'Agencies', href: '#agencies' },
  { label: 'News', href: '#news' },
  { label: 'Contact', href: '#contact' },
]

export type Program = {
  id: string
  title: string
  short: string
  description: string
  audience: string
  keywords: string[]
}

export const programs: Program[] = [
  {
    id: 'scholarships',
    title: 'S&T Scholarships',
    short: 'DOST-SEI',
    description:
      'Undergraduate and graduate scholarships for talented Filipino students pursuing degrees in science, technology, engineering, and mathematics.',
    audience: 'Students',
    keywords: ['scholarship', 'student', 'college', 'sei', 'stem', 'allowance', 'exam'],
  },
  {
    id: 'setup',
    title: 'SETUP',
    short: 'Small Enterprise Technology Upgrading Program',
    description:
      'Helps micro, small, and medium enterprises adopt better technologies through equipment assistance, training, and consultancy.',
    audience: 'MSMEs',
    keywords: ['business', 'msme', 'enterprise', 'equipment', 'setup', 'entrepreneur'],
  },
  {
    id: 'gia',
    title: 'Grants-in-Aid',
    short: 'Research funding',
    description:
      'Funds research and development projects of universities, institutions, and researchers that address national priorities.',
    audience: 'Researchers',
    keywords: ['grant', 'research', 'funding', 'r&d', 'proposal', 'university'],
  },
  {
    id: 'balik',
    title: 'Balik Scientist Program',
    short: 'Return of Filipino experts',
    description:
      'Encourages Filipino scientists and technologists abroad to come home and share their expertise with local institutions.',
    audience: 'Scientists abroad',
    keywords: ['balik', 'scientist', 'abroad', 'expert', 'ofw', 'return'],
  },
  {
    id: 'cest',
    title: 'CEST',
    short: 'Community Empowerment thru Science & Technology',
    description:
      'Brings science-based solutions on health, livelihood, education, and disaster resilience to underserved communities.',
    audience: 'Communities',
    keywords: ['community', 'livelihood', 'barangay', 'cest', 'rural', 'disaster'],
  },
  {
    id: 'testing',
    title: 'Testing & Calibration',
    short: 'Regional Standards and Testing Laboratories',
    description:
      'Accredited laboratory services for food, water, materials, and equipment calibration to help products meet quality standards.',
    audience: 'Industry & public',
    keywords: ['laboratory', 'testing', 'calibration', 'water', 'food', 'quality', 'rstl'],
  },
]

export type Agency = {
  acronym: string
  name: string
  focus: string
}

export type AgencyGroup = {
  id: string
  label: string
  agencies: Agency[]
}

export const agencyGroups: AgencyGroup[] = [
  {
    id: 'service',
    label: 'S&T Service Institutes',
    agencies: [
      {
        acronym: 'PAGASA',
        name: 'Philippine Atmospheric, Geophysical and Astronomical Services Administration',
        focus: 'Weather forecasts, typhoon warnings, and climate information',
      },
      {
        acronym: 'PHIVOLCS',
        name: 'Philippine Institute of Volcanology and Seismology',
        focus: 'Earthquake, volcano, and tsunami monitoring and warnings',
      },
      {
        acronym: 'SEI',
        name: 'Science Education Institute',
        focus: 'Science scholarships and S&T education programs',
      },
      {
        acronym: 'STII',
        name: 'Science and Technology Information Institute',
        focus: 'S&T information, libraries, and public communication',
      },
      {
        acronym: 'PSHSS',
        name: 'Philippine Science High School System',
        focus: 'Specialized secondary education in science and math',
      },
      {
        acronym: 'TAPI',
        name: 'Technology Application and Promotion Institute',
        focus: 'Commercialization and protection of Filipino inventions',
      },
    ],
  },
  {
    id: 'rnd',
    label: 'Research & Development Institutes',
    agencies: [
      {
        acronym: 'ASTI',
        name: 'Advanced Science and Technology Institute',
        focus: 'ICT, electronics, and data science research',
      },
      {
        acronym: 'FNRI',
        name: 'Food and Nutrition Research Institute',
        focus: 'Food and nutrition research and national surveys',
      },
      {
        acronym: 'FPRDI',
        name: 'Forest Products Research and Development Institute',
        focus: 'Wood, bamboo, and forest-based product research',
      },
      {
        acronym: 'ITDI',
        name: 'Industrial Technology Development Institute',
        focus: 'Industrial technologies and national metrology',
      },
      {
        acronym: 'MIRDC',
        name: 'Metals Industry Research and Development Center',
        focus: 'Metals, engineering, and manufacturing support',
      },
      {
        acronym: 'PNRI',
        name: 'Philippine Nuclear Research Institute',
        focus: 'Peaceful uses of nuclear science and radiation safety',
      },
      {
        acronym: 'PTRI',
        name: 'Philippine Textile Research Institute',
        focus: 'Natural fibers and textile innovation',
      },
    ],
  },
  {
    id: 'councils',
    label: 'Sectoral Planning Councils',
    agencies: [
      {
        acronym: 'PCAARRD',
        name: 'Philippine Council for Agriculture, Aquatic and Natural Resources Research and Development',
        focus: 'Agriculture, fisheries, and natural resources R&D',
      },
      {
        acronym: 'PCHRD',
        name: 'Philippine Council for Health Research and Development',
        focus: 'Health research and development',
      },
      {
        acronym: 'PCIEERD',
        name: 'Philippine Council for Industry, Energy and Emerging Technology Research and Development',
        focus: 'Industry, energy, and emerging technology R&D',
      },
    ],
  },
  {
    id: 'advisory',
    label: 'Collegial & Advisory Bodies',
    agencies: [
      {
        acronym: 'NAST PHL',
        name: 'National Academy of Science and Technology',
        focus: 'Recognizes outstanding scientists and advises government',
      },
      {
        acronym: 'NRCP',
        name: 'National Research Council of the Philippines',
        focus: 'Basic research and a national network of researchers',
      },
    ],
  },
]

export const milestones = [
  {
    year: '1958',
    title: 'National Science Development Board',
    text: 'The Science Act of 1958 (RA 2067) creates the NSDB to coordinate science and technology in the country.',
  },
  {
    year: '1981',
    title: 'National Science and Technology Authority',
    text: 'The NSDB is reorganized into the NSTA, with a broader policy and implementation role.',
  },
  {
    year: '1987',
    title: 'Department of Science and Technology',
    text: 'Executive Order No. 128 elevates the agency to a full department with Cabinet-level representation.',
  },
]

export const newsItems = [
  {
    category: 'Scholarships',
    date: 'March 2, 2026',
    title: 'Applications open for the S&T undergraduate scholarship exam',
    excerpt:
      'Graduating senior high school students in STEM and other strands may now apply for the annual scholarship qualifying examination.',
    image: '/images/news-scholars.png',
    alt: 'Students looking at a robotics project at a science exhibit',
  },
  {
    category: 'Disaster Resilience',
    date: 'February 24, 2026',
    title: 'New radar station strengthens early warning in Eastern Visayas',
    excerpt:
      'The additional Doppler radar improves rainfall and typhoon monitoring for communities along the Pacific seaboard.',
    image: '/images/news-weather.png',
    alt: 'Weather radar dome on a green hill under storm clouds',
  },
  {
    category: 'MSMEs',
    date: 'February 15, 2026',
    title: 'Local food processors upgrade equipment through SETUP',
    excerpt:
      'Small enterprises in the region report higher output and better product quality after adopting new packaging technology.',
    image: '/images/news-msme.png',
    alt: 'Worker operating stainless steel food packaging equipment',
  },
]

export const faqs = [
  {
    q: 'Who can apply for a DOST scholarship?',
    a: 'Filipino students with good academic standing who plan to take a priority S&T course may take the qualifying exam. Requirements and income criteria are announced by DOST-SEI each year.',
  },
  {
    q: 'How do small businesses avail of SETUP?',
    a: 'Interested MSMEs may visit or contact the DOST Provincial S&T Office in their area. Staff will assess the business needs and help prepare a project proposal.',
  },
  {
    q: 'Where can I get official weather and earthquake updates?',
    a: 'Weather bulletins are issued by DOST-PAGASA, while earthquake and volcano advisories come from DOST-PHIVOLCS. Always rely on their official channels during emergencies.',
  },
  {
    q: 'Can I request laboratory testing as a private individual?',
    a: 'Yes. Regional Standards and Testing Laboratories accept samples from individuals and companies. Fees and turnaround times depend on the test requested.',
  },
]
