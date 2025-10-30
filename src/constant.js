import logoImg from "./assets/logo/logo.png";
import AboutUs from "./pages/AboutUs";
import ContactUs from "./pages/ContactUs";
import Home from "./pages/Home";
import Services from "./pages/Services";
import PortfolioPage from "./pages/PortfolioPage";
import Blog from "./pages/Blog";

export { logoImg };

export const companyDetails = {
  phone: "+0000000000",
  address: "ABC Street, City, Country",
  email: "abc@xyz.com",
  linkedin: "",
  instagram: "",
  twitter: "",
};

export const routes = [
  {
    path: "/",
    name: "Home",
    element: <Home />,
  },
  {
    path: "/about-us",
    name: "About",
    element: <AboutUs />,
  },
  {
    path: "/services",
    name: "Services",
    element: <Services />,
  },
  {
    path: "/portfolio",
    name: "Portfolio",
    element: <PortfolioPage />,
  },
  {
    path: "/blog",
    name: "Blog",
    element: <Blog />,
  },
  {
    path: "/contact-us",
    name: "Contact Us",
    element: <ContactUs />,
  },
];

// web development services
export const webDevelopmentServices = [
  {
    id: 1,
    title: "E-commerence Websites",
    icon: require("./assets/images/icons/online-shopping.png"),
    description:
      "Custom storefronts engineered for speed, conversion, and effortless operations—so you can focus on growth.",
  },
  {
    id: 2,
    title: "Social Media Websites",
    icon: require("./assets/images/icons/socialmedia.png"),
    description:
      "Community-first platforms that spark engagement and keep conversations moving—safely and at scale.",
  },
  {
    id: 3,
    title: "Landing Websites",
    icon: require("./assets/images/icons/landing-page.png"),
    description:
      "High-converting pages built to tell a clear story, remove friction, and drive action.",
  },
  {
    id: 4,
    title: "Custom Websites",
    icon: require("./assets/images/icons/software-development.png"),
    description:
      "Tailored web experiences that marry delightful UX with resilient, future-ready architecture.",
  },
];

// app development services
export const appDevelopmentServices = [
  {
    id: 1,
    title: "iOS App Development",
    icon: require("./assets/images/icons/ios-development.png"),
    description:
      "Swift-native apps crafted for performance, polish, and seamless App Store releases.",
  },
  {
    id: 2,
    title: "Android App Development",
    icon: require("./assets/images/icons/android-development.png"),
    description:
      "Kotlin-powered Android products optimized for stability, reach, and rapid iteration.",
  },
  {
    id: 3,
    title: "Flutter App Development",
    icon: require("./assets/images/icons/flutter-development.png"),
    description:
      "Single codebase. Native feel. Faster launches across iOS and Android with Flutter.",
  },
  {
    id: 4,
    title: "Hybrid App Development",
    icon: require("./assets/images/icons/hybrid-app-development.png"),
    description:
      "Cost‑efficient hybrid apps that deliver near‑native UX without sacrificing speed.",
  },
];

// portfolio
// export const portfolio = [
//   {
//     id: 1,
//     title: "Figo Tech",
//     img: require("./assets/images/portfolio/1.jpeg"),
//     imgFit: "object-cover",
//   },
//   {
//     id: 2,
//     title: "News Feed",
//     img: require("./assets/images/portfolio/2.jpeg"),
//     imgFit: "object-cover",
//   },
//   {
//     id: 3,
//     title: "Food Application",
//     img: require("./assets/images/portfolio/3.png"),
//     imgFit: "object-contain",
//   },
//   {
//     id: 4,
//     title: "Crio Load App",
//     img: require("./assets/images/portfolio/4.jpg"),
//     imgFit: "object-cover",
//   },
// ];

// testimonials
export const testimonials = [
  {
    id: 1,
    name: "John Doe",
    position: "CEO of Innovative Tech Corp",
    img: require("./assets/images/testimonial1.png"),
    desc: "“Akny Labs shipped a production-ready solution faster than any partner we’ve worked with—transparent, thoughtful, and technically superb.”",
  },
  {
    id: 2,
    name: "Sarah Jardin",
    position: "Director of Operations at Green Future Ltd",
    img: require("./assets/images/testimonial2.png"),
    desc: "“They translated a complex roadmap into simple milestones and delivered exactly when they said they would.”",
  },
  {
    id: 3,
    name: "Velicia Jamez",
    position: "CTO of Health Innovations Group",
    img: require("./assets/images/testimonial3.png"),
    desc: "“Reliable, principled, and pragmatic—Akny Labs is our go‑to for AI and platform work.”",
  },
];

// all services
export const allServices = [
  {
    id: 1,
    title: "Web Development",
    description:
      "Modern websites and web apps engineered for speed, accessibility, and conversion.",
    iconKey: "webdev",
    detailContent:
      "We design and build high‑performance web platforms that look beautiful and move fast. From marketing sites to complex product experiences, we focus on clean architecture, maintainable code, and measurable outcomes. SEO, accessibility, and performance come baked in—so you launch confidently and scale with ease.",
  },
  {
    id: 2,
    title: "Mobile App Development",
    description:
      "App strategy, design, and development—built for retention, reliability, and scale.",
    iconKey: "appdev",
    detailContent:
      "Whether native or cross‑platform, we craft mobile apps that users keep returning to. We partner from product definition to store launch, ensuring smooth onboarding, near‑instant load times, and robust analytics. Expect crisp UX, offline resilience, and a CI/CD pipeline that keeps releases predictable.",
  },
  {
    id: 3,
    title: "Cloud Migration Services",
    description:
      "Move to the cloud with confidence—faster, safer, and cost‑aware.",
    iconKey: "cloud",
    detailContent:
      "We assess your current state, map the landing zone, and migrate with minimal disruption. Rightsized compute, automated backups, observability, and guardrails are standard. The result: better reliability, simpler ops, and a lower total cost of ownership.",
  },
  {
    id: 4,
    title: "AI Development",
    description:
      "Responsible AI solutions that are explainable, useful, and secure.",
    iconKey: "ai",
    detailContent:
      "From ML prototypes to production‑grade systems, we build AI that earns trust. Use cases include personalization, forecasting, automation, and assistants—implemented with rigorous evaluation, data governance, and human‑in‑the‑loop design.",
  },
  {
    id: 5,
    title: "Data Science Services",
    description:
      "Turn raw data into decisions with robust pipelines and clear insights.",
    iconKey: "datascience",
    detailContent:
      "We build end‑to‑end analytics: ingestion, modeling, dashboards, and experimentation. Expect trustworthy metrics, clear visualizations, and a culture of testing—so teams can act with confidence.",
  },
  {
    id: 6,
    title: "IT Consulting & Strategy",
    description:
      "Pragmatic guidance to align tech investments with outcomes that matter.",
    iconKey: "itconsulting",
    detailContent:
      "We audit, plan, and de‑risk. Architecture reviews, platform choices, security posture, and org design—turned into an execution plan your team can rally behind.",
  },
  {
    id: 7,
    title: "Chatbot Development",
    description:
      "Conversational experiences that resolve issues quickly and feel human.",
    iconKey: "chatbot",
    detailContent:
      "We design helpful, on‑brand assistants for support, onboarding, and sales. Integrated with your stack, measured with the right metrics, and built with safeguards to avoid unwanted behavior.",
  },
  {
    id: 8,
    title: "Data Analytics & Business Intelligence",
    description:
      "The right dashboards—and the right definitions—so teams move in the same direction.",
    iconKey: "dataanalytics",
    detailContent:
      "We connect sources, model data, and deliver BI that people actually use. Clear KPIs, intuitive reports, and governance that sticks.",
  },
  {
    id: 9,
    title: "Natural Language Processing (NLP)",
    description:
      "Language understanding for classification, extraction, and automation—done responsibly.",
    iconKey: "nlp",
    detailContent:
      "We apply NLP to real workflows—routing, summarization, extraction, search—while addressing bias, privacy, and monitoring from day one.",
  },
];

// portfolio images (web development)
export const webPortfolio = [
  {
    id: 1,
    img: require("./assets/images/web_projects/1.webp"),
    title: "FE-Finance",
  },
  {
    id: 2,
    img: require("./assets/images/web_projects/2.webp"),
    title: "Ocxee",
  },
  {
    id: 3,
    img: require("./assets/images/web_projects/3.webp"),
    title: "Leaderbridge",
  },
  {
    id: 4,
    img: require("./assets/images/web_projects/4.webp"),
    title: "Gigzio",
  },
  {
    id: 5,
    img: require("./assets/images/web_projects/5.webp"),
    title: "FE Group",
  },
  {
    id: 6,
    img: require("./assets/images/web_projects/6.webp"),
    title: "V Talkz",
  },
];

// portfolio images (app development)
export const appPortfolio = [
  {
    id: 1,
    img: require("./assets/images/app_projects/1.webp"),
    title: "PartEx",
  },
  {
    id: 2,
    img: require("./assets/images/app_projects/2.webp"),
    title: "Find A Driver",
  },
  {
    id: 3,
    img: require("./assets/images/app_projects/3.webp"),
    title: "Artisan Express",
  },
  {
    id: 4,
    img: require("./assets/images/app_projects/4.webp"),
    title: "House of Deliverance",
  },
];
