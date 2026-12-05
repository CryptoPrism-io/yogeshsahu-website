import Link from "next/link";
import { PROFILE } from "@/data/profile";
import { RUBRIC } from "@/data/rubric";
import { CheckBox } from "@/components/grader/Check";
import AskLink from "./AskLink";

const { hire, links } = PROFILE;

const COLUMNS = [
  { title: "What I do", items: hire.whatIDo },
  { title: "How I work", items: hire.howIWork },
  { title: "Open to", items: hire.openTo },
];

/** The ink footer. `full` is the home finale with the verdict and the three lists; inner pages get the short form. */
export default function SiteFooter({ full = false }: { full?: boolean }) {
  return (
    <footer id="hire" className={`hire on-ink${full ? "" : " hire--inner"}`}>
      {full && (
        <p className="check hire__verdict mono" data-verdict data-live data-state="pass">
          <CheckBox />
          <span>
            <span data-verdict-count>{RUBRIC.length}</span> of {RUBRIC.length} checks passed
          </span>
        </p>
      )}
      <h2 className="hire__title">Work with me</h2>
      <AskLink ask="email" from={full ? "home_footer" : "footer"} className="hire__email draw draw--rest">
        {links.email}
      </AskLink>
      {full && (
        <div className="hire__cols">
          {COLUMNS.map((c) => (
            <div key={c.title}>
              <h3>{c.title}</h3>
              <ul>
                {c.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      )}
      <div className="hire__links">
        <AskLink ask="resume" from={full ? "home_footer" : "footer"} className="btn">
          Download resume (PDF)
          <span className="btn__arrow" aria-hidden="true">&rarr;</span>
        </AskLink>
        <a className="draw" href={links.linkedin} target="_blank" rel="noopener noreferrer">
          LinkedIn
        </a>
        <a className="draw" href={links.github} target="_blank" rel="noopener noreferrer">
          GitHub
        </a>
        <Link className="draw" href="/resources">
          Resources
        </Link>
      </div>
      <div className="hire__base">
        <span>Yogesh Sahu, 2026</span>
        <span>Set in Switzer and JetBrains Mono</span>
      </div>
    </footer>
  );
}
