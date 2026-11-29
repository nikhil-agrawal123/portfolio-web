import { Home, User, Briefcase, Code2, Mail, Trophy, FlaskConical, BookOpen } from "lucide-react";
import { NavBar } from "@/components/ui/tubelight-navbar";
import { HeroParallax } from "@/components/ui/hero-parallax";
import { Timeline } from "@/components/ui/timeline";
import { TechStack } from "@/components/ui/tech-stack";
import { Contact2 } from "@/components/ui/contact-2";
import { Achievements } from "@/components/ui/achievements";
import { Experience } from "@/components/ui/experience";

const resumeLink = 'https://drive.google.com/file/d/1rFKkU9XG5jgKwvgSWjS3XN5yC2ivaCky/view?usp=drivesdk';

const navItems = [
  { name: "Home", url: "#home", icon: Home },
  { name: "Skills", url: "#skills", icon: Code2 },
  { name: "Experience", url: "#experience", icon: FlaskConical },
  { name: "About", url: "#about", icon: User },
  { name: "Awards", url: "#achievements", icon: Trophy },
  { name: "Contact", url: "#contact", icon: Mail },
  { name: "Blog", url: "/blog", icon: BookOpen },
  { name: "Resume", url: resumeLink, icon: Briefcase },
];

const products = [
  {
    title: "Health Chat Nexus",
    link: "https://health-chat-nexus.vercel.app/",
    thumbnail: "healthChat.png",
  },
  {
    title: "College ERP System",
    link: "https://github.com/nikhil-agrawal123/ERP-project",
    thumbnail: "CollegeERP.png",
  },
  {
    title: "Simple C Scheduler",
    link: "https://github.com/nikhil-agrawal123/scheduler",
    thumbnail: "scheduler.png",
  },
  {
    title: "LinkedIn Automation with n8n",
    link: "https://github.com/nikhil-agrawal123/LinkedIn-automation-with-n8n",
    thumbnail: "automation.png",
  },
  {
    title: "Deepfake Image Detection",
    link: "https://github.com/nikhil-agrawal123/deepfake-detection",
    thumbnail: "deepfake.png",
  },
  {
    title: "Time Series Cloud Forecasting",
    link: "https://github.com/nikhil-agrawal123/ISRO_BAH",
    thumbnail: "timeseries.png",
  },
  {
    title: "Python Assembly Interpreter",
    link : "https://github.com/nikhil-agrawal123/CO_project",
    thumbnail: "assembly.png",
  },{
    title: "Explainable RAG System",
    link: "https://github.com/nikhil-agrawal123/Explainable-Rag-System",
    thumbnail: "rag.png",
  },
  {
    title: "Cloud Diffusion Model",
    link: "https://github.com/nikhil-agrawal123/Cloud-diffusion",
    thumbnail: "manymore.png",
  },
  {
    title: "Gridlock — Traffic Prediction",
    link: "https://github.com/nikhil-agrawal123/gridlock",
    thumbnail: "gridlock.svg",
  },
];

const timelineData = [
  {
    title: "2026 - Present",
    content: (
      <div>
        <p className="text-foreground/80 text-xs md:text-sm font-normal mb-8">
          Undergraduate Research Intern at FlameNLP (IIIT Delhi), advised by Prof. Md. Shad Akhtar — working on
          mechanistic interpretability and safety alignment of large language models.
        </p>
        <ul className="list-disc list-inside text-foreground/80 text-xs md:text-sm font-normal mb-8 space-y-2">
          <li>Paper under double-blind review at a major ML conference: <em>Safety Alignment is Context-Blind: Models Detect Distress but Do Not Act on It</em>.</li>
          <li>Built TrafficSense (Gridlock), an event-driven congestion engine fusing live speed feeds, weather and a CatBoost risk model over a graph of the road network.</li>
          <li>Shipped a role-based College ERP in Java + MySQL with timed registration windows and one-click backup/restore.</li>
        </ul>
      </div>
    ),
  },
  {
    title: "2025 - 2026",
    content: (
      <div>
        <p className="text-foreground/80 text-xs md:text-sm font-normal mb-8">
          Led development of multiple full-stack and AI/ML applications while taking on web development leadership roles.
        </p>
        <ul className="list-disc list-inside text-foreground/80 text-xs md:text-sm font-normal mb-8 space-y-2">
          <li>Web Development Lead, E-Cell IIIT Delhi — leading end-to-end development of core digital platforms for E-Summit 2025, IIIT Delhi's flagship entrepreneurship event.</li>
          <li>Development Lead, Esya (IIIT Delhi Tech Fest 2025) — architected and shipped a 3D animated interactive website independently, from design to deployment.</li>
          <li>Won HackLLM 2025 among 200+ teams with a pipeline to detect and mitigate LLM hallucinations; ranked top 2.4% nationally in the Google GDG Solution Challenge.</li>
          <li>Built an explainable RAG system with hybrid dense + BM25 retrieval and cross-encoder reranking, a conditional diffusion model for INSAT satellite imagery (SSIM +30–40% over a shallow-CNN baseline), and a Grad-CAM deepfake detector at 91% validation accuracy.</li>
          <li>Exploring DSA concepts to strengthen problem-solving skills on LeetCode.</li>
        </ul>
        <div className="grid grid-cols-2 gap-4">
          <img
            src="deepfake.png"
            alt="deepfake detection"
            className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
          />
          <img
            src="ecell.png"
            alt="ecell website"
            className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
          />
          <img
            src="healthChat.png"
            alt="=health chat nexus"
            className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
          />
        </div>
      </div>
    ),
  },
  {
    title: "2024",
    content: (
      <div>
        <p className="text-foreground/80 text-lg md:text-lg font-normal mb-8">
          Started learning web development and AI/ML concepts through online courses and personal projects.
        </p>
        <ul className="list-disc list-inside text-foreground/80 text-xs md:text-sm font-normal mb-8 space-y-2">
          <li>Created a small clone of Amazon UI.</li>
          <li>Build and explored some basic Backend projects using Node.js and FastAPI.</li>
        </ul>
        <div className="grid grid-cols-2 gap-4">
          <img
            src="amazon.png"
            alt="amazon clone"
            className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
          />
          <img
            src="fast.png"
            alt="fastapi backend"
            className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
          />
          <img
            src="grader.png"
            alt="project grader"
            className="rounded-lg object-cover h-20 md:h-44 lg:h-60 w-full shadow-[0_0_24px_rgba(34,_42,_53,_0.06),_0_1px_1px_rgba(0,_0,_0,_0.05),_0_0_0_1px_rgba(34,_42,_53,_0.04),_0_0_4px_rgba(34,_42,_53,_0.08),_0_16px_68px_rgba(47,_48,_55,_0.05),_0_1px_0_rgba(255,_255,_255,_0.1)_inset]"
          />
        </div>
      </div>
    ),
  },
  {
    title: "2023 - 2024",
    content: (
      <div>
        <p className="text-foreground/80 text-xs md:text-lg font-normal mb-4">
          Completed my class 12th and cleared JEE Advance starting my Journey with Computer Science and Applied Mathamatics in IIIT-Delhi.
        </p>
      </div>
    ),
  },
];

const profileData = {
  name: "Nikhil Agrawal",
  title: "LLM Interpretability & AI Safety Researcher | Full Stack Developer",
  location: "Delhi, India",
  avatar: "portfolio.jpg",
  bio: "CS + Applied Maths undergrad at IIIT Delhi researching why aligned language models detect user distress but still answer — and building the systems around that work.",
  socials: {
    github: "https://github.com/nikhil-agrawal123",
    linkedin: "https://www.linkedin.com/in/nikhil-agrawal-6b238831a/",
    email: "nikhilagrawal6448@gmail.com",
  },
};

const Index = () => {
  return (
    <div className="min-h-screen w-full">
      <NavBar items={navItems} />
      <section id="home" className="relative">
        <HeroParallax products={products} profile={profileData} />
      </section>
      <section id="skills" className="relative">
        <TechStack />
      </section>
      <section id="experience" className="relative">
        <Experience />
      </section>
      <section id="about" className="relative">
        <Timeline data={timelineData} />
      </section>
      <section id="achievements" className="relative">
        <Achievements />
      </section>
      <section id="contact" className="relative">
        <Contact2
          title="Get In Touch"
          description="I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision."
          phone="+91 9811782270"
          email="nikhilagrawal6448@gmail.com"
          web={{ label: "Nikhil Agrawal", url: "https://nikhils.dev/" }}
        />
      </section>
    </div>
  );
};

export default Index;
