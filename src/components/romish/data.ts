/* Central data file. Every entry is sourced from public profiles and pages.
   Source notes are kept inline so nothing on the site is unverifiable. */

export const SOURCES = {
  instagram: "https://www.instagram.com/romishsaleem19/",
  tiktok: "https://www.tiktok.com/@romishsaleem19",
  facebook: "https://www.facebook.com/romish.saleem.1/",
  linkedin: "https://pk.linkedin.com/in/romish-saleem-73b877155",
  bukhariSite: "https://bukharienterprises.com",
  sublimeFacebook: "https://www.facebook.com/sublimegc",
};

export const PROFILE_STATS = [
  { value: "136.6K", label: "TikTok followers", source: "tiktok.com/@romishsaleem19" },
  { value: "7.9M", label: "TikTok likes", source: "tiktok.com/@romishsaleem19" },
  { value: "42.2K", label: "Instagram followers", source: "instagram.com/romishsaleem19" },
  { value: "29K", label: "Facebook followers", source: "facebook.com/romish.saleem.1" },
];

export const PROFILE_FACTS = [
  { k: "Base", v: "Abbottabad District, Khyber Pakhtunkhwa, Pakistan" },
  { k: "Studies", v: "Development Studies, COMSATS University Islamabad" },
  { k: "Described as", v: "Gold Medalist, MS Scholar, public speaker" },
  { k: "Fields", v: "Minerals, trade, technology, public service" },
];

export const MARQUEE_ITEMS = [
  "Sublime Minerals",
  "Bukhari Enterprises",
  "DOS Enterprises",
  "PPP Women's Wing Abbottabad",
  "Hajira Hamza Foundation",
  "Abbottabad Sweet Home",
  "The Orphanage",
];

export const VENTURES = [
  {
    index: "01",
    name: "Sublime Minerals",
    role: "Assistant Managing Director",
    since: "Jan 2024 · present",
    line: "Phosphate mines and quarries, Abbottabad 22010, Pakistan.",
    body: "Sublime Minerals is a phosphate mines and quarries company based in Abbottabad, Khyber Pakhtunkhwa. Its public page lists the company office in Abbottabad 22010 and the fields it works in. Romish Saleem has served as Assistant Managing Director since January 2024, according to her verified LinkedIn profile.",
    tags: ["Phosphate", "Mines and quarries", "Abbottabad 22010"],
    publicLine: "+92 992 383491",
    publicLineNote: "Company line listed on its public page",
    images: [
      { src: "/assets/mineral-raw.jpg", fig: "FIG. 01 · Raw crystal in host matrix, field photograph" },
      { src: "/assets/mineral-ore.jpg", fig: "FIG. 02 · Phosphate grade ore, close register" },
      { src: "/assets/mineral-quartz-dark.jpg", fig: "FIG. 03 · Quartz cluster, specimen register" },
    ],
    sourceNote: "Source: verified LinkedIn profile and the company's public page.",
  },
  {
    index: "02",
    name: "Bukhari Enterprises",
    role: "Chief Executive Officer",
    since: "2024 · present",
    line: "Technology, trade, trust. Internet, cable and import export.",
    body: "Bukhari Enterprises runs fiber internet networks, digital cable TV and global import export operations from Pakistan. The company's own site reports 31 years in the field, a 65 member team and partnerships across 12 countries. Romish Saleem took charge as Chief Executive Officer in 2024, according to her verified LinkedIn profile.",
    tags: ["Fiber internet", "Digital cable", "Import export"],
    site: { url: "https://bukharienterprises.com", label: "bukharienterprises.com" },
    email: "info@bukharienterprises.com",
    phone: "+92 311 1111550",
    companyStats: [
      { value: "31", label: "Years in the field" },
      { value: "65", label: "Team members" },
      { value: "12", label: "Countries reached" },
      { value: "98%", label: "Reported satisfaction" },
    ],
    sourceNote: "Source: bukharienterprises.com and verified LinkedIn profile.",
  },
  {
    index: "03",
    name: "DOS Enterprises",
    role: "Founder and CEO",
    since: "Daughter of Soil",
    line: "Her own house. Corporate, minerals and agricultural work.",
    body: "DOS Enterprises, Daughter of Soil, is Romish Saleem's own venture. Public profiles describe her contributions across the corporate, minerals and agricultural sectors, and her own bio lists the company first: Founder and CEO, Daughter of Soil.",
    tags: ["Daughter of Soil", "Founded and led"],
    sourceNote: "Source: verified Instagram and TikTok bios, public profile posts.",
  },
] as const;

export const SERVICE_ROWS = [
  {
    index: "01",
    title: "PPP Women's Wing, District Abbottabad",
    role: "General Secretary",
    note: "Public posts place her speaking on women empowerment and youth development at events across the district.",
  },
  {
    index: "02",
    title: "Hajira Hamza Foundation",
    role: "Welfare and community work",
    note: "Named alongside her public service record in posts covering her social welfare work.",
  },
  {
    index: "03",
    title: "The Orphanage",
    role: "Welfare involvement",
    note: "Listed with her community and welfare engagements in public posts.",
  },
  {
    index: "04",
    title: "Abbottabad Sweet Home",
    role: "Executive Body member",
    note: "Public posts name her as part of the Executive Body alongside PPP Women's Wing office bearers.",
  },
];

export const CONNECT_LINES = [
  { k: "Sublime Minerals", v: "+92 992 383491", note: "Public company line", type: "phone" as const },
  { k: "Bukhari Enterprises", v: "info@bukharienterprises.com", note: "Official site mailbox", type: "email" as const },
  { k: "Bukhari Enterprises", v: "+92 311 1111550", note: "Official site line", type: "phone" as const },
  { k: "Instagram", v: "@romishsaleem19", note: "Bio states: PR, collabs, DM", type: "link" as const, href: SOURCES.instagram },
  { k: "TikTok", v: "@romishsaleem19", note: "136.6K followers", type: "link" as const, href: SOURCES.tiktok },
  { k: "Facebook", v: "Romish Saleem", note: "29K followers", type: "link" as const, href: SOURCES.facebook },
  { k: "LinkedIn", v: "romish-saleem-73b877155", note: "Verified profile", type: "link" as const, href: SOURCES.linkedin },
];
