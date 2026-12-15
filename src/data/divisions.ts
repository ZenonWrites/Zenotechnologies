
import webdev from "../components/assets/webdev.jpg";
import crm from "../components/assets/CRM.jpg";
import ecommerce from "../components/assets/ecommerce.jpeg";
import landing from "../components/assets/landing.jpg";
import redesign from "../components/assets/redesign.jpeg";
import application from "../components/assets/application.jpeg";
import seo from "../components/assets/seo.jpeg";
import ai from "../components/assets/ai.jpg"
// import instrumentation from "../components/assets/instrumentations.jpg"
import plant from "../components/assets/plant.jpg"
// import reliability from "../components/assets/reliability.jpg"
import safety from "../components/assets/safety.jpg"
import industry from "../components/assets/industry.jpg"
import review from "../components/assets/review.jpg"
import contract from "../components/assets/contract.jpg"
import control from "../components/assets/control.jpg"
import projectPlanning from "../components/assets/project-planning.jpg"
import technicalDrawing from "../components/assets/technical-drawing.jpg"
import technicalStudies from "../components/assets/technical-studies.jpg"
import maintainance from "../components/assets/maintainance.jpg"
import uiux from "../components/assets/ui-ux.jpg"

export interface ServiceGroup {
  id: string;
  title: string;
  items: string[];
  image?: string;
}

export interface ExpertProfile {
  summary: string;
  credentials: string[];
  tools: string[];
  education: string[];
}

export interface Division {
  id: string;
  slug: string;
  name: string;
  short: string;
  tagline: string;
  description: string;
  highlights: string[];
  delivery: string;
  services: ServiceGroup[];
  expert?: ExpertProfile;
}

/**
 * ADD A NEW DIVISION HERE — the nav, home cards, footer, portfolio filter,
 * contact form and /divisions/:slug page all read from this one array.
 * Edit the copy for each division to match what your experts really offer.
 */
export const divisions: Division[] = [
    {
    id: "software",
    slug: "software",
    name: "Software & AI",
    short: "Websites, apps, SaaS, e-commerce, AI and automation.",
    tagline: "SAAS. APPS. AI. AUTOMATION.",
    description:
      "We develop online stores, CRM systems, SaaS products and mobile apps, and integrate AI and automation into your business processes.",
    highlights: ["Websites & web apps", "SaaS, CRM & e-commerce", "AI & automation"],
    delivery: "Delivered remotely",
    services: [
      {
        id: "01",
        title: "Website development",
        items: ["Next.js Website Development", "React Website Development", "Angular Website Development", "Node.js Website Development", "WordPress Website Development", "PHP & MySQL Website Development"],
        image: webdev,
      },
      {
        id: "02",
        title: "SaaS & AI solutions",
        items: ["SaaS Product Development", "AI Chatbots & Assistants", "LLM & Document Q&A Integrations", "Workflow Automation (n8n, WhatsApp bots)", "Data Dashboards", "API Development"],
        image: ai,
      },
      {
        id: "03",
        title: "CRM system",
        items: ["Custom CRM Development", "Sales Automation", "Customer Support Tools", "Lead Management", "Reporting Dashboards", "Third-Party Integrations"],
        image: crm,
      },
      {
        id: "04",
        title: "E-commerce",
        items: ["Shopify Development", "WooCommerce Development", "Payment Gateway Integration (UPI, Razorpay, Stripe)", "Inventory Management", "Custom Storefronts", "Marketplace Integration"],
        image: ecommerce,
      },
      {
        id: "05",
        title: "Landing page",
        items: ["Product Landing Pages", "Event Landing Pages", "A/B Testing Pages", "Lead Capture Pages", "Webinar Pages", "Promo Pages"],
        image: landing,
      },
      {
        id: "06",
        title: "Redesign",
        items: ["UX Audit", "Visual Refresh", "Responsive Redesign", "Speed & Performance Optimization", "Accessibility Improvements", "Conversion Optimization"],
        image: redesign,
      },
      {
        id: "07",
        title: "Application development",
        items: ["Cross-Platform Apps (iOS & Android)", "Flutter App Development", "React Native App Development", "App Maintenance", "Play Store & App Store Publishing", "Push Notifications"],
        image: application,
      },
      {
        id: "08",
        title: "Search engine optimisation",
        items: ["Keyword Research", "On-Page SEO", "Technical SEO", "Content & Blog SEO", "Local SEO", "SEO Audits"],
        image: seo,
      },
      {
        id: "09",
        title: "UI/UX design",
        items: ["Website UI Design", "Mobile App UI Design", "Wireframes & Prototypes", "Design Systems", "Usability Review", "Design-to-Code Handover"],
        image: uiux,
      },
      {
        id: "10",
        title: "Maintenance & support",
        items: ["Monthly Maintenance Plans", "Bug Fixes & Updates", "Security Updates & Backups", "Uptime Monitoring", "Performance Monitoring", "Priority Support"],
        image: maintainance,
      },
    ],
  },
  {
  id: "instrumentation",
  slug: "instrumentation",
  name: "Process & Instrumentation Control Technical Support Services",
  short: "Automation, control and technical consultancy for process industries and plants.",
  tagline: "AUTOMATE. COMMISSION. OPTIMIZE.",
  description:
    "30+ years of expertise providing engineering, automation, instrumentation and process control solutions for process industries, oil & gas refineries, petrochemical plants, power generation and manufacturing facilities, to improve operational efficiency, safety, reliability and plant performance.",
  highlights: ["Automation & control", "Engineering review & consultancy", "Process safety support"],
  delivery: "Remote technical review and consultancy; on-site support scoped per project",
  services: [
    {
      id: "01",
      title: "Process automation solutions",
      items: [
        "DCS, ESD, Analyzer Engineering & Support",
        "DCS Logic Configuration",
        "PLC Programming & Troubleshooting",
        "Control Logic Design, Testing & Commissioning",
        "Industrial Communication Networks & Integration",
        "Automation System Migration & Upgrades",
        "Remote Monitoring & Digitalization Solutions",
        "SCADA Systems",
        "HMI Development",
        "Batch Process Automation",
        "Process Optimization & Advanced Process Control (APC)",
        "Honeywell, Yokogawa & Allen-Bradley (Rockwell) Platforms",
      ],
      image: industry,
    },
    {
      id: "02",
      title: "Technical review & engineering documentation",
      items: [
        "Design Basis Memorandum (DBM) Review",
        "P&ID, PFD and Control Philosophy Review",
        "Instrument Index and I/O List Verification",
        "Instrument Datasheet Review",
        "Cause & Effect Matrix Review",
        "Functional Design Specification (FDS) Review",
        "Engineering Deliverables Verification & Compliance Assessment",
      ],
      image : review ,
    },
    {
      id: "03",
      title: "Technical bid evaluation & procurement support",
      items: [
        "Technical Bid Evaluation (TBE) for Instrumentation & Control Systems",
        "Vendor Offer Technical Assessment",
        "Compliance Review Against Project Specifications",
        "Technical Clarification Support",
        "Equipment Selection & Recommendation",
        "Procurement Engineering Support",
      ],
      image: contract,
    },
    {
      id: "04",
      title: "Vendor drawing & document approval",
      items: [
        "Vendor Drawing Review & Approval",
        "Instrument Hook-up Drawing Verification",
        "Control System Architecture Review",
        "Panel & Marshalling Cabinet Design Review",
        "Material Submittal & Technical Query Evaluation",
        "Vendor Coordination & Technical Resolution",
      ],
      image: technicalDrawing,
    },
    {
      id: "05",
      title: "Project execution & commissioning support",
      items: [
        "FAT (Factory Acceptance Test) Participation",
        "SAT (Site Acceptance Test) Support",
        "Pre-Commissioning Activities",
        "Loop Checking & Functional Testing",
        "Instrument Calibration Verification",
        "DCS, PLC & SIS Commissioning Support",
        "New System Installation & Commissioning",
        "Cause & Effect Verification",
        "Process Interlock Testing",
        "Plant Start-up & Performance Verification",
      ],
      image: plant,
    },
    {
      id: "06",
      title: "Control strategy & system support",
      items: [
        "DCS / PLC Logic Modification",
        "Instrument Integration & Loop Validation",
        "Control Strategy Development",
        "Alarm Rationalization & Optimization",
        "System Health Assessment & Audit",
        "Troubleshooting & Root Cause Analysis",
        "Preventive & Corrective Maintenance Support",
      ],
      image: control,
    },
    {
      id: "07",
      title: "Cost estimation & project planning",
      items: [
        "CAPEX and OPEX Estimation",
        "Instrumentation & Control System Budget Evaluation",
        "Project Scope Development",
        "Engineering Man-Hour Estimation",
        "Cost Optimization & Value Engineering Studies",
      ],
      image: projectPlanning,
    },
    {
      id: "08",
      title: "Technical studies & troubleshooting",
      items: [
        "Root Cause Analysis (RCA)",
        "Control System Performance Assessment",
        "Process Optimization Studies",
        "Reliability Improvement Studies",
        "Energy Optimization Solutions",
        "Instrumentation & Control System Audits",
        "Technical Investigations for Plant Operational Issues",
      ],
      image: technicalStudies,
    },
    {
      id: "09",
      title: "Process safety & risk assessment support",
      items: [
        "HAZOP Participation & Instrumentation Safeguard Review",
        "SIL Assessment Support",
        "Safety Instrumented System (SIS) Verification",
        "Alarm Management & Rationalization",
        "Process Risk Reduction Recommendations",
        "Functional Safety Compliance Support",
      ],
      image: safety,
    },
  ],
  },
  {
    id: "fabrication",
    slug: "fabrication",
    name: "Fabrication & Construction",
    short: "Custom fabrication and construction work, scoped and managed end to end.",
    tagline: "FABRICATE. INSTALL. COMPLETE.",
    description:
      "From custom fabrication to construction packages, our fabrication specialist takes a job from drawing to finished work, while you deal with one point of contact.",
    highlights: ["Custom fabrication", "Construction packages", "Site-ready delivery"],
    delivery: "On-site work, scoped per project",
    services: [
      {
        id: "01",
        title: "Fabrication",
        items: ["Structural Fabrication", "Custom Metalwork", "Gates, Grills & Railings", "Staircases", "Sheds & Roofing Structures", "Repairs & Modifications"],
      },
      {
        id: "02",
        title: "Construction support",
        items: ["Site Assessment", "Material Planning", "Fabrication Drawings", "Installation", "Site Supervision", "Handover & Snagging"],
      },
    ],
  },
  {
    id: "interiors",
    slug: "interiors",
    name: "Online Interior Design",
    short: "Complete home interior design delivered 100% online.",
    tagline: "PLAN. STYLE. VISUALISE.",
    description:
      "Our interior designer works entirely online: you share your space, measurements and taste, and receive layouts, moodboards and 3D visuals ready for your contractor to follow.",
    highlights: ["Layouts & space planning", "Moodboards & 3D visuals", "No site visits needed"],
    delivery: "100% online. No site visits",
    services: [
      {
        id: "01",
        title: "Residential interior design",
        items: ["Full Home Design", "Single Room Design", "Kitchen & Wardrobe Design", "Living & Bedroom Design", "Lighting Plans", "Colour Schemes"],
      },
      {
        id: "02",
        title: "Space planning",
        items: ["Furniture Layouts", "Floor Plan Optimisation", "Storage Planning", "Vastu-Aware Layouts"],
      },
      {
        id: "03",
        title: "Visualisation & selection",
        items: ["Moodboards", "3D Renders", "Material & Finish Selection", "Furniture Shortlists", "Shopping Lists", "Design Consultation Calls"],
      },
    ],
  },
  // {
  //   id: "drafting",
  //   slug: "drafting",
  //   name: "Drafting & Project Documentation",
  //   short: "CAD drawings, drawing reviews and complete project documentation.",
  //   tagline: "DRAW. REVIEW. DOCUMENT.",
  //   description:
  //     "Accurate CAD drafting and careful review of project drawings and documents, so your project goes to site, approval or tender with fewer errors.",
  //   highlights: ["CAD drafting", "Drawing & project review", "Document sets"],
  //   delivery: "Delivered remotely",
  //   services: [
  //     {
  //       id: "01",
  //       title: "CAD drafting",
  //       items: ["2D Drawings in AutoCAD", "Floor Plans & Sections", "Detail Drawings", "As-Built Drawings", "Sketch-to-CAD Conversion", "Layout Drawings"],
  //     },
  //     {
  //       id: "02",
  //       title: "Project review",
  //       items: ["Drawing Review", "Coordination Checks", "Specification Review", "Revision Tracking"],
  //     },
  //     {
  //       id: "03",
  //       title: "Documentation",
  //       items: ["Drawing Sets for Approval", "Tender Documents", "Bill of Quantities Support", "Project Reports", "Document Control"],
  //     },
  //   ],
  // },
];

export const getDivision = (id: string) => divisions.find((d) => d.id === id);
