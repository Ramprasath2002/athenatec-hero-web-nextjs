import Image from "next/image";
import Link from "next/link";
import "./accelerator-portfolio.scss";

const portfolioGroups = [
  {
    category: "Engineering Change Management",
    accelerators: [
      {
        title: "ECO Redliner",
        image:
          "/assets/images/improvement-success-planning-ideas-research-scaled-e1750766063422.webp",
        description: {
          what: "Compares product structures, routings, and key master data across revisions and visually highlights changes.",
          why: "Eliminates manual redlining by providing a digital, visual record of differences—backed by downloadable reports for review and approvals.",
          impact:
            "Identifies downstream impacts of changes across BOMs, routings, and operations—enabling proactive decision-making before deployment.",
        },
      },
      {
        title: "Master Data Migrator",
        image:
          "/assets/images/businessman-using-laptop-while-showing-icon-cloud-files-technology-innovation-virtual-screen-concept-data-management-system-scaled-1.webp",
        description: {
          what: "Automatically transfers and syncs updated master data across MES systems after change approvals.",
          why: "Reduces effort, ensures data consistency across platforms, and includes a detailed export of migrated fields for traceability.",
          impact:
            "Minimizes synchronization errors and data inconsistency across MES instances, ensuring seamless compliance and traceability.",
        },
      },
      {
        title: "Automation Scripting Tool",
        image:
          "/assets/images/futuristic-robot-artificial-intelligence-concept-scaled-1.webp",
        description: {
          what: "Executes automated test scripts for validating rule configurations, field behaviours, and system readiness during ECO implementation.",
          why: "Accelerates deployment while maintaining control. Every run generates a downloadable report for quality and audit teams.",
          impact:
            "Speeds up validation cycles and ensures system reliability by finding potential execution defects early.",
        },
      },
    ],
  },
];

const shopFloorBenefits = [
  "Reduce operator movement",
  "Improve real-time data capture",
  "Perform barcode scanning and MES transactions on handheld devices",
  "Reduce workstation dependency",
  "Minimize cable clutter",
];

export default function AcceleratorPortfolioSection({
  title = "Athena Purpose Built Manufacturing Accelerators",
}: {
  title?: string;
}) {
  return (
    <section className="accelerator-portfolio" id="accelerator-portfolio">
      <div className="container">
        <h2 className="section-title">{title}</h2>

        <div className="portfolio-group">
          <h3 className="group-title">
            Shop Floor Productivity
            <span className="group-badge">Featured</span>
          </h3>

          <div className="featured-accelerator">
            <div className="featured-image-wrapper">
              <Image
                src="/assets/images/shopfloor-mobility.webp"
                alt="Shop Floor Mobility Accelerator"
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="card-image"
              />
              <span className="new-badge">New</span>
            </div>

            <div className="featured-content">
              <h4>Shop Floor Mobility Accelerator</h4>
              <p className="featured-tagline">
                Bring MES directly to the point of work.
              </p>

              <ul className="benefit-list">
                {shopFloorBenefits.map((benefit) => (
                  <li key={benefit}>{benefit}</li>
                ))}
              </ul>

              <div className="cta-row">
                <Link
                  href="/athena-accelerator-get-a-demo"
                  className="primary-btn"
                >
                  Watch Demo
                  <span className="arrow">→</span>
                </Link>
                <Link href="/accelerators" className="text-link">
                  Learn More
                </Link>
              </div>
            </div>
          </div>
        </div>

        {portfolioGroups.map((group) => (
          <div className="portfolio-group" key={group.category}>
            <h3 className="group-title">{group.category}</h3>
            <div className="card-grid">
              {group.accelerators.map((item) => (
                <div className="accelerator-card" key={item.title}>
                  <div className="image-wrapper">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                      className="card-image"
                    />
                  </div>
                  <div className="card-content">
                    <h4>{item.title}</h4>
                    <div className="space-y-4 mt-3">
                      <div>
                        <strong className="block font-bold mb-0.5">
                          What it does:
                        </strong>
                        <p>{item.description.what}</p>
                      </div>
                      <div>
                        <strong className="block font-bold mb-0.5">
                          Why it matters:
                        </strong>
                        <p>{item.description.why}</p>
                      </div>
                      {item.description.impact && (
                        <div>
                          <strong className="block font-bold mb-0.5">
                            Impact analysis:
                          </strong>
                          <p>{item.description.impact}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
