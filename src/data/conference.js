// ---------------------------------------------------------------------------
// ICOIBH 2027 – single source of truth for all website content.
// Edit this file to update the site. When Supabase is added later, these
// objects can be replaced by data fetched from tables (see src/services/).
// ---------------------------------------------------------------------------

export const conference = {
  shortName: "ICOIBH 2027",
  acronym: "ICOIBH",
  year: 2027,
  titleLine1: "International Conference on Organoid Intelligence",
  titleLine2: "and Biocomputing in Healthcare",
  fullName:
    "International Conference on Organoid Intelligence and Biocomputing in Healthcare",
  mode: "Hybrid Mode (Online & Offline)",
  dates: {
    day1: { day: "12", suffix: "th", label: "12th August 2027" },
    day2: { day: "13", suffix: "th", label: "13th August 2027" },
    monthYear: "AUGUST 2027",
    range: "12th and 13th August 2027",
  },
  venueShort: "SRM Institute of Science and Technology",
  proposedWebsite: "www.icoibh2027.org",
  // Proceedings partner – still at proposal stage.
  proceedings: {
    label: "Proceedings (to be proposed)",
    publisher: "Springer Conference Proceedings",
    fullName: "Springer Conference Proceedings (to be proposed)",
    url: "https://link.springer.com/",
  },
  // Paper submission portal. Replace with the real CMT link once created.
  submissionUrl: "https://cmt3.research.microsoft.com/ICOIBH2027",
  contactEmail: "hod.cse@ist.srmtrichy.edu.in",
  aboutVideo: "https://www.youtube.com/embed/Ajsnl6-NpwY",
  mapEmbed:
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3917.105612194349!2d78.75247028636714!3d10.955394326050465!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3baafb9b231ae861%3A0xe015b4e7a6e2c2d6!2sSRM%20Institute%20of%20Science%20%26%20Technology%2C%20Tiruchirapalli%20Campus!5e0!3m2!1sen!2sin!4v1710017362297!5m2!1sen!2sin",
  // Set to e.g. { name: "Your Name", url: "https://github.com/you" } to show a credit in the footer.
  developedBy: null,
};

export const organizedBy = [
  "Department of Computer Science and Engineering",
  "SRM Institute of Science and Technology,",
  "SRM Nagar, Irungalur Near Samayapuram Toll Plaza,",
  "Trichy Chennai Highway, Tiruchirappalli,",
  "Tamil Nadu - 621105, India.",
];

// Partner universities, shown in the hero and under "Organized By".
export const collaborators = [
  { name: "National Chung Cheng University", country: "Taiwan" },
  { name: "University of Luxembourg", country: "Luxembourg" },
];

export const aboutConference = [
  "The International Conference on Organoid Intelligence and Biocomputing in Healthcare (ICOIBH 2027) aims to provide an international platform for researchers, academicians, research scholars and industry professionals to present and discuss emerging developments in Organoid Intelligence, biological computing and their applications in healthcare.",
  "The conference focuses on research advances in brain organoids, biological neural networks and cellular information processing, together with computational neuroscience, neuromorphic computing and hybrid biological–electronic systems. It brings together researchers working on how living neural tissue can learn, adapt and compute, and on how these systems can be modelled, monitored and engineered.",
  "It provides opportunities to explore the role of artificial intelligence and machine learning in organoid analysis, disease modelling, drug discovery, toxicity prediction and precision medicine, along with biosensors, organ-on-chip technologies, brain–computer interfaces, regenerative medicine, bioinformatics and digital twins, and encourages interdisciplinary research that addresses real-world challenges in healthcare.",
];

export const objectives = [
  "To provide an international platform for presenting innovative research in Organoid Intelligence and Biocomputing.",
  "To promote research on brain organoids, biological neural networks, computational neuroscience and brain-inspired computing.",
  "To advance the use of artificial intelligence for organoid analysis, disease modelling, drug discovery and precision medicine.",
  "To encourage interdisciplinary collaboration between biology, medicine, engineering, computer science and industry.",
  "To address ethical, safety and reliability challenges in biocomputing and AI-driven healthcare technologies.",
  "To facilitate knowledge exchange and establish research collaborations among participating institutions.",
];

export const tracks = [
  {
    title: "Organoid Intelligence and Biological Computing",
    topics: [
      "Organoid Intelligence and Biological Neural Networks",
      "Biological Information Processing and Cellular Computing",
      "Brain Organoids for Adaptive and Intelligent Computing",
    ],
  },
  {
    title: "Brain Organoids and Computational Neuroscience",
    topics: [
      "Brain Organoid Development and Neural Network Modelling",
      "Computational Neuroscience and Neural Activity Analysis",
      "Organoid-Based Models for Neurological Disorders",
    ],
  },
  {
    title: "Artificial Intelligence and Machine Learning in Healthcare",
    topics: [
      "Artificial Intelligence and Deep Learning in Biomedical Research",
      "Generative AI and Machine Learning for Intelligent Healthcare",
      "Explainable AI and Predictive Analytics in Healthcare",
    ],
  },
  {
    title: "AI-Driven Organoid Analysis and Disease Modelling",
    topics: [
      "AI-Based Organoid Image Analysis and Classification",
      "Deep Learning for Cellular Behaviour and Organoid Monitoring",
      "Computational Organoid Models for Disease Prediction",
    ],
  },
  {
    title: "Drug Discovery, Toxicity Prediction and Precision Medicine",
    topics: [
      "Organoid-Based Drug Discovery and High-Throughput Screening",
      "AI-Driven Drug Toxicity and Pharmacological Response Prediction",
      "Organoid-Based Precision Medicine and Personalized Therapeutics",
    ],
  },
  {
    title: "Neuromorphic Computing and Brain-Inspired Technologies",
    topics: [
      "Neuromorphic Computing and Brain-Inspired Intelligence",
      "Spiking Neural Networks and Bio-inspired Learning",
      "Hybrid Biological–Electronic Computing Systems",
    ],
  },
  {
    title: "Biomedical Engineering, Biosensors and Organ-on-Chip Technologies",
    topics: [
      "Microfluidics and Advanced Organ-on-Chip Technologies",
      "Biosensors and Bioelectronic Interfaces for Organoid Monitoring",
      "Biomedical Engineering and Tissue Fabrication Technologies",
    ],
  },
  {
    title: "Brain–Computer Interfaces and Biomedical Signal Processing",
    topics: [
      "Brain–Computer Interfaces and Neural Engineering",
      "Biomedical Signal Processing and Electrophysiological Analysis",
      "AI-Based Medical Image Processing and Intelligent Monitoring",
    ],
  },
  {
    title: "Regenerative Medicine, Bioinformatics and Intelligent Healthcare",
    topics: [
      "Stem Cell Technologies and Regenerative Medicine",
      "Computational Biology, Bioinformatics and Multi-Omics Analysis",
      "Digital Twins and Intelligent Healthcare Systems",
    ],
  },
];

// `date: null` renders as "To be announced". Add `extended` / `original`
// later if deadlines are extended (the old date is shown struck through).
export const keyDates = [
  { label: "Paper Submission Deadline", date: "3rd March 2027" },
  { label: "Acceptance Notification", date: "1st June 2027" },
  { label: "Deadline for Final Papers", date: "20th May 2027" },
  { label: "Conference Dates", date: "12th and 13th August 2027", highlight: true },
];

export const schedule = [
  {
    title: "Day 1 Conference (12th August 2027)",
    rows: [
      ["09.30am - 10.00am", "Inauguration"],
      ["10.00am - 10.45am", "Keynote Seminar"],
      ["10.45am - 11.00am", "Session Break"],
      ["11.00am - 01.00pm", "Technical Presentation I (Parallel 06 Sessions)"],
      ["01.00pm - 01.40pm", "Lunch Break"],
      ["01.40pm - 03.00pm", "Technical Presentation II (Parallel 06 Sessions)"],
      ["03.00pm - 03.10pm", "Tea Break"],
      ["03.10pm - 04.00pm", "Technical Presentation III (Parallel 06 Sessions)"],
    ],
    closing: "First Day Technical Sessions Closed (04.00pm)",
  },
  {
    title: "Day 2 Conference (13th August 2027)",
    rows: [
      ["09.30am - 10.10am", "Keynote Seminar"],
      ["10.10am - 10.20am", "Session Break"],
      ["10.20am - 11.30am", "Technical Presentation IV (Parallel 06 Sessions)"],
      ["11.30am - 11.40am", "Tea Break"],
      ["11.40am - 01.00pm", "Technical Presentation V (Parallel 06 Sessions)"],
      ["01.00pm - 01.40pm", "Lunch Break"],
      ["01.40pm - 03.00pm", "Technical Presentation VI (Parallel 06 Sessions)"],
      ["03.00pm - 03.10pm", "Tea Break"],
      ["03.10pm - 04.10pm", "Technical Presentation VII (Parallel 06 Sessions)"],
      ["04.10pm - 04.40pm", "Valedictory Function"],
    ],
    closing: "Second Day Technical Sessions Closed (04.40pm)",
  },
];

export const presentation = {
  time: "10 Minutes",
  format: "Power Point Presentation (PPT)",
};

export const registrationGuidelines = [
  "For each accepted paper, at least one of the authors must register for the conference.",
  "One registration in the Student category allows one paper presentation/publication.",
  "Registration in the Author's Registration Category is mandatory for the presentation of the paper in the conference and for its inclusion in the conference proceedings.",
  "If one of the authors of the paper has registered in the Author's Registration Category, all other authors of the paper may register under the Co-Author's Registration Category if they wish to attend the conference.",
];

export const authorGuidelines = {
  maxPages: 6,
  // Springer's official author guidelines page (Word and LaTeX templates are downloaded from there).
  templateUrl: "https://link.springer.com/series/558/information-for-authors-and-editors",
  reviewProcess: [
    "At first, the manuscripts received would be evaluated from the purview of the scope of this conference.",
    "Screened submissions undergo an initial quality check through Turnitin Software for potential similarity with published literature.",
    "Subsequently, the manuscripts with a similarity index of less than 5 percent would be sent for single-blind review by three independent referees.",
    "A consensus of three reviewers would be mandatory for the acceptance of manuscripts.",
    "One reviewer would not review more than three manuscripts.",
  ],
  publication: [
    "The top 10 papers will be published in a Scopus indexed journal.",
    "The next 20-40 papers will be published as chapters in Scopus indexed books.",
    "All remaining accepted and registered papers will be included in the conference proceedings, proposed for publication with Springer Conference Proceedings (to be proposed).",
  ],
};

// Keynote speakers. `image` is optional: without one, the card shows the
// speaker's initials. `linkedin` and `email` are optional links.
export const speakers = [
  {
    name: "Prof. Yiu-Wing Leung",
    image: "/images/speakers/yiu-wing-leung.jpg",
    lines: [
      { text: "Professor", strong: true },
      { text: "Department of Computer Science" },
      { text: "Hong Kong Baptist University, Kowloon Tong, Hong Kong" },
    ],
  },
  {
    name: "Dr. Lipo Wang",
    image: "/images/speakers/lipo-wang.jpg",
    lines: [
      { text: "Associate Professor", strong: true },
      { text: "School of Electrical and Electronic Engineering" },
      { text: "Nanyang Technological University, Singapore" },
    ],
  },
  {
    name: "Prof. Elpiniki I. Papageorgiou",
    image: "/images/speakers/elpiniki-papageorgiou.jpg",
    lines: [
      { text: "Professor", strong: true },
      { text: "Energy Systems Department" },
      { text: "University of Thessaly, Larissa, Greece" },
    ],
  },
  {
    name: "Dr. Chin-Shiuh Shieh",
    image: "/images/speakers/chin-shiuh-shieh.jpg",
    lines: [
      { text: "Professor", strong: true },
      { text: "Department of Electronic Engineering" },
      { text: "National Kaohsiung University of Science and Technology, Kaohsiung, Taiwan" },
    ],
  },
  {
    name: "Dr. Maiga Chang",
    image: "/images/speakers/maiga-chang.jpg",
    lines: [
      { text: "Professor", strong: true },
      { text: "Faculty of Science and Technology" },
      { text: "Athabasca University, Athabasca, Canada" },
    ],
  },
  {
    name: "Sathish Krishnamurthy",
    image: "/images/speakers/sathish-krishnamurthy.jpg",
    lines: [
      { text: "Head - Data Engineering", strong: true },
      { text: "Tiger Analytics" },
      { text: "Chennai, Tamil Nadu, India" },
    ],
    linkedin: "https://www.linkedin.com/in/sathish-krishnamurthy-7a164b2/",
  },
  {
    name: "Divyansh Saxena",
    image: "/images/speakers/divyansh-saxena.jpg",
    lines: [
      { text: "Manager at Tredence Inc.", strong: true },
      { text: "Snowflake Data Superhero" },
    ],
    linkedin: "https://www.linkedin.com/in/divyanshsaxena/",
  },
];

export const committee = {
  vicePatron: [
    "Dr. R. Shivakumar, Chairman, SRM Group of Institutions (Ramapuram & Tiruchirappalli)",
    "Mr. S. Niranjan, Co-Chairman, SRM Group of Institutions (Ramapuram & Tiruchirappalli)",
  ],
  chiefPatron: [
    "Dr. N. Sethuraman, Chief Director, SRM Group of Institutions (Ramapuram & Tiruchirappalli)",
    "Dr. Md. Sameeruddin Khan, Pro Vice-Chancellor, SRM Group of Institutions, Tiruchirappalli",
  ],
  patron: [
    "Dr. G. Vairavel, Director (Academics), SRM Group of Institutions (Ramapuram & Tiruchirappalli)",
    "Dr. Karthikeyan Rajagopal, Director (Research), SRM Group of Institutions (Ramapuram & Tiruchirappalli)",
    "Dr. K. Devendranath Ramkumar, Dean of Research, SRM Group of Institutions, Tiruchirappalli Campus",
    "Dr. R. Balasundaram, Dean, Faculty of Engineering and Technology, SRM Institute of Science and Technology, Tiruchirappalli",
  ],
  chair: [
    "Dr. S. Kanaga Suba Raja, Professor and Head, Department of Computer Science and Engineering, SRM Institute of Science and Technology, Tiruchirappalli",
  ],
  coChair: [
    "Dr. S. Shanmuga Priya, Associate Professor, Department of Artificial Intelligence and Data Science, SRM Institute of Science and Technology, Tiruchirappalli",
  ],
  convenors: [
    "Dr. P. Shanmuga Sundari, Assistant Professor, Department of Computer Science and Engineering, SRM Institute of Science and Technology, Tiruchirappalli",
    "Dr. Himanshu Rai, Assistant Professor, Department of Artificial Intelligence and Data Science, SRM Institute of Science and Technology, Tiruchirappalli",
  ],
  technicalChair: [
    ["Dr. Jubilant J. Kizhakkethottam", "Professor"],
    ["Dr. Senthil Kumar P", "Associate Professor"],
    ["Dr. Siva Subramanian R", "Associate Professor"],
    ["Dr. Sathish Kumar K", "Associate Professor"],
    ["Dr. Rahul Shrivastava", "Associate Professor"],
    ["Dr. Dhanasekaran K", "Associate Professor"],
    ["Dr. Chitradevi D.", "Associate Professor"],
  ],
  treasurers: [
    ["Mr. J. Paul RajaSingh", "Assistant Professor"],
    ["Dr. K. R. Saranya", "Assistant Professor"],
    ["Dr. S. Sivakumar", "Assistant Professor"],
    ["Dr. L. Josephine Usha", "Assistant Professor"],
    ["Ms. R. Sharanya", "Assistant Professor"],
    ["Dr. N. Saranya", "Assistant Professor"],
    ["Dr. V. Mani", "Assistant Professor"],
    ["Dr. S. Rahmath Nisha", "Assistant Professor"],
    ["Dr. Sarswati S.", "Assistant Professor"],
  ],
  members: [
    ["Dr. S. Sakthivel", "Assistant Professor"],
    ["Mr. Ajey Prasaath K. B.", "Assistant Professor"],
    ["Mr. Naresh Kumar R", "Assistant Professor"],
    ["Dr. Muthukumar M.", "Assistant Professor"],
    ["Dr. J. Jegan", "Assistant Professor"],
    ["Mr. Hariharan", "Assistant Professor"],
    ["Dr. S. Shargunam", "Assistant Professor"],
    ["Dr. Deena Rose", "Assistant Professor"],
    ["Dr. R. Bhaskar", "Assistant Professor"],
  ],
  students: [
    ["Vishal Raswanth N", "III CSE A"],
    ["Mauleeswar U", "III CSE A"],
    ["Gayathri M S", "III CSE B"],
    ["Madhumitha T S", "III CSE B"],
    ["Sachin R. B.", "III DS"],
    ["Santhosh N. M.", "III DS"],
    ["Dhanvanth P.", "III DS"],
    ["Thrisha A.", "III DS"],
    ["Gnyaaneshwar G", "III DS"],
    ["Mirthula N.", "III DS"],
    ["Drishtanta Raj Borah", "III AI"],
    ["Samyuktha U", "III AI"],
    ["Shrikalyan K", "III AI"],
    ["Kiruthik B", "III AI"],
    ["V. Pooja", "III IoT"],
    ["Yaswanth Kumar S", "III BCT"],
    ["Esha", "II CSE A"],
    ["Jasper Paul", "II CSE A"],
  ],
};

export const contacts = {
  chairs: {
    title: "Chair & Co-Chair",
    people: [
      { name: "Dr. S. Kanaga Suba Raja", phone: "+91 9980884400" },
      { name: "Dr. S. Shanmuga Priya", phone: "+91 94438 76946" },
    ],
  },
  convenors: {
    title: "Convenors",
    people: [
      { name: "Dr. P. Shanmuga Sundari", phone: "+91 9994467766" },
      { name: "Dr. Himanshu Rai", role: "Assistant Professor", phone: "+91 79912 70508" },
    ],
  },
  address: [
    "SRM Institute of Science and Technology",
    "Tiruchirappalli",
    "Irungalur, Near Samayapuram Toll Plaza",
    "Tiruchirappalli - 621105",
  ],
};

export const advisoryIntro = [
  "Back in 2003, SRM set up an International Advisory Board (IAB) consisting of 31 Distinguished Deans, Directors and professors from top universities across the world. SRM's IAB is the first across the Indian University system. IAB works towards helping SRMIST set Global Standards and Internationalize through bringing globally acclaimed curriculum, research and teaching methodology to its students and faculty members.",
  "Now over 50+ Members are on IAB and they are from the best of the universities across the world including Harvard Business School, Kennedy Public School (Harvard University), MIT, Stanford, LSE, UC Berkeley, Cambridge, NUS among others.",
];

export const advisoryBoard = {
  international: [
    ["Dr. Jiankun Hu", "The University of New South Wales", "Australia"],
    ["Dr. Osvaldo Gervasi", "University of Perugia", "Italy"],
    ["Dr. Tunde Olabiyisi", "Ladoke Akintola University of Technology", "Nigeria"],
    ["Dr. George Ghinea", "Brunel University", "United Kingdom"],
    ["Dr. Rahim Tafazolli", "University of Surrey", "United Kingdom"],
    ["Dr. Chua Sook Ling @ Landa Chua", "Multimedia University", "Malaysia"],
    ["Dr. Atma Sahu", "Coppin State University", "USA"],
    ["Dr. PaO-Ann Hsiung", "National Chung Cheng University", "Taiwan"],
    ["Dr. Hadi Susanto", "Khalifa University", "UAE"],
    ["Dr. Girijesh Prasad", "Ulster University", "United Kingdom"],
    ["Dr. Kawal Sawhney", "University of Oxford", "United Kingdom"],
    ["Dr. Zhenlu Cui", "Fayetteville State University", "USA"],
    ["Dr. Stefano Mariani", "University of Milan", "Italy"],
  ],
  national: [
    ["Dr. S. Thamarai Selvi", "Thiruvalluvar University", "Vellore"],
    ["Dr. P. Yogesh", "Anna University", "Chennai"],
    ["Dr. R N Kulkarni", "Ballari Institute of Technology & Management", "Ballari"],
    ["Dr. A. Amuthan", "Puducherry Technological University", "Puducherry"],
    ["Dr. S. Mary Saira Bhanu", "National Institute of Technology", "Tiruchirappalli"],
    ["Dr. R. Rajesh", "Central University of Kerala", "Kerala"],
    ["Dr. R. Baskaran", "Anna University", "Chennai"],
    ["Dr. PJA Alphonse", "National Institute of Technology", "Tiruchirappalli"],
    ["Dr. R. S. Bhuvaneswaran", "Anna University", "Chennai"],
    ["Dr. R. Dhanalakshmi", "IIIT", "Tiruchirappalli"],
    ["Dr. R. Bala venkata Subramanyam", "National Institute of Technology", "Warangal"],
    ["Dr. Pandiri Venkatesh", "IIITDM Kancheepuram", "Chennai"],
    ["Dr. C. Valliamma", "Anna University", "Chennai"],
    ["Dr. Ponsy. R. K. Sathiyabama", "Anna University", "Chennai"],
    ["Dr. V. Akila", "Puducherry Technological University", "Puducherry"],
    ["Dr. S.Janakiraman", "Pondicherry University", "Pondicherry"],
    ["Dr. J. Arul Valan", "National Institute of Technology", "Nagaland"],
    ["Dr. K. Kathiravan", "SRM Group of Institutions, Ramapuram Campus", "Chennai"],
  ],
};

export const aboutUniversity = {
  university:
    "One of the best universities in India, SRM Institute of Science and Technology (with NIRF ranking 18 under the university category all over India along with NAAC A++ grade) offers a wide range of undergraduate, graduate, and doctorate programmes in six faculties: engineering and technology, management, medicine and health sciences, science and humanities, law, and agricultural sciences. Its campuses are located in and around Chennai, Tiruchirappalli (in TN), Modinagar (in UP), and Sonepat (in Haryana). All of these locations are close to Delhi NCR, Amaravati (in AP), and Gangtok (in Sikkim).",
  department:
    "The department of Computer Science and Engineering at SRM Institute of Science and Technology, Trichy was established in the year 2021 with the aim of giving standard education to the students and help them reach their full potential. The department strives to achieve its key objectives by providing top-notch IT infrastructure, creating a world-class environment for learning and research, collaborating with industry leaders to adopt industry best practices, and promoting moral and ethical values. The experienced faculty finds it easier to produce top-notch engineers due to the students' promptness to learn, resulting in their recruitment by prestigious companies worldwide. The department's renowned undergraduate education is complemented by its emphasis on preparing students to tackle real-world challenges.",
  vision:
    "The department's primary goal is to provide quality education in Computer Science and Engineering and produce highly competent engineers who can serve the society on a global level.",
  mission:
    "Our goal is to provide industry-oriented training that prepares our graduates for real-world challenges, while also emphasizing the need for ethical conduct and social responsibility.",
};

export const travel = {
  sections: [
    {
      icon: "pin",
      title: "Historical Significance",
      text: "Tiruchirappalli, commonly known as Trichy, has a rich historical legacy dating back over two millennia. Once a prominent stronghold of the Chola dynasty, Trichy flourished under the rule of the Nayak dynasty. Iconic landmarks such as the Rockfort Temple and the Ranganathaswamy Temple in Srirangam bear testament to the city's ancient heritage and architectural marvels.",
    },
    {
      icon: "star",
      title: "Geographical Features",
      text: "Nestled amidst the scenic beauty of Tamil Nadu, Tiruchirappalli boasts of the majestic Cauvery River flowing through its heart. The city is characterized by its rocky outcrops and lush greenery, creating a picturesque backdrop for its urban landscape. The surrounding agricultural region contributes significantly to the state's agricultural output, with rice paddies and verdant fields dotting the countryside.",
    },
  ],
  placesToVisit: [
    ["Ranganathaswamy Temple", "One of the largest functioning Hindu temples in the world, dedicated to Lord Ranganatha, an incarnation of Lord Vishnu."],
    ["Rockfort Temple", "A historic fort complex with rock-cut temples and a towering rock formation offering panoramic views of the city."],
    ["Srirangam Island", "Home to the Sri Ranganathaswamy Temple, a UNESCO World Heritage Site and one of the most important pilgrimage sites in Hinduism."],
    ["Kallanai Dam", "An ancient dam built across the River Kaveri, considered one of the oldest water-diversion structures in the world."],
    ["Jambukeswarar Temple", "A renowned Shiva temple known for its architectural grandeur and religious significance."],
    ["St. Joseph's Church", "A beautiful colonial-era church known for its stunning architecture and serene ambiance."],
    ["Government Museum", "A repository of historical artifacts, sculptures, and archaeological finds showcasing the region's rich cultural heritage."],
    ["Viralimalai Murugan Temple", "Situated atop a hill, this temple dedicated to Lord Murugan offers breathtaking views and spiritual solace."],
  ],
  attractions: [
    ["Teppakulam", "A massive temple tank known for its annual float festival and vibrant celebrations."],
    ["Butterfly Park", "A tranquil sanctuary boasting a variety of butterfly species amidst lush greenery, ideal for nature lovers and photographers."],
    ["Kudumiyanmalai Temple", "An ancient rock-cut cave temple adorned with exquisite sculptures and intricate carvings, offering a glimpse into the region's architectural splendor."],
    ["Puliyancholai Waterfalls", "A serene natural retreat nestled in the Eastern Ghats, offering refreshing dips and scenic trails for trekkers and adventure enthusiasts."],
    ["Mukkombu", "A popular picnic spot featuring a scenic dam and lush gardens, perfect for family outings and leisurely strolls."],
    ["Anna Science Centre Planetarium", "An educational and interactive facility offering insights into astronomy, space science, and technology through exhibits and multimedia presentations."],
    ["Amma Mandapam Bathing Ghat", "A historic bathing ghat on the banks of the River Cauvery, frequented by pilgrims and visitors seeking spiritual rejuvenation."],
    ["Rock Inscriptions of Ucchi Pillayar Temple", "Ancient inscriptions carved on the rock surface near the Ucchi Pillayar Temple, providing glimpses into the region's past."],
  ],
  closing: [
    {
      icon: "heart",
      title: "Cultural Heritage",
      text: "Trichy is a vibrant tapestry of religious diversity and cultural vibrancy. Temples, mosques, and churches coexist harmoniously, reflecting the city's multicultural ethos. Festivals like Pongal, Diwali, and Eid are celebrated with great fervor, with colorful processions, traditional performances, and elaborate rituals that showcase the city's rich cultural heritage. Traditional arts and crafts, including bronze sculptures and silk sarees, are testament to the skill and creativity of local artisans.",
    },
    {
      icon: "trend",
      title: "Modern Development",
      text: "Trichy is not just steeped in history; it is also a city on the move, embracing modernity while preserving its cultural roots. Esteemed educational institutions like the National Institute of Technology (NIT) and Bharathidasan University foster academic excellence and innovation. The city's strategic location and robust infrastructure have attracted industrial investment, driving economic growth and creating employment opportunities. With an international airport and well-developed road and rail networks, Trichy serves as a crucial transportation hub connecting it to major cities in India and abroad.",
    },
    {
      icon: "flag",
      title: "Conclusion",
      text: "Trichy, with its blend of history, culture, and modernity, offers a captivating tapestry of experiences for visitors and residents alike. Whether exploring ancient temples, bustling markets, or scenic landscapes, Trichy continues to charm and inspire all who set foot in this dynamic city.",
    },
  ],
};
