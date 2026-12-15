import { Github, Linkedin, Figma } from "@/components/icons/brand-icons";

import LogoJavascript from "@/public/images/logos/icon-javascript.svg";
import LogoTypescript from "@/public/images/logos/icon-typescript.svg";
import LogoReact from "@/public/images/logos/icon-react.svg";
import LogoNextjs from "@/public/images/logos/icon-nextjs.svg";
import LogoNodejs from "@/public/images/logos/icon-nodejs.svg";
import LogoExpress from "@/public/images/logos/icon-express.svg";
import LogoExpressLight from "@/public/images/logos/icon-express-light.svg";
import LogoNest from "@/public/images/logos/icon-nest.svg";
import LogoSocket from "@/public/images/logos/icon-socket.svg";
import LogoSocketLight from "@/public/images/logos/icon-socket-light.svg";
import LogoPostgreSQL from "@/public/images/logos/icon-postgresql.svg";
import LogoTailwindcss from "@/public/images/logos/icon-tailwindcss.svg";
import LogoGit from "@/public/images/logos/icon-git.svg";
import LogoRedis from "@/public/images/logos/icon-redis.svg";
import LogoDocker from "@/public/images/logos/icon-docker.svg";
import LogoPython from "@/public/images/logos/icon-python.svg";
import LogoFastAPI from "@/public/images/logos/icon-fastapi.svg";
import LogoAngular from "@/public/images/logos/icon-angular.svg";
import LogoKafka from "@/public/images/logos/icon-kafka.svg";
import LogoKafkaLight from "@/public/images/logos/icon-kafka-light.svg";
import LogoKubernetes from "@/public/images/logos/icon-kubernetes.svg";
import LogoAWS from "@/public/images/logos/icon-aws.svg";
import LogoAWSLight from "@/public/images/logos/icon-aws-light.svg";
import LogoTerraform from "@/public/images/logos/icon-terraform.svg";
import LogoDatadog from "@/public/images/logos/icon-datadog.svg";
import LogoExpo from "@/public/images/logos/icon-expo.svg";
import LogoExpoLight from "@/public/images/logos/icon-expo-light.svg";
import LogoRedux from "@/public/images/logos/icon-redux.svg";
import LogoZustand from "@/public/images/logos/icon-zustand.svg";
import LogoGithubActions from "@/public/images/logos/icon-githubactions.svg";
import LogoSentry from "@/public/images/logos/icon-sentry.svg";
import LogoSentryLight from "@/public/images/logos/icon-sentry-light.svg";
import LogoJest from "@/public/images/logos/icon-jest.svg";
import LogoClaude from "@/public/images/logos/icon-claude.svg";

import LogoFever from "@/public/images/logos/logo-fever.svg";
import LogoFeverLight from "@/public/images/logos/logo-fever-light.svg";
import LogoAmalgama from "@/public/images/logos/logo-amalgama.svg";
import LogoAmalgamaLight from "@/public/images/logos/logo-amalgama-light.svg";
import LogoMahisoft from "@/public/images/logos/logo-mahisoft.svg";
import LogoMahisoftLight from "@/public/images/logos/logo-mahisoft-light.svg";
import LogoLightit from "@/public/images/logos/logo-lightit.svg";
import LogoLightitLight from "@/public/images/logos/logo-lightit-light.svg";
import LogoRobinTests from "@/public/images/logos/logo-robintests.png";
import LogoDigbang from "@/public/images/logos/logo-digbang.png";
import LogoDigbangLight from "@/public/images/logos/logo-digbang-light.png";
import LogoClubnito from "@/public/images/logo-clubnito.png";

import ProjectFever from "@/public/images/project-fever.png";
import ProjectWorkoutAnytime from "@/public/images/project-workoutanytime.png";
import ProjectVeryBusy from "@/public/images/project-verybusy.png";
import ProjectMorpheus from "@/public/images/project-morpheus.png";
import ProjectKuen from "@/public/images/project-kuen.jpg";
import ProjectBSG from "@/public/images/project-bsg.png";
import ProjectSoCity from "@/public/images/project-socity.png";
import ProjectIlantHealth from "@/public/images/project-ilanthealth.png";
import ProjectSWAQ from "@/public/images/project-swaq.png";
import ProjectSevenStarling from "@/public/images/project-sevenstarling.png";
import ProjectPhoneEatsFirst from "@/public/images/project-pef.png";
import ProjectRolltag from "@/public/images/project-rolltag.png";


import {
  ExperienceDetails,
  ProjectDetails,
  TechDetails,
} from "@/lib/types";

export const EXTERNAL_LINKS = {
  GITHUB: "https://github.com/fnperez",
  GITHUB_REPO: "https://github.com/fnperez",
  FIGMA: "https://www.figma.com/@fnperez",
};

export const NAV_LINKS = [
  {
    label: "About",
    href: "#about",
  },
  {
    label: "Work",
    href: "#work",
  },
  {
    label: "Contact",
    href: "#contact",
  },
];

export const SOCIAL_LINKS = [
  {
    icon: Github,
    url: "https://github.com/fnperez",
  },
  {
    icon: Linkedin,
    url: "https://linkedin.com/in/fnperez",
  },
  {
    icon: Figma,
    url: "https://www.figma.com/@fnperez",
  },
];

export const TECHNOLOGIES: TechDetails[] = [
  {
    label: "JavaScript",
    logo: LogoJavascript,
    url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript",
  },
  {
    label: "TypeScript",
    logo: LogoTypescript,
    url: "https://www.typescriptlang.org/",
  },
  {
    label: "React",
    logo: LogoReact,
    url: "https://react.dev/",
  },
  {
    label: "React Native",
    logo: LogoReact,
    url: "https://reactnative.dev/",
  },
  {
    label: "Expo",
    logo: LogoExpo,
    darkModeLogo: LogoExpoLight,
    url: "https://expo.dev/",
  },
  {
    label: "Next.js",
    logo: LogoNextjs,
    url: "https://nextjs.org/",
  },
  {
    label: "Angular",
    logo: LogoAngular,
    url: "https://angular.dev/",
  },
  {
    label: "Redux",
    logo: LogoRedux,
    url: "https://redux.js.org/",
  },
  {
    label: "Zustand",
    logo: LogoZustand,
    url: "https://zustand.docs.pmnd.rs/",
  },
  {
    label: "Tailwind CSS",
    logo: LogoTailwindcss,
    url: "https://tailwindcss.com/",
  },
  {
    label: "Node.js",
    logo: LogoNodejs,
    url: "https://nodejs.org/en",
  },
  {
    label: "Nest.js",
    logo: LogoNest,
    url: "https://nestjs.com/",
  },
  {
    label: "Express.js",
    logo: LogoExpress,
    darkModeLogo: LogoExpressLight,
    url: "https://expressjs.com/",
  },
  {
    label: "Python",
    logo: LogoPython,
    url: "https://www.python.org/",
  },
  {
    label: "FastAPI",
    logo: LogoFastAPI,
    url: "https://fastapi.tiangolo.com/",
  },
  {
    label: "Socket.io",
    logo: LogoSocket,
    darkModeLogo: LogoSocketLight,
    url: "https://socket.io/",
  },
  {
    label: "PostgreSQL",
    logo: LogoPostgreSQL,
    url: "https://www.postgresql.org/",
  },
  {
    label: "Redis",
    logo: LogoRedis,
    url: "https://redis.io/",
  },
  {
    label: "Kafka",
    logo: LogoKafka,
    darkModeLogo: LogoKafkaLight,
    url: "https://kafka.apache.org/",
  },
  {
    label: "Docker",
    logo: LogoDocker,
    url: "https://www.docker.com/",
  },
  {
    label: "Kubernetes",
    logo: LogoKubernetes,
    url: "https://kubernetes.io/",
  },
  {
    label: "AWS",
    logo: LogoAWS,
    darkModeLogo: LogoAWSLight,
    url: "https://aws.amazon.com/",
  },
  {
    label: "Terraform",
    logo: LogoTerraform,
    url: "https://www.terraform.io/",
  },
  {
    label: "GitHub Actions",
    logo: LogoGithubActions,
    url: "https://github.com/features/actions",
  },
  {
    label: "Datadog",
    logo: LogoDatadog,
    url: "https://www.datadoghq.com/",
  },
  {
    label: "Sentry",
    logo: LogoSentry,
    darkModeLogo: LogoSentryLight,
    url: "https://sentry.io/",
  },
  {
    label: "Jest",
    logo: LogoJest,
    url: "https://jestjs.io/",
  },
  {
    label: "Git",
    logo: LogoGit,
    url: "https://git-scm.com/",
  },
  {
    label: "Claude",
    logo: LogoClaude,
    url: "https://claude.com/",
  },
];

export const EXPERIENCES: ExperienceDetails[] = [
  {
    company: "Fever",
    logo: LogoFever,
    darkModeLogo: LogoFeverLight,
    position: "Senior Full Stack Engineer",
    currentlyWorkHere: true,
    startDate: new Date(2025, 0),
    summary: [
      "Member of the B2B Partners team, building the tools Fever's partners use to run their white-label ticketing sites.",
      "Designed and built from scratch Fever's B2B Synthetic Monitoring service: uptime and DNS probes, multi-step transactional checks with network waterfalls stored in S3, and Lighthouse page-speed audits for partners' sites in production.",
      "Built an event-driven architecture where a scheduler dispatches jobs through Kafka to per-check-type workers, with an alerting system that confirms failures before notifying.",
      "Owned the service end-to-end in production: Kubernetes on EKS through ArgoCD, Jenkins CI/CD, Datadog APM, logs and monitors, and Sentry.",
      "Built the monitoring UI in Feverzone (Angular) and shipped a Static HTML pages editor for white-label sites with a CodeMirror 6 editor, an asset library and a sandboxed live preview.",
    ],
  },
  {
    company: "Amalgama",
    logo: LogoAmalgama,
    darkModeLogo: LogoAmalgamaLight,
    position: "Senior Full Stack Developer",
    currentlyWorkHere: true,
    startDate: new Date(2025, 0),
    summary: [
      "Back at Amalgama, working across several client projects in web, mobile and data.",
      "Workout Anytime: end-to-end analytics platform for a US gym franchise chain, with Python (dlt) extractors into Amazon Redshift, dbt models for financial metrics, Next.js dashboards, Terraform and AWS.",
      "VeryBusy: Hot Folders, XMP star ratings, an Asana integration, Stripe-based seat requests and dark mode for a retouching review platform.",
      "Morpheus: upgraded the heart-rate training app to Expo 54 and redesigned the Live Training and Workout Results screens with real-time zone charts.",
      "Atené Logistic and SimpleFit: ported a logistics core from Rails 4.2 to 7.1 with 70%+ test coverage, and delivered checkout features for a gym signup platform.",
    ],
  },
  {
    company: "Mahisoft Inc",
    logo: LogoMahisoft,
    darkModeLogo: LogoMahisoftLight,
    position: "Tech Lead & Mobile Developer",
    startDate: new Date(2024, 0),
    endDate: new Date(2025, 0),
    summary: [
      "Led a team of three engineers to build Kuen, a 0-1 product that helps users lend and borrow money from their close friends and family, owning the entire product pipeline.",
      "Configured third-party services such as Fastlane, Firebase, Sentry and AWS, as well as Google Play Store and App Store Connect.",
      "Set up GitHub Actions CI/CD in both the mobile and API repositories to run tests and deployments.",
      "Led product A/B testing, turning user feedback into a backlog of features, bugs and wishes to clarify the roadmap.",
      "Identified sprint bottlenecks such as blocking tasks, resulting in a 20% faster working pace in the following months.",
    ],
  },
  {
    company: "Clubnito",
    logo: LogoClubnito,
    darkModeLogo: LogoClubnito,
    logoAlt: "Clubnito logo",
    position: "Tech Lead & Mobile Developer",
    startDate: new Date(2023, 0),
    endDate: new Date(2024, 0),
    summary: [
      "Led the hiring process, conducting both behavioral and technical interviews, and onboarding.",
      "Led a team of three engineers to build a 0-1 product to create anonymous real-time chat rooms with friends, with text messages, audios, videos, likes and replies.",
      "Configured third-party services such as Fastlane, Firebase, Sentry and AWS, as well as Google Play Store and App Store Connect.",
      "Built the real-time chat infrastructure with websockets, Redis pub/sub and SQS queues for async tasks, prepared for 1M+ concurrent online users.",
    ],
  },
  {
    company: "Light-It",
    logo: LogoLightit,
    darkModeLogo: LogoLightitLight,
    position: "Senior Full Stack Developer",
    startDate: new Date(2022, 0),
    endDate: new Date(2023, 0),
    summary: [
      "Segno: collaborative music video app with subscriptions, WebSocket real-time updates and video/audio synchronization with ffmpeg.",
      "Seven Starling: built an orchestrator integrating Square, Stripe, ActiveCampaign, Acuity, CandidHealth and Healthie through webhooks, keeping HIPAA compliance.",
      "Ilant Health: synchronized services via webhooks and integrated ActiveCampaign for a digital health platform.",
      "Enabled Health: led the team building an MVP mobile app that connects to Bluetooth medical devices to gather patient metrics.",
    ],
  },
  {
    company: "Amalgama",
    logo: LogoAmalgama,
    darkModeLogo: LogoAmalgamaLight,
    position: "Full Stack Developer",
    startDate: new Date(2019, 0),
    endDate: new Date(2022, 0),
    summary: [
      "PhoneEatsFirst: mobile app architecture, social features, content sharing and UI design systems for a restaurant review social network.",
      "SoCity Abidjan: key app modules and UI/UX consistency across Android and iOS for a venue and events recommendation app.",
      "Rolltag: WebSocket-based live updates and MobX state management for a collaborative photo sharing platform.",
    ],
  },
  {
    company: "RobinTests",
    logo: LogoRobinTests,
    position: "Full Stack Developer",
    startDate: new Date(2019, 0),
    endDate: new Date(2019, 0),
    summary: [
      "Built and maintained the main web platform with PHP and CakePHP 2.x, and a REST API with Laravel 5.8 and Doctrine ORM.",
      "Created 2D browser games with React and TypeScript.",
      "Led the architecture of the platform's 2.0 version and built a Python/Flask API to process and analyze platform data.",
    ],
  },
  {
    company: "DigBang",
    logo: LogoDigbang,
    darkModeLogo: LogoDigbangLight,
    position: "Full Stack Developer",
    startDate: new Date(2013, 0),
    endDate: new Date(2019, 0),
    summary: [
      "Started my professional career building e-commerce platforms, social networks and custom CMSs with PHP, Laravel and React.",
      "Led small teams of 2-3 developers, coordinating tasks, mentoring teammates and taking part in client communication and delivery planning.",
    ],
  },
];

export const PROJECTS: ProjectDetails[] = [
  {
    name: "Fever · White-label Synthetic Monitoring",
    description:
      "Fever's B2B partners run their own white-label ticketing sites, and I designed and built from scratch the service that watches them in production: uptime and DNS probes, multi-step transactional checks with network waterfalls, and Lighthouse page-speed audits. A scheduler dispatches jobs through Kafka to per-check-type workers, and the alerting confirms a failure before notifying anyone. I also built the monitoring UI in the partners platform, with bulk actions and one-click baseline checks. The preview is a mockup with made-up partners and data.",
    url: "https://feverup.com/",
    previewImage: ProjectFever,
    technologies: [
      "Python",
      "FastAPI",
      "Kafka",
      "PostgreSQL",
      "Angular",
      "Kubernetes",
      "AWS",
      "Datadog",
    ],
  },
  {
    name: "Workout Anytime",
    description:
      "Data platform for a US gym franchise chain. I built an end-to-end analytics pipeline with Python extractors loading into Amazon Redshift, dbt models for the financial metrics (Operating EBITDA with intercompany eliminations, revenue by account), and Next.js dashboards with network KPIs and per-club details, on Terraform-managed AWS infrastructure with GitHub Actions CI/CD and automated AI code reviews. The preview is a mockup with sample data.",
    url: "https://www.workoutanytime.com/",
    previewImage: ProjectWorkoutAnytime,
    technologies: [
      "Python",
      "dbt",
      "Amazon Redshift",
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Terraform",
      "AWS",
    ],
  },
  {
    name: "VeryBusy",
    description:
      "Asset review and collaboration platform for photographers and creative studios. I built Hot Folders, which automatically uploads new files from a watched local folder through the File System Access API, star ratings read from embedded XMP metadata, an Asana integration to sync projects with tasks, the limited editor role and seat requests on top of Stripe billing, and dark mode based on semantic CSS tokens.",
    url: "https://verybusy.io/",
    previewImage: ProjectVeryBusy,
    technologies: [
      "React",
      "Redux",
      "MobX",
      "React Query",
      "Ruby on Rails",
      "Pusher",
      "Stripe",
    ],
  },
  {
    name: "Morpheus",
    description:
      "Heart-rate based training and recovery app that connects to a Bluetooth heart-rate monitor and syncs steps and sleep from Apple Health and Health Connect. I upgraded the app to Expo 54, redesigned the Live Training and Workout Results screens with real-time zone charts and animations, built the weekly and monthly workout views and weekly targets, and fixed background interval alerts and Bluetooth and health-data sync issues.",
    url: "https://apps.apple.com/us/app/morpheus-training/id1259741445",
    previewImage: ProjectMorpheus,
    technologies: [
      "React Native",
      "Expo",
      "Typescript",
      "NativeWind",
      "React Query",
      "Bluetooth LE",
      "HealthKit",
      "Sentry",
    ],
  },
  {
    name: "Kuen",
    description:
      "A 0-1 mobile app that helps people keep track of money lent to and borrowed from friends and family. I led a team of three engineers through the whole product pipeline: camera and push notifications, accept/reject flows, onboarding experiments and A/B testing, store releases with Fastlane, and CI/CD with GitHub Actions.",
    url: "https://kuen.mx/",
    previewImage: ProjectKuen,
    technologies: [
      "React Native",
      "Typescript",
      "Firebase",
      "Fastlane",
      "AWS",
      "Github Actions",
      "Sentry",
    ],
  },
  {
    name: "BeautyBarrage",
    description:
      "Developed a cross-platform workforce management app with a focus on usability and reliability. Implemented real-time background location tracking and key features such as check-in/check-out, time-off requests, and job surveys with multimedia input. Worked closely with designers, backend engineers, and product managers to ensure a seamless, user-centric experience, while maintaining quality and stability through thorough testing.",
    url: "https://www.beautybarrage.com/",
    previewImage: ProjectBSG,
    technologies: [
      "React Native",
      "Typescript",
      "Tailwindcss",
      "Redux Toolkit",
      "React Query",
      "Firebase",
      "Github Actions",
      "Sentry",
    ],
  },
  {
    name: "Ilant Health",
    description:
      "Ilant Health is an obesity treatment company that increases access to obesity treatment while reducing the total cost of care for employers and payers. I worked on the platform that collects patient information through guided forms and automates engagement with email/SMS campaigns, synchronizing services via webhooks and integrating ActiveCampaign.",
    url: "https://www.ilanthealth.com/",
    previewImage: ProjectIlantHealth,
    technologies: [
      "Next.js",
      "Typescript",
      "MobX",
      "Tailwindcss",
      "Node.js",
      "Express.js",
      "Sequelize",
    ],
  },
  {
    name: "Seven Starling",
    description:
      "Seven Starling is a digital platform making high-quality mental healthcare more accessible for new mothers and caregivers. I developed an orchestrator that integrates multiple third-party services through webhooks (Square, Stripe, ActiveCampaign, Acuity, CandidHealth, Healthie, among others) to synchronize data and automate workflows while keeping HIPAA compliance.",
    url: "https://www.sevenstarling.com/",
    previewImage: ProjectSevenStarling,
    technologies: ["PHP", "Laravel", "Docker", "Github Actions", "Sentry"],
  },
  {
    name: "SWAQ",
    description:
      "Together with 2 NY entrepreneurs, we built SWAQ!, a white labeled application that attaches enhanced custom video messages to physical gifts via printed QR codes using seamless back-end integration with on-line and in-store retail checkout platforms.",
    url: "https://swaq.co",
    previewImage: ProjectSWAQ,
    technologies: [
      "React",
      "Typescript",
      "Tailwindcss",
      "Redux Toolkit",
      "React Query",
      "PostgreSQL",
      "Firebase",
      "AWS Amplify",
      "Ruby on Rails",
      "Sentry",
    ],
  },
  {
    name: "PhoneEatsFirst",
    description:
      "Phone Eats First is an American startup that set out to revolutionize restaurant reviews. I continued the development of their app, contributing to the mobile architecture, social features, content sharing and UI design system, giving users an easy and fun way to share and explore restaurant reviews.",
    url: "#",
    previewImage: ProjectPhoneEatsFirst,
    technologies: [
      "React Native",
      "Redux",
      "Node.js",
      "Express.js",
      "Sequelize",
    ],
  },
  {
    name: "SoCity Abidjan",
    description:
      "Developed a white-label mobile platform that allowed users to discover nearby bars and access exclusive benefits. The app featured a real-time interactive map for navigation, favorites management, social presence sharing, and QR-based ordering for drinks and food. It was deployed across multiple venues, each customized with its own look & feel to match the client’s brand identity.",
    url: "https://apps.apple.com/us/app/socity-abidjan/id1369173826",
    previewImage: ProjectSoCity,
    technologies: [
      "React Native",
      "Redux",
      "React Native Elements",
      "React Native Paper",
      "Laravel",
    ],
  },
  {
    name: "Rolltag",
    description:
      "Chris, an entrepreneur from NY, came to us to develop an app that allows users to capture memorable experiences, allowing groups of friends and colleagues to create collaborative albums of photos and videos in real time.",
    url: "https://appshunter.io/ios/app/1599026515",
    previewImage: ProjectRolltag,
    technologies: [
      "React Native",
      "MobX",
      "WebSockets",
      "Node.js",
      "Express.js",
      "Sequelize",
    ],
  },
];
