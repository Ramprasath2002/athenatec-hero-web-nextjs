import HeroSection from "../components/HeroSection";
import "./accelerator.scss";
import CTASection from "../components/CTASection";
import AcceleratorPortfolioSection from "../components/AcceleratorPortfolioSection";
import type { Metadata } from "next";
import InternalLinkCluster, {
  manufacturingSeoLinks,
} from "@/app/components/seo/InternalLinkCluster";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Manufacturing MES Accelerators | Athenatec",
  description:
    "Extend your MES investment with Athenatec accelerators for change management, quality validation, and shop-floor mobility.",
  path: "/accelerators",
  image: "/assets/images/AMA.webp",
  keywords: [
    "MES accelerators",
    "extend MES capabilities",
    "engineering change management software",
    "MES automated testing",
    "Shop Floor mobility",
    "manufacturing execution system add-ons",
  ],
});

 
const IconExtend = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M14 24h20M28 14l10 10-10 10"
      stroke="#17ace4"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <circle cx="10" cy="24" r="4" stroke="#1c4584" strokeWidth="3" />
  </svg>
);

const IconAccelerate = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M8 34 20 22l6 6 14-14"
      stroke="#17ace4"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      d="M32 14h8v8"
      stroke="#1c4584"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconInvestment = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path
      d="M24 6 40 14v10c0 10-7 16-16 18C15 40 8 34 8 24V14L24 6Z"
      stroke="#1c4584"
      strokeWidth="3"
      strokeLinejoin="round"
    />
    <path
      d="M18 24l4 4 8-8"
      stroke="#17ace4"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

const IconTimeToValue = () => (
  <svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">
    <circle cx="24" cy="26" r="14" stroke="#1c4584" strokeWidth="3" />
    <path
      d="M24 18v8l6 4"
      stroke="#17ace4"
      strokeWidth="3"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path d="M17 6h14" stroke="#1c4584" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

/* ---------- Content ---------- */

const valueProps = [
  {
    icon: IconExtend,
    title: "Extend MES Capabilities",
    description: "Enhance your existing MES without heavy customization.",
  },
  {
    icon: IconAccelerate,
    title: "Accelerate Operations",
    description: "Reduce manual effort and improve execution speed.",
  },
  {
    icon: IconInvestment,
    title: "Maximize Existing Investments",
    description: "Continue leveraging your current MES.",
  },
  {
    icon: IconTimeToValue,
    title: "Faster Time to Value",
    description:
      "Purpose-built solutions delivering measurable business outcomes.",
  },
];

const outcomeTiles = [
  "Improve Operator Productivity",
  "Reduce Manual Engineering Effort",
  "Improve Data Accuracy",
  "Accelerate Manufacturing Execution",
  "Protect Existing MES Investments",
  "Purpose Built by Manufacturing Experts",
];

export default function EcoAccelerator() {
  return (
    <>
      <HeroSection
        title="Purpose Built Manufacturing Accelerators"
        description="Extend your MES beyond standard functionality with purpose-built accelerators that improve engineering change management, Shop Floor productivity, quality validation, and operational efficiency—without replacing your existing MES."
        image="/assets/images/athena-accelerators-poster.webp"
        align="left"
        buttonText="Explore Our Accelerators"
        buttonLink="#accelerator-portfolio"
        secondaryButtonText="Request a Demo"
        secondaryButtonLink="/athena-accelerator-get-a-demo"
      />

      <section className="why-athena">
        <div className="container">
          <h2 className="section-title">Why Athena Accelerators</h2>
          <div className="value-grid">
            {valueProps.map((item) => (
              <div className="value-card" key={item.title}>
                <div className="value-icon">{item.icon()}</div>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <AcceleratorPortfolioSection />

      <section className="why-customers">
        <div className="container">
          <h2 className="section-title">Why Customers Choose Athena</h2>
          <div className="outcome-grid">
            {outcomeTiles.map((outcome) => (
              <div className="outcome-tile" key={outcome}>
                <p>{outcome}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* <InternalLinkCluster
        links={manufacturingSeoLinks}
        title="Use accelerators inside a broader MES implementation roadmap"
        description="Connect ECO automation with MES implementation services, Siemens Opcenter, Oracle Agile PLM, Oracle Cloud ERP, and manufacturing case studies."
      /> */}

      <CTASection
        title={
          <>
            Unlock More Value <br /> from Your MES
          </>
        }
        description="Discover how Athena Manufacturing Accelerators help manufacturers improve productivity, simplify operations, and extend the value of their MES investment."
        buttonText="Schedule a Demo"
        buttonLink="/athena-accelerator-get-a-demo"
        note="We typically respond within 24 hours."
        backgroundImage="/assets/images/new-req.webp"
      />
    </>
  );
}
