// Arul Health channel analysis — org data
// Sourced from ProPublica Nonprofit Explorer, GuideStar, Charity Navigator,
// org websites, and internal outreach tracker. Last verified: 2026-05-25.

export const ORGS = [
  // ============== Boston MA ==============
  {
    id: 1,
    name: "Christopher's Haven",
    ein: "04-3582395",
    city: "Boston",
    state: "MA",
    region: "Boston Area",
    focus: "Pediatric cancer family housing",
    population: "Pediatric",
    fy: "FY2024",
    revenue: 694891,
    expenses: 1024525,
    netAssets: 870800,
    contributionsPct: 76.7,
    reach: 120,
    reachNote: "~7-9 family apartments at One Emerson Place near MGH for Children; capacity-bound.",
    hospitalTie: "MGH for Children",
    leadership: "Susan Kagan (Executive Director), Glennys Acosta (Family Manager)",
    status: "Met 5/14/2026",
    engagement: 5,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/43582395" },
      { label: "Charity Navigator", url: "https://www.charitynavigator.org/ein/043582395" }
    ],
    // Scoring 1-3 each
    scoring: {
      insights: 1, marketDev: 1, partnerships: 2, advocacy: 2, culture: 3, trust: 3,
      geo: 3, disease: 3, peerModel: 1, distribution: 1, velocity: 3
    },
    rationale: "Strong cultural fit + met; tiny reach (capacity-bound) limits scale."
  },
  {
    id: 2,
    name: "The Boston House",
    ein: "04-2627411",
    city: "Boston",
    state: "MA",
    region: "Boston Area",
    focus: "Pediatric cancer family housing (DFCI/BCH)",
    population: "Pediatric",
    fy: "FY2024",
    revenue: 1874694,
    expenses: 1080788,
    netAssets: 7469412,
    reach: 350,
    reachNote: "22 families/night capacity (13 BMT studios + 9 standard) × multi-month stays. Legal entity may be 'Children's Oncology Services of MA'.",
    hospitalTie: "DFCI / BCH / Jimmy Fund",
    leadership: "Dawn Emerman (Co-Executive Director)",
    status: "Met 5/19/2026",
    engagement: 5,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/42627411" },
      { label: "GuideStar", url: "https://www.guidestar.org/profile/04-2627411" },
      { label: "Org site", url: "https://www.thebostonhouse.org/" }
    ],
    scoring: {
      insights: 2, marketDev: 2, partnerships: 3, advocacy: 2, culture: 3, trust: 3,
      geo: 3, disease: 3, peerModel: 2, distribution: 2, velocity: 3
    },
    rationale: "DFCI/BCH tie + 40-year credibility = high trust; strong distribution potential."
  },
  {
    id: 3,
    name: "Lucy's Love Bus",
    ein: "20-4036256",
    city: "Amesbury",
    state: "MA",
    region: "Boston Area",
    focus: "Pediatric integrative therapy",
    population: "Pediatric + caregivers",
    fy: "FY2023",
    revenue: 728128,
    expenses: 703179,
    netAssets: 885477,
    reach: 250,
    reachNote: "6 staff; $187K in grants distributed FY24 (~$750/family avg); 20-yr operating history.",
    hospitalTie: "Works via families (no primary hospital tie)",
    leadership: "Jackie Walker (ED), Colleen Tierney (Caregivers Program Manager)",
    status: "Met 4/28/2026",
    engagement: 5,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "Cause IQ 990", url: "https://www.causeiq.com/organizations/lucys-love-bus-charitable-trust,204036256/" },
      { label: "Charity Navigator", url: "https://www.charitynavigator.org/ein/204036256" }
    ],
    scoring: {
      insights: 1, marketDev: 1, partnerships: 2, advocacy: 2, culture: 3, trust: 2,
      geo: 3, disease: 3, peerModel: 1, distribution: 2, velocity: 3
    },
    rationale: "Caregivers Program Manager touchpoint aligns lightly with Arul peer model."
  },
  {
    id: 4,
    name: "One Mission",
    ein: "26-3741880",
    city: "Needham",
    state: "MA",
    region: "Boston Area",
    focus: "Pediatric cancer research funding",
    population: "Pediatric (indirect)",
    fy: "FY2024",
    revenue: 1631350,
    expenses: 1537193,
    netAssets: 1186812,
    reach: 0,
    reachNote: "NO DIRECT FAMILY CONTACT — funds hospital programs only. Org explicitly declined channel role.",
    hospitalTie: "Partner hospitals (indirect)",
    leadership: "Ashley Haseotes (President), Abby Pastyrnak (MD)",
    status: "Declined — referred to hospital-based partners",
    engagement: 2,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/263741880" }
    ],
    scoring: {
      insights: 1, marketDev: 2, partnerships: 1, advocacy: 2, culture: 1, trust: 2,
      geo: 3, disease: 3, peerModel: 1, distribution: 1, velocity: 1
    },
    rationale: "DECLINED channel role; doesn't refer families directly. Remove from active list."
  },
  {
    id: 5,
    name: "The Ellie Fund",
    ein: "04-3280390",
    city: "Newton",
    state: "MA",
    region: "Boston Area",
    focus: "Breast cancer patient support (transportation, meals, childcare, housekeeping)",
    population: "Adult women",
    fy: "FY2024",
    revenue: 3951648,
    expenses: 3047044,
    netAssets: 2166232,
    reach: 1200,
    reachNote: "$3M in services delivered; ~$2-3K per patient avg = ~1,000-1,500/yr.",
    hospitalTie: "MGH, BIDMC, others statewide",
    leadership: "Meredith Bryan (ED), Danna Remen (Director Strategic Initiatives)",
    status: "Awaiting reschedule",
    engagement: 3,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/43280390" }
    ],
    scoring: {
      insights: 2, marketDev: 3, partnerships: 3, advocacy: 3, culture: 2, trust: 3,
      geo: 3, disease: 2, peerModel: 2, distribution: 3, velocity: 2
    },
    rationale: "$3.9M rev, statewide; breast-cancer specific (single disease)."
  },
  {
    id: 6,
    name: "Beat Childhood Cancer Foundation",
    ein: "27-2314549",
    city: "Boston",
    state: "MA",
    region: "Boston Area",
    focus: "Pediatric cancer research",
    population: "Pediatric (indirect)",
    fy: "FY2024",
    revenue: 1620876,
    expenses: 2137389,
    netAssets: 2272595,
    reach: 200,
    reachNote: "Research-focused (Sarah Bartosz comp $142K); family programming smaller scale.",
    hospitalTie: "Research consortium hospitals",
    leadership: "Sarah Bartosz (Executive Director)",
    status: "Met 4/23/2026",
    engagement: 5,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/272314549" }
    ],
    scoring: {
      insights: 2, marketDev: 2, partnerships: 2, advocacy: 2, culture: 2, trust: 3,
      geo: 3, disease: 3, peerModel: 1, distribution: 2, velocity: 3
    },
    rationale: "Research focus limits direct family channel; strong met."
  },
  {
    id: 7,
    name: "Why Me",
    ein: "04-2880644",
    city: "Worcester",
    state: "MA",
    region: "Boston Area",
    focus: "Pediatric cancer family support (Sherry's House)",
    population: "Pediatric",
    fy: "FY July 2024",
    revenue: 1536053,
    expenses: 1145719,
    netAssets: 6938234,
    reach: 300,
    reachNote: "40-year history; owns Sherry's House (significant net assets $6.9M); ~250-350 families/yr.",
    hospitalTie: "UMass Memorial; central MA hospitals",
    leadership: "Rebecca Kuczarski (ED), Stephanie Fontaine, Danielle Sikonski (Dir Family Services)",
    status: "Met 5/13/2026 (rescheduled from 5/12; virtual)",
    engagement: 5,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/42880644" }
    ],
    scoring: {
      insights: 1, marketDev: 2, partnerships: 3, advocacy: 2, culture: 3, trust: 3,
      geo: 3, disease: 3, peerModel: 2, distribution: 2, velocity: 3
    },
    rationale: "Owns Sherry's House; deep central MA roots; family services director met."
  },
  {
    id: 8,
    name: "Joe Andruzzi Foundation",
    ein: "26-2017043",
    city: "North Attleboro",
    state: "MA",
    region: "Boston Area",
    focus: "Cancer financial assistance (New England)",
    population: "All ages",
    fy: "FY2024",
    revenue: 3741896,
    expenses: 3557856,
    netAssets: 3778789,
    reach: 1500,
    reachNote: "4-star Charity Navigator. ~$550K in grants → est. 1,000-2,000 households/yr.",
    hospitalTie: "DFCI, Mass General Cancer Center",
    leadership: "Jennifer Andruzzi (CEO), Joseph Andruzzi (Chief Engagement Officer), Shannon Diehl (Dir Programs)",
    status: "Yes (4/27 Shannon); meeting proposed 5/4 — unconfirmed",
    engagement: 4,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/262017043" },
      { label: "Charity Navigator", url: "https://www.charitynavigator.org/ein/262017043" }
    ],
    scoring: {
      insights: 2, marketDev: 3, partnerships: 3, advocacy: 3, culture: 3, trust: 3,
      geo: 3, disease: 2, peerModel: 2, distribution: 3, velocity: 3
    },
    rationale: "4-star CN + $3.7M rev + cancer financial assistance = strong B2B fit."
  },
  {
    id: 9,
    name: "Cancer Support Community MA",
    ein: "30-0863587",
    city: "Newton",
    state: "MA",
    region: "Boston Area",
    focus: "Adult cancer psychosocial support + education",
    population: "Adult",
    fy: "FY2021",
    revenue: 247463,
    expenses: 245470,
    netAssets: 0,
    reach: 400,
    reachNote: "Small affiliate; FY21 data only; ~300-500 program participants/yr est.",
    hospitalTie: "None disclosed",
    leadership: "Maureen Cardinal (Executive Director)",
    status: "No reply",
    engagement: 1,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/300863587" }
    ],
    scoring: {
      insights: 1, marketDev: 1, partnerships: 1, advocacy: 1, culture: 2, trust: 1,
      geo: 3, disease: 2, peerModel: 1, distribution: 2, velocity: 1
    },
    rationale: "Cold + small. Lower priority."
  },
  {
    id: 10,
    name: "North of Boston Cancer Resource",
    ein: "Not located on ProPublica",
    city: "Beverly",
    state: "MA",
    region: "Boston Area",
    focus: "Community support / resource directory",
    population: "Adult",
    fy: "Unknown",
    revenue: null,
    expenses: null,
    netAssets: null,
    reach: 200,
    reachNote: "Volunteer-led; runs Speaker Series + gift cert program; North shore MA only.",
    hospitalTie: "Beverly Hospital, North Shore Medical",
    leadership: "Dina Crawford (Board President)",
    status: "Met phone 5/12 — needs confirmation",
    engagement: 4,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "Org site", url: "https://www.nbcancerresource.org/" }
    ],
    dataGap: true,
    scoring: {
      insights: 1, marketDev: 1, partnerships: 2, advocacy: 1, culture: 2, trust: 1,
      geo: 3, disease: 2, peerModel: 1, distribution: 2, velocity: 3
    },
    rationale: "Geo-restricted (north shore only); volunteer-led. Financials not on ProPublica."
  },
  {
    id: 11,
    name: "Boston North Cancer Association",
    ein: "23-7174582",
    city: "Peabody",
    state: "MA",
    region: "Boston Area",
    focus: "Foundation — funds other orgs + Hope Fund",
    population: "All (indirect)",
    fy: "FY2024",
    revenue: 167493,
    expenses: 172220,
    netAssets: 1436443,
    reach: 50,
    reachNote: "FOUNDATION model — funds others; limited direct patient contact via Hope Fund. North-of-Boston only.",
    hospitalTie: "Indirect via grantees",
    leadership: "Susan (Board)",
    status: "Replied 4/16 — geo-restricted, awaiting follow-up",
    engagement: 2,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/237174582" }
    ],
    scoring: {
      insights: 1, marketDev: 1, partnerships: 1, advocacy: 1, culture: 2, trust: 2,
      geo: 3, disease: 2, peerModel: 1, distribution: 1, velocity: 2
    },
    rationale: "Foundation that funds others; not a direct channel."
  },
  {
    id: 12,
    name: "Leukemia & Lymphoma Society / Blood Cancer United",
    ein: "13-5644916",
    city: "Washington DC (HQ); MA chapter local",
    state: "DC/National",
    region: "National",
    focus: "Blood cancer patient services + research",
    population: "All ages — blood cancers",
    fy: "FY June 2025",
    revenue: 358698504,
    expenses: 398128476,
    netAssets: 360496943,
    reach: 15000,
    reachNote: "Largest org on list — MA chapter alone serves ~10-20K via Information Resource Center. National: 100K+ patients/yr.",
    hospitalTie: "NCI / NCCN centers nationwide",
    leadership: "Nikki Yuill (national contact, met 5/8)",
    status: "Met 5/8/2026",
    engagement: 5,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/135644916" },
      { label: "Annual report", url: "https://www.lls.org/annual-report" }
    ],
    scoring: {
      insights: 3, marketDev: 3, partnerships: 3, advocacy: 3, culture: 3, trust: 3,
      geo: 2, disease: 2, peerModel: 2, distribution: 3, velocity: 3
    },
    rationale: "Biggest scale; CMS-aligned navigation initiatives; warm contact (Nikki)."
  },
  {
    id: 13,
    name: "Virginia Thurston Healing Garden",
    ein: "04-3522717",
    city: "Harvard",
    state: "MA",
    region: "Boston Area",
    focus: "Integrative counseling + support groups",
    population: "Adult",
    fy: "FY June 2025",
    revenue: 605353,
    expenses: 645728,
    netAssets: 1762528,
    reach: 500,
    reachNote: "Free-to-client; ~300-700 clients/yr est. Note: located in Harvard MA, not Newburyport as tracker said.",
    hospitalTie: "Northeast MA hospitals",
    leadership: "Not located",
    status: "No reply (2 follow-ups)",
    engagement: 1,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/43522717" }
    ],
    scoring: {
      insights: 1, marketDev: 1, partnerships: 1, advocacy: 1, culture: 2, trust: 2,
      geo: 3, disease: 2, peerModel: 1, distribution: 2, velocity: 1
    },
    rationale: "Small; integrative focus; cold."
  },
  // ============== Chicago IL ==============
  {
    id: 14,
    name: "Bear Necessities Pediatric Cancer Foundation",
    ein: "36-3874655",
    city: "Chicago",
    state: "IL",
    region: "Chicago Area",
    focus: "Pediatric cancer holistic family support + research grants",
    population: "Pediatric (0-19)",
    fy: "FY June 2025",
    revenue: 1484979,
    expenses: 1512406,
    netAssets: 2133747,
    reach: 400,
    reachNote: "Small Miracle Program serves ages 0-19. ~300-500 families/yr est.",
    hospitalTie: "Lurie Children's, Comer Children's",
    leadership: "Kathleen Casey (President/Founder), Kate Tillotson (CEO)",
    status: "No reply (3 follow-ups; last 4/28)",
    engagement: 1,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/363874655" }
    ],
    scoring: {
      insights: 1, marketDev: 2, partnerships: 2, advocacy: 2, culture: 3, trust: 3,
      geo: 2, disease: 3, peerModel: 1, distribution: 2, velocity: 1
    },
    rationale: "Cold despite 3 follow-ups; potential value if engaged."
  },
  {
    id: 15,
    name: "The Dragonfly Foundation",
    ein: "27-3183929",
    city: "Cincinnati HQ; Chicago chapter",
    state: "OH/IL",
    region: "Chicago Area",
    focus: "In-hospital pediatric cancer support",
    population: "Pediatric",
    fy: "FY June 2025",
    revenue: 1807021,
    expenses: 1552440,
    netAssets: 3811470,
    reach: 800,
    reachNote: "In-hospital + community model across multiple cities. Chicago chapter ~400-800 families/yr est.",
    hospitalTie: "Cincinnati Children's, Lurie Children's (Chicago)",
    leadership: "Christine Neitzke (ED/founder), Jessica Merar (Chicago)",
    status: "Active discussion (5/8 reply, awaiting time slot)",
    engagement: 4,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/273183929" }
    ],
    scoring: {
      insights: 2, marketDev: 2, partnerships: 3, advocacy: 2, culture: 3, trust: 3,
      geo: 2, disease: 3, peerModel: 2, distribution: 2, velocity: 3
    },
    rationale: "Active discussion; Cincinnati HQ + Chicago chapter; Lurie ties."
  },
  {
    id: 16,
    name: "John McNicholas Pediatric Brain Tumor Foundation",
    ein: "27-4348493",
    city: "Chicago",
    state: "IL",
    region: "Chicago Area",
    focus: "Pediatric brain tumor research",
    population: "Pediatric (research-focused)",
    fy: "FY Sep 2024",
    revenue: 66827,
    expenses: 30472,
    netAssets: 410572,
    reach: 40,
    reachNote: "Volunteer-led memorial foundation. Very small reach via Lurie partnership.",
    hospitalTie: "Lurie Children's brain tumor program",
    leadership: "McNicholas family",
    status: "No reply",
    engagement: 1,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/274348493" }
    ],
    scoring: {
      insights: 1, marketDev: 1, partnerships: 1, advocacy: 1, culture: 2, trust: 2,
      geo: 2, disease: 2, peerModel: 1, distribution: 1, velocity: 1
    },
    rationale: "Memorial foundation; tiny rev ($67K); brain tumor niche."
  },
  {
    id: 17,
    name: "Compass to Care",
    ein: "27-0885690",
    city: "Chicago (nationwide reach)",
    state: "IL/National",
    region: "Chicago Area",
    focus: "Pediatric cancer NEMT (transportation)",
    population: "Pediatric + low-income",
    fy: "FY2024",
    revenue: 806182,
    expenses: 749639,
    netAssets: 772086,
    reach: 600,
    reachNote: "Nationwide hospital network. 4-star CN. ~$500K in transport grants → ~400-800 families/yr.",
    hospitalTie: "Lurie, MD Anderson, St. Jude, etc. (national)",
    leadership: "Danielle Villari Swets (COO, acting), Michelle Ernsdorff-May (Founder, sabbatical), Doug Hong (Board Chair)",
    status: "Met 4/30/2026 (Chicago in-person)",
    engagement: 5,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/270885690" }
    ],
    scoring: {
      insights: 2, marketDev: 2, partnerships: 3, advocacy: 2, culture: 3, trust: 3,
      geo: 2, disease: 3, peerModel: 1, distribution: 3, velocity: 3
    },
    rationale: "Nationwide hospital network; met in Chicago; strong distribution."
  },
  {
    id: 18,
    name: "Lemons of Love",
    ein: "47-1308073",
    city: "Des Plaines",
    state: "IL",
    region: "Chicago Area",
    focus: "Cancer care packages + Resource Center",
    population: "All ages",
    fy: "FY Dec 2023",
    revenue: 930542,
    expenses: 991605,
    netAssets: 712945,
    reach: 2000,
    reachNote: "Care packages to hospital oncology centers — scale via package count, est. 1,500-2,500 patients/yr.",
    hospitalTie: "Multiple Chicago-area oncology centers",
    leadership: "Lisa (Fundraising Lead)",
    status: "No reply (3 follow-ups)",
    engagement: 1,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/471308073" }
    ],
    scoring: {
      insights: 1, marketDev: 2, partnerships: 2, advocacy: 2, culture: 3, trust: 2,
      geo: 2, disease: 2, peerModel: 1, distribution: 3, velocity: 1
    },
    rationale: "Hospital delivery model = reach but cold."
  },
  {
    id: 19,
    name: "Imerman Angels",
    ein: "20-5621272",
    city: "Chicago (national)",
    state: "IL/National",
    region: "National",
    focus: "1:1 peer mentorship for cancer patients",
    population: "All ages + caregivers",
    fy: "FY2024",
    revenue: 2420333,
    expenses: 2530447,
    netAssets: 1152569,
    reach: 8000,
    reachNote: "⭐ HIGHEST STRATEGIC FIT — peer-mentor model directly mirrors Arul's differentiator. National scale; partnerships with Henry Ford, White Plains Hospital, ALA Lung Cancer Mentor.",
    hospitalTie: "Henry Ford, White Plains, multiple national",
    leadership: "Stephanie Lieber (Executive Director)",
    status: "Conversation initiated 5/22 (Alison H redirected)",
    engagement: 3,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/205621272" },
      { label: "GuideStar", url: "https://www.guidestar.org/profile/20-5621272" }
    ],
    scoring: {
      insights: 3, marketDev: 3, partnerships: 3, advocacy: 3, culture: 3, trust: 3,
      geo: 2, disease: 3, peerModel: 3, distribution: 3, velocity: 2
    },
    rationale: "⭐ PEER-MENTOR MODEL = direct fit with Arul differentiator. Strategic #1."
  },
  {
    id: 20,
    name: "Gilda's Club Chicago",
    ein: "36-4115144",
    city: "Chicago",
    state: "IL",
    region: "Chicago Area",
    focus: "Cancer community support (all cancers, all ages)",
    population: "All",
    fy: "FY2024",
    revenue: 1801638,
    expenses: 2098613,
    netAssets: 1413892,
    reach: 3172,
    reachNote: "VERIFIED: 3,172 unique individuals + 16,321 program visits in 2023.",
    hospitalTie: "Northwestern Memorial, Lurie, multiple",
    leadership: "Laurajane Hyde (CEO), Kathleen Boss (Chief Program Officer)",
    status: "No reply (3 follow-ups)",
    engagement: 1,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/364115144" }
    ],
    scoring: {
      insights: 2, marketDev: 3, partnerships: 3, advocacy: 3, culture: 3, trust: 3,
      geo: 2, disease: 3, peerModel: 2, distribution: 3, velocity: 1
    },
    rationale: "Verified 3,172 patients/yr but cold. Worth reactivating."
  },
  {
    id: 21,
    name: "Cancer Wellness Center",
    ein: "36-3604463",
    city: "Northbrook",
    state: "IL",
    region: "Chicago Area",
    focus: "Free wellness programs for cancer patients",
    population: "Adult",
    fy: "FY Dec 2024",
    revenue: 2370720,
    expenses: 2474154,
    netAssets: 4375103,
    reach: 1500,
    reachNote: "North suburb scale; est. 1,000-2,000 program participants/yr.",
    hospitalTie: "NorthShore/Endeavor, NM",
    leadership: "Priscilla Andrews (contact)",
    status: "Email ongoing — declined 4/30 visit",
    engagement: 3,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/363604463" }
    ],
    scoring: {
      insights: 2, marketDev: 2, partnerships: 2, advocacy: 2, culture: 2, trust: 2,
      geo: 2, disease: 2, peerModel: 1, distribution: 2, velocity: 3
    },
    rationale: "Email active; north-shore Chicago suburbs."
  },
  {
    id: 22,
    name: "Wellness House",
    ein: "36-3636933",
    city: "Hinsdale",
    state: "IL",
    region: "Chicago Area",
    focus: "Cancer support programs & classes",
    population: "All ages",
    fy: "FY June 2025",
    revenue: 4611105,
    expenses: 4384174,
    netAssets: 4576010,
    reach: 3500,
    reachNote: "39 employees; $4.6M rev = mid-size. ~3,000-4,000 participants/yr est across satellite sites.",
    hospitalTie: "UChicago, Loyola (western suburbs)",
    leadership: "Allison Wenclawski (Associate Director Programs)",
    status: "Met 5/15/2026",
    engagement: 5,
    lastUpdatedAt: "2026-05-25",
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/363636933" },
      { label: "Charity Navigator", url: "https://www.charitynavigator.org/ein/363636933" }
    ],
    scoring: {
      insights: 2, marketDev: 3, partnerships: 3, advocacy: 2, culture: 3, trust: 3,
      geo: 2, disease: 2, peerModel: 2, distribution: 3, velocity: 3
    },
    rationale: "39 employees; major Chicago suburb player; met 5/15."
  },
  {
    id: 23,
    name: "Equal Hope",
    ein: "26-2264895",
    city: "Chicago",
    state: "IL",
    region: "Chicago Area",
    focus: "Free breast & reproductive cancer screening (uninsured)",
    population: "Adult women (underserved)",
    fy: "FY June 2024",
    revenue: 4895901,
    expenses: 2798618,
    netAssets: 5068523,
    reach: 5000,
    reachNote: "Screens 3,000-7,000 uninsured women/yr. CAVEAT: Underserved/uninsured population — $25/mo DTC unlikely fit; may need subsidized model.",
    hospitalTie: "Rush, UChicago Medicine, Mt. Sinai Chicago",
    leadership: "Paris Thomas (CEO), John McIlwain (Sr Dir Ext Affairs)",
    status: "No reply (2 follow-ups)",
    engagement: 1,
    lastUpdatedAt: "2026-05-25",
    pricingMismatch: true,
    sources: [
      { label: "ProPublica 990", url: "https://projects.propublica.org/nonprofits/organizations/262264895" }
    ],
    scoring: {
      insights: 2, marketDev: 3, partnerships: 2, advocacy: 3, culture: 3, trust: 3,
      geo: 2, disease: 2, peerModel: 1, distribution: 2, velocity: 1
    },
    rationale: "$4.9M rev; CAVEAT: uninsured population — $25/mo DTC mismatch."
  },
  {
    id: 24,
    name: "Heartwood Foundation Women & Cancer Program",
    ein: "83-0677735 (tentative)",
    city: "Evanston",
    state: "IL",
    region: "Chicago Area",
    focus: "Free direct care (acupuncture, massage, yoga, therapy) for low-income women with cancer",
    population: "Adult women (low-income)",
    fy: "Unknown",
    revenue: null,
    expenses: null,
    netAssets: null,
    reach: 300,
    reachNote: "Small program, free services, low-income only. CAVEAT: Underserved population may not fit DTC pricing.",
    hospitalTie: "NorthShore/Endeavor (Evanston)",
    leadership: "Heartwood Center",
    status: "No reply (1 email)",
    engagement: 1,
    lastUpdatedAt: "2026-05-25",
    dataGap: true,
    pricingMismatch: true,
    sources: [
      { label: "Org site", url: "http://www.heartwoodwomenandcancer.org/" }
    ],
    scoring: {
      insights: 1, marketDev: 1, partnerships: 1, advocacy: 1, culture: 2, trust: 2,
      geo: 2, disease: 2, peerModel: 1, distribution: 2, velocity: 1
    },
    rationale: "Low-income women only; small; price mismatch."
  },

  // ============== Hospital Channels — Northwestern Medicine ==============
  // Identified from nm.org email sweep 2026-06-02. Sub-channeled by service line.
  {
    id: 100,
    channelType: "hospital",
    parentSystem: "Northwestern Medicine",
    name: "NM Cancer Service Line",
    serviceLine: "Cancer / Oncology Navigation",
    contractType: "pilot",
    pilotStage: "scoping",
    ehrSystem: "Epic",
    city: "Chicago",
    state: "IL",
    region: "Chicago Area",
    focus: "System-wide cancer navigation pilot via NM Innovation Center + Cancer Service Line team",
    population: "Adult + pediatric cancer patients",
    fy: "FY2025",
    revenue: null,  // health system revenue not modeled the same way
    expenses: null,
    netAssets: null,
    reach: 5000,
    reachNote: "NM oncology sees ~3-5K new cancer patients/yr at Lurie Cancer Center + thousands of follow-ups. Estimated active navigable population. Dr. Angela Chaudhari (OB-GYN VP) supports as Demo Day mentor / clinical champion.",
    reachConfidence: "estimated",
    hospitalTie: "Northwestern Memorial Hospital / Lurie Cancer Center",
    leadership: "Salvatore LoGrasso (Innovation/Techstars liaison); Aarti Shah, Gretchen Parker, Alex Zafirovski (Cancer Service Line); Dr. Angela Chaudhari (mentor)",
    contacts: [
      { name: "Salvatore LoGrasso", role: "Innovation Center / Techstars liaison", email: "salvatore.lograsso@nm.org" },
      { name: "Aarti Shah", role: "Cancer Service Line", email: "aarti.shah@nm.org" },
      { name: "Gretchen Parker", role: "Cancer Service Line", email: "gretchen.parker@nm.org" },
      { name: "Alex Zafirovski", role: "Cancer Service Line", email: "alex.zafirovski@nm.org" },
      { name: "Dr. Angela Chaudhari", role: "Mentor / Demo Day feedback (OB-GYN VP)", email: "angela.chaudhari@nm.org" }
    ],
    status: "Active scoping; vendor onboarding form completed 5/31; weekly check-ins with Sal; security review in progress",
    engagement: 5,
    lastUpdatedAt: "2026-06-02",
    sources: [
      { label: "NM About", url: "https://www.nm.org/about-us" },
      { label: "Lurie Cancer Center", url: "https://www.cancer.northwestern.edu/" }
    ],
    scoring: {
      insights: 3, marketDev: 3, partnerships: 3, advocacy: 3, culture: 3, trust: 3,
      geo: 3, disease: 3, peerModel: 2, distribution: 3, velocity: 3
    },
    rationale: "⭐ PRIMARY HOSPITAL ANCHOR — Techstars NM accelerator partner. Active scoping for system-wide cancer navigation pilot. Highest engagement + highest distribution potential."
  },
  {
    id: 101,
    channelType: "hospital",
    parentSystem: "Northwestern Medicine",
    name: "NM Living Well Cancer Resources",
    serviceLine: "Community Cancer Center (Geneva)",
    contractType: "referral",
    pilotStage: "discussion",
    ehrSystem: "Epic",
    city: "Geneva",
    state: "IL",
    region: "Chicago Area",
    focus: "Outpatient community-based cancer resource center; western suburbs",
    population: "Adult cancer patients + caregivers",
    reach: 2000,
    reachNote: "Community-based cancer center serving western Chicago suburbs. Est. 1,500-2,500 active patients/year.",
    reachConfidence: "estimated",
    hospitalTie: "NM Geneva Hospital / Cancer Resource Center",
    leadership: "Candice Domke-Hochberg (Operations Admin), Angela McCrum",
    contacts: [
      { name: "Candice Domke-Hochberg", role: "Operations Administrator, Living Well", email: "candice.domke-hochberg@nm.org" },
      { name: "Angela McCrum", role: "Living Well", email: "angela.mccrum@nm.org" }
    ],
    status: "Met onsite at Geneva 5/14-15; Candy presenting Demo Day intro",
    engagement: 5,
    lastUpdatedAt: "2026-05-22",
    sources: [
      { label: "NM Living Well", url: "https://www.nm.org/conditions-and-care-areas/cancer-care/cancer-support" }
    ],
    scoring: {
      insights: 2, marketDev: 2, partnerships: 3, advocacy: 3, culture: 3, trust: 3,
      geo: 3, disease: 3, peerModel: 2, distribution: 3, velocity: 3
    },
    rationale: "Strong met relationship; community cancer center model perfect for Arul navigator integration; Candy is a Demo Day champion."
  },
  {
    id: 102,
    channelType: "hospital",
    parentSystem: "Northwestern Medicine",
    name: "NM Uro-Oncology",
    serviceLine: "Urologic Oncology (prostate, bladder, kidney cancer)",
    contractType: "referral",
    pilotStage: "discussion",
    ehrSystem: "Epic",
    city: "Chicago",
    state: "IL",
    region: "Chicago Area",
    focus: "Urologic oncology subset — prostate, bladder, kidney cancer navigation. Cancer-focused subset of broader NM Urology dept.",
    population: "Adult urologic cancer patients",
    reach: 800,
    reachNote: "Cancer subset only of broader NM Urology department. Prostate, bladder, kidney cancer = est. 600-1,000 navigable cancer patients/yr. (Non-cancer urology excluded — not Arul scope.)",
    reachConfidence: "estimated",
    hospitalTie: "Northwestern Memorial / Galter Pavilion",
    leadership: "Dr. Jennifer Miles-Thomas (mentor + intro source); Mara Markzon (Social Worker), Melissa Delgado (Nurse Navigator)",
    contacts: [
      { name: "Mara Markzon", role: "Social Worker - Outpatient Urology (cancer focus)", email: "munterbe@nm.org" },
      { name: "Melissa Delgado", role: "Nurse Navigator - Urology", email: "melissa.delgado@nm.org" },
      { name: "Maritza Marquez", role: "Urology Nav team", email: "maritza.marquez@nm.org" },
      { name: "Dr. Jennifer Miles-Thomas", role: "Mentor / intro source (program ended)", email: "jennifer.milesthomas@nm.org" }
    ],
    status: "Multiple meetings scheduled: Mara 6/3, Melissa pending, Maritza 6/18. Will scope cancer-only pilot.",
    engagement: 4,
    lastUpdatedAt: "2026-06-02",
    sources: [
      { label: "NM Urologic Oncology", url: "https://www.nm.org/conditions-and-care-areas/cancer-care/genitourinary-cancer" }
    ],
    scoring: {
      insights: 2, marketDev: 2, partnerships: 2, advocacy: 2, culture: 3, trust: 3,
      geo: 3, disease: 3, peerModel: 1, distribution: 3, velocity: 3
    },
    rationale: "Cancer-focused subset of NM Urology. Disease overlap now strong (urologic cancers). Relationship momentum from Miles-Thomas + 3 nav-team meetings."
  },
  {
    id: 103,
    channelType: "hospital",
    parentSystem: "Northwestern Medicine",
    name: "NM Patient Navigation / Psycho-Oncology",
    serviceLine: "Psycho-Oncology + Cancer Social Work (Tim Pearman's team)",
    contractType: "referral",
    pilotStage: "discussion",
    ehrSystem: "Epic",
    city: "Chicago",
    state: "IL",
    region: "Chicago Area",
    focus: "Tim Pearman is a psycho-oncologist; team primarily supports oncology patients across NM. Cancer-focused subset of broader system-wide social work.",
    population: "NM cancer patients receiving psycho-oncology / SW support",
    reach: 4500,
    reachNote: "Cancer subset of NM social work touches (psycho-oncology is largest subspecialty). Est. 3,500-5,500 cancer patients/yr served by Tim Pearman's psycho-onc team.",
    reachConfidence: "estimated",
    hospitalTie: "All NM hospitals (system-wide; oncology focus)",
    leadership: "Tim Pearman (lead); Allana Ferguson, Alex Kahn, Catherine Cassingham, Alicia Gilman, Michelle Mohn, Ann Goss",
    contacts: [
      { name: "Tim Pearman", role: "Social Work Lead", email: "timothy.pearman@nm.org" },
      { name: "Allana Ferguson", role: "Social Work", email: "allana.ferguson@nm.org" },
      { name: "Alex Kahn", role: "Social Work", email: "alex.kahn@nm.org" },
      { name: "Catherine Cassingham", role: "Social Work", email: "catherine.cassingham@nm.org" },
      { name: "Alicia Gilman", role: "Social Work", email: "alicia.gilman@nm.org" },
      { name: "Michelle Mohn", role: "Social Work", email: "michelle.mohn@nm.org" },
      { name: "Ann Goss", role: "Social Work", email: "ann.goss@nm.org" }
    ],
    status: "Met Monday 5/18 with full social work team. Tim coordinating follow-ups.",
    engagement: 5,
    lastUpdatedAt: "2026-05-19",
    sources: [
      { label: "NM Patient Resources", url: "https://www.nm.org/patients-and-visitors/patient-resources" }
    ],
    scoring: {
      insights: 2, marketDev: 3, partnerships: 3, advocacy: 3, culture: 3, trust: 3,
      geo: 3, disease: 2, peerModel: 3, distribution: 3, velocity: 3
    },
    rationale: "Psycho-oncology team = natural extension of Arul peer-navigator model. Tim Pearman is a psycho-oncologist by background. Strong met."
  },
  {
    id: 105,
    channelType: "hospital",
    parentSystem: "Northwestern Medicine",
    name: "NM Innovation Center (Tech Partnership)",
    serviceLine: "Innovation / Architecture / Data",
    contractType: "data-partnership",
    pilotStage: "discussion",
    ehrSystem: "Epic",
    city: "Chicago",
    state: "IL",
    region: "Chicago Area",
    focus: "Strategic tech partnership — agents/MCP/architecture review; NOT a direct patient referral channel",
    population: "N/A — enabling partnership for integration",
    reach: 0,
    reachNote: "⚠ Not a patient acquisition channel. Tracked here for relationship management. Enables EHR integration, data partnership, agent architecture review.",
    reachConfidence: "n/a",
    hospitalTie: "NM Innovation Center",
    leadership: "Stavroula Xinos; Mike Massa, David Ziganto, Tom Bayer, Zach Miller",
    contacts: [
      { name: "Stavroula Xinos", role: "Innovation Center; intro coordinator", email: "sxino@nm.org" },
      { name: "Mike Massa", role: "Tech/architecture", email: "michael.massa@nm.org" },
      { name: "David Ziganto", role: "Tech/architecture", email: "david.ziganto@nm.org" },
      { name: "Tom Bayer", role: "Tech/architecture", email: "thomas.bayer@nm.org" },
      { name: "Zach Miller", role: "Tech/architecture", email: "zachariah.miller@nm.org" }
    ],
    status: "Group conversation targeted first week of June; Sal coordinating",
    engagement: 4,
    lastUpdatedAt: "2026-05-21",
    sources: [
      { label: "NM Innovation", url: "https://www.nm.org/about-us/innovation" }
    ],
    scoring: {
      insights: 3, marketDev: 2, partnerships: 3, advocacy: 2, culture: 3, trust: 3,
      geo: 3, disease: 1, peerModel: 1, distribution: 1, velocity: 3
    },
    rationale: "Tech/data partnership only; not a patient channel. Tracked for relationship management. Composite score reflects strategic but indirect role."
  },

  // ============== Peer Hospital Cancer Programs — Chicago Area ==============
  // Pipeline opportunities surfaced from NM landscape analysis. No active contact yet — engagement: 1.
  {
    id: 110,
    channelType: "hospital",
    parentSystem: "UChicago Medicine",
    name: "UChicago Comprehensive Cancer Center",
    serviceLine: "NCI-designated Comprehensive Cancer Center",
    contractType: "referral",
    pilotStage: "prospect",
    ehrSystem: "Epic",
    city: "Chicago",
    state: "IL",
    region: "Chicago Area",
    focus: "One of Chicago's major NCI-designated academic cancer programs. South-side / Hyde Park.",
    population: "Adult + pediatric cancer patients",
    reach: 7000,
    reachNote: "NCI-designated; ~6-8K new cancer patients/yr. South-side Chicago underserved patient catchment overlaps with Equal Hope work.",
    reachConfidence: "estimated",
    hospitalTie: "UChicago Medicine main campus + community partners",
    leadership: "Dr. Kunle Odunsi (Director, UC Cancer Center)",
    contacts: [],
    status: "No contact yet — pipeline opportunity. Possible warm intro via Equal Hope (Rush + UC partner on screening).",
    engagement: 1,
    lastUpdatedAt: "2026-06-02",
    sources: [
      { label: "UC Cancer Center", url: "https://cancer.uchicago.edu/" }
    ],
    scoring: {
      insights: 3, marketDev: 3, partnerships: 2, advocacy: 3, culture: 2, trust: 3,
      geo: 3, disease: 3, peerModel: 2, distribution: 3, velocity: 1
    },
    rationale: "Major NCI-designated cancer center, large scale. Cold but high-potential target. Could reach via Equal Hope partnership angle."
  },
  {
    id: 111,
    channelType: "hospital",
    parentSystem: "Rush University System for Health",
    name: "Rush University Cancer Center",
    serviceLine: "Academic Cancer Center",
    contractType: "referral",
    pilotStage: "prospect",
    ehrSystem: "Epic",
    city: "Chicago",
    state: "IL",
    region: "Chicago Area",
    focus: "Academic medical center cancer program in West Loop; cervical cancer elimination initiative leadership.",
    population: "Adult cancer patients",
    reach: 4500,
    reachNote: "Academic cancer program; est. 4-5K new cancer patients/yr. Strong cervical cancer elimination program (Rush is anchor of Chicago effort).",
    reachConfidence: "estimated",
    hospitalTie: "Rush University Medical Center",
    leadership: "Dr. Mia Levy (Director, Rush Cancer Center)",
    contacts: [],
    status: "No contact yet — pipeline opportunity. Equal Hope cervical cancer initiative is partnered with Rush.",
    engagement: 1,
    lastUpdatedAt: "2026-06-02",
    sources: [
      { label: "Rush Cancer Center", url: "https://www.rush.edu/services/cancer" }
    ],
    scoring: {
      insights: 2, marketDev: 3, partnerships: 2, advocacy: 3, culture: 2, trust: 3,
      geo: 3, disease: 3, peerModel: 1, distribution: 3, velocity: 1
    },
    rationale: "Mid-size academic cancer program. Cervical cancer elimination work = potential entry point. Cold."
  },
  {
    id: 112,
    channelType: "hospital",
    parentSystem: "Endeavor Health (NorthShore)",
    name: "Endeavor Kellogg Cancer Center",
    serviceLine: "Multi-site community cancer program",
    contractType: "referral",
    pilotStage: "prospect",
    ehrSystem: "Epic",
    city: "Evanston",
    state: "IL",
    region: "Chicago Area",
    focus: "Multi-site community cancer center across Chicago northern suburbs (Skokie, Glenview, Evanston, Highland Park).",
    population: "Adult cancer patients (community / suburban)",
    reach: 6000,
    reachNote: "Multi-site community network; est. 5-7K new cancer patients/yr across 4 locations. Already affiliated with Cancer Wellness Center (existing nonprofit channel).",
    reachConfidence: "estimated",
    hospitalTie: "Endeavor Health (NorthShore + Edward-Elmhurst merged 2023)",
    leadership: "Dr. Bruce Brockstein (Medical Director, Kellogg Cancer Center)",
    contacts: [],
    status: "No contact yet — pipeline opportunity. Warm intro path via Cancer Wellness Center (north shore overlap).",
    engagement: 1,
    lastUpdatedAt: "2026-06-02",
    sources: [
      { label: "Kellogg Cancer Center", url: "https://www.endeavorhealth.org/services/cancer" }
    ],
    scoring: {
      insights: 2, marketDev: 3, partnerships: 3, advocacy: 2, culture: 3, trust: 3,
      geo: 3, disease: 3, peerModel: 1, distribution: 3, velocity: 1
    },
    rationale: "Suburban community network; complementary to NM academic center. Warm-intro potential via Cancer Wellness Center."
  },
  {
    id: 113,
    channelType: "hospital",
    parentSystem: "Lurie Children's Hospital",
    name: "Lurie Children's Pediatric Oncology",
    serviceLine: "Pediatric Cancer / Stem Cell Transplant",
    contractType: "referral",
    pilotStage: "prospect",
    ehrSystem: "Epic",
    city: "Chicago",
    state: "IL",
    region: "Chicago Area",
    focus: "Chicago's primary pediatric cancer program. Multiple nonprofit channels already reference Lurie as their hospital tie.",
    population: "Pediatric cancer patients + families",
    reach: 1000,
    reachNote: "Pediatric cancer programs are smaller volume but high-intensity. Est. 800-1,200 newly diagnosed peds cancer patients/yr.",
    reachConfidence: "estimated",
    hospitalTie: "Ann & Robert H. Lurie Children's Hospital of Chicago",
    leadership: "Dr. David Walterhouse (Division Head, Hematology, Oncology & Stem Cell Transplant)",
    contacts: [],
    status: "No direct contact. Multiple intro paths via Bear Necessities (#14), Compass to Care (#17), John McNicholas PBTF (#16). High-value warm intro.",
    engagement: 1,
    lastUpdatedAt: "2026-06-02",
    sources: [
      { label: "Lurie Cancer & Blood Diseases", url: "https://www.luriechildrens.org/en/specialties-conditions/cancer-and-blood-diseases-center/" }
    ],
    scoring: {
      insights: 3, marketDev: 2, partnerships: 3, advocacy: 3, culture: 3, trust: 3,
      geo: 3, disease: 3, peerModel: 2, distribution: 3, velocity: 1
    },
    rationale: "Pediatric oncology gold standard for Chicago. Three nonprofit channels already serve Lurie families = strong warm-intro paths. Cold direct, hot indirect."
  },

  // ============== Peer Hospital Cancer Programs — Boston Area ==============
  {
    id: 114,
    channelType: "hospital",
    parentSystem: "Dana-Farber Cancer Institute",
    name: "Dana-Farber Cancer Institute",
    serviceLine: "NCI-designated Comprehensive Cancer Center (gold standard)",
    contractType: "referral",
    pilotStage: "prospect",
    ehrSystem: "Epic",
    city: "Boston",
    state: "MA",
    region: "Boston Area",
    focus: "Premier NCI-designated comprehensive cancer center in Boston. Adult + pediatric (with BCH).",
    population: "Adult + pediatric cancer patients (national draw)",
    reach: 18000,
    reachNote: "Largest single-hospital cancer program in your pipeline. ~15-20K new cancer patients/yr; national patient catchment.",
    reachConfidence: "estimated",
    hospitalTie: "DFCI main campus + Brigham + BCH partnership",
    leadership: "Dr. Laurie Glimcher (President, DFCI)",
    contacts: [],
    status: "No direct contact. Strong warm-intro paths: Boston House (#2 — already serves DFCI families), Beat Childhood Cancer (#6), Joe Andruzzi (#8 — DFCI partner).",
    engagement: 1,
    lastUpdatedAt: "2026-06-02",
    sources: [
      { label: "Dana-Farber", url: "https://www.dana-farber.org/" }
    ],
    scoring: {
      insights: 3, marketDev: 3, partnerships: 3, advocacy: 3, culture: 3, trust: 3,
      geo: 3, disease: 3, peerModel: 2, distribution: 3, velocity: 1
    },
    rationale: "Gold standard. Highest reach in entire hospital pipeline. Cold direct but THREE warm-intro paths via existing nonprofit channels. Top priority outreach target."
  },
  {
    id: 115,
    channelType: "hospital",
    parentSystem: "Mass General Brigham",
    name: "Mass General Cancer Center",
    serviceLine: "NCI-designated Cancer Center",
    contractType: "referral",
    pilotStage: "prospect",
    ehrSystem: "Epic",
    city: "Boston",
    state: "MA",
    region: "Boston Area",
    focus: "NCI-designated cancer program at Mass General. MGH for Children pediatric cancer included.",
    population: "Adult + pediatric cancer patients",
    reach: 12000,
    reachNote: "Major academic cancer program; est. 10-14K new cancer patients/yr including pediatric arm at MGH for Children.",
    reachConfidence: "estimated",
    hospitalTie: "Mass General Hospital + MGH for Children",
    leadership: "Dr. David Ryan (Chief, Hematology/Oncology)",
    contacts: [],
    status: "No direct contact. Warm-intro paths: Christopher's Haven (#1 — serves MGH families), Joe Andruzzi (#8 — MGH affiliate).",
    engagement: 1,
    lastUpdatedAt: "2026-06-02",
    sources: [
      { label: "MGH Cancer Center", url: "https://www.massgeneral.org/cancer-center" }
    ],
    scoring: {
      insights: 3, marketDev: 3, partnerships: 3, advocacy: 3, culture: 3, trust: 3,
      geo: 3, disease: 3, peerModel: 2, distribution: 3, velocity: 1
    },
    rationale: "MGH for Children connection = direct overlap with Christopher's Haven. Top-3 hospital pipeline target."
  },

  // ============== Template / Sandbox Hospital ==============
  // Editable in-UI on channel-detail page. NOT REAL — for scenario modeling only.
  {
    id: 999,
    channelType: "hospital",
    isTemplate: true,
    parentSystem: "[TEMPLATE]",
    name: "[Template] Example Cancer Center",
    serviceLine: "Adjustable — use the sandbox controls",
    contractType: "referral",
    pilotStage: "prospect",
    ehrSystem: "Epic",
    city: "Anywhere",
    state: "USA",
    region: "Sandbox",
    focus: "🧪 SANDBOX — hypothetical hospital cancer channel. Edit the inputs on this page to model what a partnership would look like at different scales.",
    population: "Adult cancer patients",
    reach: 3000,
    reachNote: "Default 3,000. Use the slider on this page to model a different scale and watch all the downstream metrics recompute live.",
    reachConfidence: "template",
    hospitalTie: "Hypothetical mid-size academic cancer program",
    leadership: "Imaginary",
    contacts: [],
    status: "Sandbox channel — not real. Use to model scenarios.",
    engagement: 3,
    lastUpdatedAt: "2026-06-02",
    sources: [],
    scoring: {
      insights: 2, marketDev: 2, partnerships: 2, advocacy: 2, culture: 2, trust: 2,
      geo: 2, disease: 3, peerModel: 2, distribution: 2, velocity: 2
    },
    rationale: "Sandbox model — adjust reach and fit override on the detail page to see how a hypothetical hospital channel performs. Useful for investor scenarios."
  }
];

// Helper: derive channelType for any org (defaults to 'nonprofit' if not set)
export function channelTypeOf(org) {
  return org.channelType || 'nonprofit';
}

// ============== Default assumptions ==============
export const DEFAULT_ASSUMPTIONS = {
  // Customer economics
  arpuMonthly: 25,                  // $/month per customer (DTC)
  lifetimeMonths: 18,               // Average customer lifetime in months
  grossMarginPct: 0.60,             // 60% gross margin
  paybackTargetMonths: 3,           // CAC payback target

  // Partnership cost tiers
  tier1SetupCost: 15000,            // Large/national orgs
  tier2SetupCost: 8000,             // Mid-size orgs
  tier3SetupCost: 3000,             // Small/local orgs
  tier1AnnualCost: 8000,
  tier2AnnualCost: 4000,
  tier3AnnualCost: 1500,

  // Conversion funnel
  referralRateStrong: 0.20,         // Strong-fit orgs
  referralRateStandard: 0.10,
  referralRateWeak: 0.03,
  conversionRateBase: 0.08,         // Base DTC conversion
  conversionRateBest: 0.20,         // Strong-fit orgs

  // Time horizon
  projectionYears: 3,
  annualGrowthRate: 0.05,           // 5% per year growth in reach

  // Scoring thresholds
  tier1Threshold: 25,               // Composite score >= 25
  tier2Threshold: 18,               // Composite score 18-24
};

// Recommendations keyed by org id
export const RECOMMENDATIONS = {
  19: { tier: 'PURSUE', emphasis: 'STRATEGIC #1', text: "Peer-mentor model = perfect Arul fit. Pursue MOU; pilot in Chicago. Conversation already initiated 5/22." },
  12: { tier: 'PURSUE', emphasis: 'STRATEGIC #2', text: "Largest scale; CMS-aligned navigation; Nikki Yuill warm. Pursue chapter pilot in MA or IL." },
  8:  { tier: 'PURSUE', emphasis: 'STRATEGIC #3', text: "$3.7M rev + cancer financial assist = natural complement. Confirm Shannon 5/4 meeting status; close MOU." },
  17: { tier: 'PURSUE', text: "Met 4/30; nationwide reach; Lurie + Children's hospitals. Sign Tier 2 partnership." },
  22: { tier: 'PURSUE', text: "Met 5/15; large Chicago suburb scale. Sign Tier 2 partnership." },
  2:  { tier: 'PURSUE', text: "DFCI/Jimmy Fund tie-in is gold for credibility. Sign Tier 2 partnership." },
  5:  { tier: 'PURSUE', text: "Single-disease focus (breast cancer) limits Arul scope; confirm Danna availability first." },
  20: { tier: 'REACTIVATE', text: "3,172 verified patients/yr but cold. Worth one more targeted outreach." },
  15: { tier: 'PURSUE', text: "Active 5/8 thread. Chicago chapter + Cincinnati HQ = scaling path." },
  7:  { tier: 'PURSUE', text: "Met 5/13; strong central MA family network. Sign Tier 2." },
  6:  { tier: 'MAINTAIN', text: "Met 4/23 but research-focus limits direct channel." },
  1:  { tier: 'MAINTAIN', text: "Met 5/14; small but credible. Tier 3 cost-effective." },
  3:  { tier: 'MAINTAIN', text: "Met 4/28; caregiver-program manager is good touchpoint." },
  21: { tier: 'ENGAGE', text: "Re-clarify offering with Priscilla (free-to-patient at scale)." },
  10: { tier: 'MAINTAIN', text: "North-shore-only limits scale. Tier 3 only." },
  14: { tier: 'REACTIVATE', text: "Cold but Chicago peds presence is real. Try fresh angle." },
  13: { tier: 'DEPRIORITIZE', text: "Small + cold + integrative focus." },
  23: { tier: 'DEPRIORITIZE', text: "CAVEAT: uninsured population — explore subsidized model only." },
  18: { tier: 'DEPRIORITIZE', text: "Cold + hospital delivery model doesn't refer." },
  9:  { tier: 'DEPRIORITIZE', text: "Tiny + cold." },
  11: { tier: 'DEPRIORITIZE', text: "Foundation that funds others; not a channel." },
  16: { tier: 'DEPRIORITIZE', text: "Memorial foundation; tiny rev." },
  24: { tier: 'DEPRIORITIZE', text: "Low-income women only; price mismatch." },
  4:  { tier: 'DECLINED', text: "One Mission explicitly opted out. Remove from active list." },

  // Hospital channel recommendations
  100: { tier: 'PURSUE', emphasis: 'HOSPITAL #1', text: "Primary NM anchor relationship; system-wide cancer navigation pilot in scoping. Move from scoping → pilot contract by Q3 2026. Vendor onboarding complete." },
  101: { tier: 'PURSUE', text: "Met onsite at Geneva; Candy presenting Demo Day. Sign formal referral partnership; deploy at Geneva site as pilot." },
  102: { tier: 'PURSUE', text: "Second NM service line opening. Multiple champions (Mara, Melissa, Maritza). Sign service-line referral agreement after June meetings." },
  103: { tier: 'PURSUE', emphasis: 'HOSPITAL #2', text: "System-wide social work team. Strong met. Position Arul as complement to navigator capacity. Highest cross-service-line reach." },
  105: { tier: 'MAINTAIN', text: "Tech / data partnership — not a patient channel. Required for EHR integration. Keep architecture conversations alive." },

  // Peer hospital pipeline (all currently cold — opportunity targets)
  110: { tier: 'REACTIVATE', text: "Major Chicago academic cancer center, cold direct contact. Try warm intro via Equal Hope's Rush + UC partnership." },
  111: { tier: 'REACTIVATE', text: "Mid-size academic cancer program. Cervical cancer elimination work = potential entry point via Equal Hope." },
  112: { tier: 'REACTIVATE', text: "Suburban community cancer network. Try warm intro via Cancer Wellness Center (north shore overlap)." },
  113: { tier: 'PURSUE', emphasis: 'HOSPITAL PIPELINE #1', text: "Chicago's pediatric oncology gold standard. 3 nonprofit channels already serve Lurie families = strong warm-intro paths. Pursue via Bear Necessities or Compass to Care intro." },
  114: { tier: 'PURSUE', emphasis: 'HOSPITAL PIPELINE #2', text: "Highest-reach hospital in pipeline (~18K patients/yr). 3 warm-intro paths via existing Boston-area nonprofits. Top outreach priority." },
  115: { tier: 'PURSUE', text: "MGH for Children overlap = direct path via Christopher's Haven. 2 warm-intro paths." },

  // Template
  999: { tier: 'PURSUE', text: "🧪 Sandbox — adjust reach and fit override below to model scenarios." },
};

// Cold list with re-engagement hooks
export const COLD_LIST_HOOKS = {
  9: "Skip; revisit if they reach out",
  13: "Lead with integrative-care angle; Eshan personal story",
  14: "Reference Lurie Children's overlap; new contact path",
  16: "Skip; revisit if Lurie brain tumor program partnership materializes",
  18: "Hospital delivery angle — pitch joint family follow-up",
  20: "Cite verified Form 990 reach; offer joint patient survey",
  23: "Reference Monifa's advice on high-SDOH pricing; propose grant-funded access",
  24: "Skip; revisit only if subsidized model launches",
};
