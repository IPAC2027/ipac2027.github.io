export interface Exhibitor {
  id: string;
  name: string;
  logo: string;
  website?: string;
  description: string;
  category: string;
  /** 'sponsor' = sponsorship without a booth (e.g. conference bag sponsor) */
  tier: 'diamond' | 'platinum' | 'gold' | 'sponsor';
  contact?: {
    email?: string;
    phone?: string;
  };
  booth?: string;
  featured?: boolean;
}

// Exhibitors and Industry Partners
export const exhibitors: Exhibitor[] = [
  // Diamond Tier
  {
    id: "diamond-1",
    name: "COSYLAB",
    logo: "/images/logos/exhibitors/diamond/cosylab.png",
    website: "https://cosylab.com/",
    description: "",
    category: "Industry Partner",
    tier: "diamond",
    booth: "A7",
    featured: true
  },
   {
    id: "diamond-2",
    name: "ICEX, SPAIN TRADE and INVESTMENT, E.P.E.",
    logo: "/images/logos/exhibitors/diamond/icex.png",
    website: "https://www.icex.es/",
    description: "",
    category: "Industry Partner",
    tier: "diamond",
    booth: "A6",
    featured: true
  },
  {
    id: "diamond-3",
    name: "CERN COURIER",
    logo: "/images/logos/exhibitors/diamond/CERNCourier.jpg",
    website: "https://cerncourier.com",
    description: "",
    category: "Industry Partner",
    tier: "diamond",
    booth: "A8",
    featured: true
  },
  
  // Platinum Tier
  {
    id: "platinum-01",
    name: "INSTRUMENTATION TECHNOLOGIES",
    logo: "/images/logos/exhibitors/platinum/Instrumentation_tech.png",
    website: "https://www.i-tech.si/",
    description: "",
    category: "Industry Partner",
    tier: "platinum",
    booth: "B20",
    featured: true
  },
   {
    id: "platinum-02",
    name: "SIGMAPHI",
    logo: "/images/logos/exhibitors/platinum/SigmaPhi.png",
    website: "https://www.sigmaphi.com/",
    description: "",
    category: "Industry Partner",
    tier: "platinum",
    booth: "B15",
    featured: true
  },
  {
    id: "platinum-03",
    name: "SAES Getters SpA",
    logo: "/images/logos/exhibitors/platinum/SAES_Getters.png",
    website: "https://www.saesgetters.com/",
    description: "",
    category: "Industry Partner",
    tier: "platinum",
    booth: "B10",
    featured: true
  },
  {
    id: "platinum-04",
    name: "Ridgway Machines Ltd",
    logo: "/images/logos/exhibitors/platinum/Ridgeway.png",
    website: "https://www.ridgwayeng.com/",
    description: "",
    category: "Industry Partner",
    tier: "platinum",
    booth: "B14",
    featured: true
  },
  {
    id: "platinum-05",
    name: "ELS Instruments",
    logo: "/images/logos/exhibitors/platinum/ELS_instruments.png",
    website: "https://www.els-instruments.com/",
    description: "",
    category: "Industry Partner",
    tier: "platinum",
    booth: "B13",
    featured: true
  },
   {
    id: "platinum-06",
    name: "JEMA Energy",
    logo: "/images/logos/exhibitors/platinum/jema.jpg",
    website: "https://www.jemaenergy.com/en/",
    description: "",
    category: "Industry Partner",
    tier: "platinum",
    booth: "B16",
    featured: true
  },
  {
    id: "platinum-07",
    name: "ZANON Research & Innovation",
    logo: "/images/logos/exhibitors/platinum/zanon.jpg",
    website: "https://www.zanonresearch.com/",
    description: "",
    category: "Industry Partner",
    tier: "platinum",
    booth: "B8",
    featured: true
  },
  {
    id: "platinum-08",
    name: "The Korean Pavilion",
    logo: "/images/logos/exhibitors/platinum/kafat.png",
    website: "https://www.kafat.org/eng/",
    description: "",
    category: "Industry Partner",
    tier: "platinum",
    booth: "B6",
    featured: true
  },
   {
    id: "platinum-09",
    name: "Electron Ion Collider (EIC)",
    logo: "/images/logos/exhibitors/platinum/eic.png",
    website: "https://www.bnl.gov/eic/",
    description: "",
    category: "Industry Partner",
    tier: "platinum",
    booth: "B9",
    featured: true
  },
  
  // Gold Tier
  {
    id: "gold-001",
    name: "Dimtel, Inc.",
    logo: "/images/logos/exhibitors/gold/dimtel.jpg",
    website: "https://www.dimtel.com/",
    description: "Lanyard Sponsor",
    category: "Industry Partner",
    tier: "gold",
    booth: "C11",
    featured: true
  },
  {
    id: "gold-002",
    name: "Tesla Group",
    logo: "/images/logos/exhibitors/gold/TESLA_logo.jpg",
    website: "http://www.tesla.co.uk",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C28",
    featured: true
  },
  {
    id: "gold-003",
    name: "Dean Technology, Inc.",
    logo: "/images/logos/exhibitors/gold/Dean-Logo.png",
    website: "https://www.deantechnology.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C51",
    featured: true
  },
  {
    id: "gold-004",
    name: "DANFYSIK A/S",
    logo: "/images/logos/exhibitors/gold/Danfysik.png",
    website: "https://www.danfysik.com/en/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C27",
    featured: true
  },
   {
    id: "gold-005",
    name: "Diversified Technologies, Inc.",
    logo: "/images/logos/exhibitors/gold/Diversified_tech.png",
    website: "https://divtecs.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C44",
    featured: true
  },
  {
    id: "gold-006",
    name: "Canon Electron Tubes & Devices",
    logo: "/images/logos/exhibitors/gold/canon.png",
    website: "https://etd.canon/en/index.html",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C6",
    featured: true
  },
  {
    id: "gold-007",
    name: "Microwave Techniques LLC",
    logo: "/images/logos/exhibitors/gold/microwave_tech_llc.png",
    website: "https://www.microwavetechniques.com/",
    description: "Conference Bag Sponsor",
    category: "Industry Partner",
    tier: "gold",
    booth: "C33",
    featured: true
  },
  {
    id: "gold-008",
    name: "SYES",
    logo: "/images/logos/exhibitors/gold/syes.png",
    website: "https://syes.eu/scientific/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C14",
    featured: true
  },
  {
    id: "gold-009",
    name: "UHV Design",
    logo: "/images/logos/exhibitors/gold/uhv_design.png",
    website: "https://www.uhvdesign.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C9",
    featured: true
  },
  {
    id: "gold-010",
    name: "Technix High Voltage",
    logo: "/images/logos/exhibitors/gold/Technix.png",
    website: "https://technix-hv.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C19",
    featured: true
  },
   {
    id: "gold-011",
    name: "Agilent Technologies",
    logo: "/images/logos/exhibitors/gold/Agilent.png",
    website: "https://www.agilent.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C8",
    featured: true
  },
  {  
    id: "gold-012",
    name: "R&K Company Limited",
    logo: "/images/logos/exhibitors/gold/RK_microwave.png",
    website: "https://rk-microwave.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C42",
    featured: true
  },
  {  
    id: "gold-013",
    name: "Buckley Systems Ltd",
    logo: "/images/logos/exhibitors/gold/buckley.png",
    website: "https://www.buckleysystems.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C20",
    featured: true
  },
  {  
    id: "gold-014",
    name: "RTC Engineering (Revol TT Consulting)",
    logo: "/images/logos/exhibitors/gold/RTC_engineering.png",
    website: "https://www.rtc-engineering.com/",
    description: "Leaflet Insert Sponsor",
    category: "Industry Partner",
    tier: "gold",
    booth: "C102",
    featured: true
  },
  {  
    id: "gold-015",
    name: "Avalanche Energy",
    logo: "/images/logos/exhibitors/gold/avalanche-white.png",
    website: "https://www.avalanchefusion.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C29",
    featured: true
  },
  {  
    id: "gold-016",
    name: "AFT microwave GmbH",
    logo: "/images/logos/exhibitors/gold/AFT_microwave.png",
    website: "https://www.aft-microwave.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C57",
    featured: true
  },
  {  
    id: "gold-017",
    name: "VadaTech Inc.",
    logo: "/images/logos/exhibitors/gold/vadatech.png",
    website: "https://www.vadatech.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C31",
    featured: true
  },
  {  
    id: "gold-018",
    name: "TDK Lambda Americas",
    logo: "/images/logos/exhibitors/gold/TDK_Lambda.png",
    website: "https://www.us.lambda.tdk.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C52",
    featured: true
  },
  {  
    id: "gold-019",
    name: "DB Elettronica Telecomunicazioni SPA - Science Division",
    logo: "/images/logos/exhibitors/gold/DB_Elettronica.png",
    website: "http://db-science.com",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C24",
    featured: true
  },
  {  
    id: "gold-020",
    name: "Suzhou Bama Superconductor Technology Co., Ltd.",
    logo: "/images/logos/exhibitors/gold/bama.png",
    website: "https://www.bama-supercon.com/enindex.asp",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C60",
    featured: true
  },
  {  
    id: "gold-021",
    name: "Stangenes Industries, Inc.",
    logo: "/images/logos/exhibitors/gold/stangenes.png",
    website: "https://stangenes.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C67",
    featured: true
  },
  {  
    id: "gold-022",
    name: "Shanghai Kelin Technology Development Co., Ltd.",
    logo: "/images/logos/exhibitors/gold/kelin.jpg",
    website: "https://www.chnkelin.com/",
    description: "Conference Bag Sponsor",
    category: "Industry Partner",
    tier: "gold",
    booth: "C55",
    featured: true
  },
   {  
    id: "gold-023",
    name: "Kyma S.p.A",
    logo: "/images/logos/exhibitors/gold/kyma.png",
    website: "https://kyma-undulators.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C50",
    featured: true
  },
  {  
    id: "gold-024",
    name: "GMW Associates",
    logo: "/images/logos/exhibitors/gold/gmw.png",
    website: "https://gmw.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C81",
    featured: true
  },
  {  
    id: "gold-025",
    name: "Cryoelectra GmbH",
    logo: "/images/logos/exhibitors/gold/cryoelectra.jpeg",
    website: "https://cryoelectra.eu/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C61",
    featured: true
  },
  {  
    id: "gold-026",
    name: "ScienceWorks Co., Ltd.",
    logo: "/images/logos/exhibitors/gold/scienceworks.png",
    website: "https://scienceworks.kr/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C90",
    featured: true
  },
   {  
    id: "gold-027",
    name: "Pearson Electronics, Inc.",
    logo: "/images/logos/exhibitors/gold/pearson.png",
    website: "https://www.pearsonelectronics.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C15",
    featured: true
  },
  {  
    id: "gold-028",
    name: "LUVATA",
    logo: "/images/logos/exhibitors/gold/luvata.jpg",
    website: "https://www.luvata.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C10",
    featured: true
  },
    {  
    id: "gold-029",
    name: "HECHAO MANUFACTURING (ZHONGSHAN) TECHNOLOGY",
    logo: "/images/logos/exhibitors/gold/hechao.png",
    website: "https://www.hechaozs.com",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C53",
    featured: true
  },
  {  
    id: "gold-030",
    name: "Wuxi Creative Technologies Co.,Ltd.",
    logo: "/images/logos/exhibitors/gold/wuxi.png",
    website: "http://wxchuangxin.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C34",
    featured: true
  },
  {  
    id: "gold-031",
    name: "JEMA sa",
    logo: "/images/logos/exhibitors/gold/jema_sa.jpg",
    website: "https://www.jema-power.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C30",
    featured: true
  },
  {  
    id: "gold-032",
    name: "RI Research Instruments GmbH",
    logo: "/images/logos/exhibitors/gold/ri.png",
    website: "https://research-instruments.de/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C59",
    featured: true
  },
    {  
    id: "gold-033",
    name: "CAYLAR",
    logo: "/images/logos/exhibitors/gold/caylar.png",
    website: "https://caylar.net/en/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C38",
    featured: true
  },
     {  
    id: "gold-034",
    name: "HVP High Voltage Products GmbH",
    logo: "/images/logos/exhibitors/gold/hvp.png",
    website: "https://www.hvproducts.de/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C84",
    featured: true
  },
  {  
    id: "gold-035",
    name: "Best Cyclotron Systems",
    logo: "/images/logos/exhibitors/gold/teambest.png",
    website: "https://www.teambest.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C16",
    featured: true
  },
  {  
    id: "gold-036",
    name: "D-Pace, Inc.",
    logo: "/images/logos/exhibitors/gold/dpace.png",
    website: "https://www.d-pace.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C22",
    featured: true
  },
    {  
    id: "gold-037",
    name: "RadiaSoft LLC",
    logo: "/images/logos/exhibitors/gold/radiasoft.png",
    website: "https://www.radiasoft.net/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C5",
    featured: true
  },
     {  
    id: "gold-038",
    name: "RadiaBeam Technologies, LLC",
    logo: "/images/logos/exhibitors/gold/radiabeam.png",
    website: "https://www.radiabeam.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C4",
    featured: true
  },
   {  
    id: "gold-039",
    name: "PARTZSCH Elektromotoren GmbH",
    logo: "/images/logos/exhibitors/gold/partzsch.png",
    website: "https://en.partzsch.de/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C93",
    featured: true
  },
    {  
    id: "gold-040",
    name: "SEF-Technologies",
    logo: "/images/logos/exhibitors/gold/SEF.jpg",
    website: "https://www.sef-technologies.com/en/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C12",
    featured: true
  },
  {  
    id: "gold-041",
    name: "Accelerator Science and Technology Applications",
    logo: "/images/logos/exhibitors/gold/ASTA.png",
    website: "https://www.sciencedirect.com/journal/accelerator-science-technology-and-applications",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C62",
    featured: true
  },
   {  
    id: "gold-042",
    name: "Physics World",
    logo: "/images/logos/exhibitors/gold/physicsworld.png",
    website: "https://physicsworld.com",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C32",
    featured: true
  },
   {  
    id: "gold-043",
    name: "SPINNER GmbH",
    logo: "/images/logos/exhibitors/gold/spinner.png",
    website: "https://www.spinner-group.com/en/home/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C13",
    featured: true
  },
     {  
    id: "gold-044",
    name: "NTG - Neue Technologien GmbH & Co. KG",
    logo: "/images/logos/exhibitors/gold/NTG.png",
    website: "https://www.ntg.de/en/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C21",
    featured: true
  },
  {  
    id: "gold-045",
    name: "Pantechnik",
    logo: "/images/logos/exhibitors/gold/pantechnik.jpg",
    website: "https://www.pantechnik.com/",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C87",
    featured: true
  },
  {  
    id: "gold-046",
    name: "Continental Electronics",
    logo: "/images/logos/exhibitors/gold/contelec.png",
    website: "https://www.contelec.com",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C7",
    featured: true
  },
   {  
    id: "gold-047",
    name: "RFHIC Corporation",
    logo: "/images/logos/exhibitors/gold/RFHIC.png",
    website: "https://www.rfhic.com",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C26",
    featured: true
  },
  {  
    id: "gold-048",
    name: "Solid Sealing Technology",
    logo: "/images/logos/exhibitors/gold/solidsealing.png",
    website: "https://www.solidsealing.com",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C99",
    featured: true
  },
    {  
    id: "gold-049",
    name: "Jiangsu ANDESUN Accelerator Co., Ltd",
    logo: "/images/logos/exhibitors/gold/andesun.png",
    website: "https://www.andesun.com/?_l=en",
    description: "",
    category: "Industry Partner",
    tier: "gold",
    booth: "C65",
    featured: true
  },

  // Sponsorship without Booth: sponsors who don't exhibit. Put the sponsored
  // item in `description` and leave out `booth`. Template:
  {
    id: "sponsor-01",
    name: "Shanghai MagWin Machinery Technology Co.,Ltd.",
    logo: "/images/logos/exhibitors/sponsor/magwin.png",
    website: "https://www.shmagwin.com/",
    description: "Conference Bag Sponsor",
    category: "Industry Partner",
    tier: "sponsor",
    featured: true
  },
    {
    id: "sponsor-02",
    name: "Xi‘an Superconducting Magnet Technologies Co., Ltd.",
    logo: "/images/logos/exhibitors/sponsor/xsmt.jpg",
    website: "https://en.c-xsmt.com/enct",
    description: "Conference Bag Sponsor",
    category: "Industry Partner",
    tier: "sponsor",
    featured: true
  },
];

// Helper functions
export const getExhibitorsByTier = (tier: Exhibitor['tier']) => {
  return exhibitors.filter(exhibitor => exhibitor.tier === tier);
};

export const getExhibitorsByCategory = (category: string) => {
  return exhibitors.filter(exhibitor => exhibitor.category === category);
};

export const getFeaturedExhibitors = () => {
  return exhibitors.filter(exhibitor => exhibitor.featured);
};

export const getExhibitorCategories = () => {
  return [...new Set(exhibitors.map(exhibitor => exhibitor.category))];
};