import { useRef, useState } from "react";
import styles from "./Engineering.module.css";

const paths = {
  scope: "M6 3h12a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2ZM8 8h8M8 12h8M8 16h4",
  ui: "M5 4h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2ZM3 9h18M9 9v11",
  api: "m7 7-5 5 5 5M17 7l5 5-5 5M14 4l-4 16",
  qa: "M9 3h6M10 3v6l-6 9a2 2 0 0 0 2 3h12a2 2 0 0 0 2-3l-6-9V3M8 13h8",
  review: "M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0ZM15 15l6 6",
  release: "M12 16V3m-6 6 6-6 6 6M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4",
  done: "m4 12 5 5L20 6",
  back: "m14 6-6 6 6 6",
  next: "M3 12h18m-7-7 7 7-7 7",
  restart: "M4 10a8 8 0 1 1 1 7M4 4v6h6",
};

function Icon({ name }) {
  return (
    <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none"
      stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round">
      <path d={paths[name]} />
    </svg>
  );
}

const nodes = [
  { stage: 0, icon: "scope", label: "Scope" },
  { stage: 1, icon: "ui", label: "UI", y: "23%" },
  { stage: 1, icon: "api", label: "API", y: "77%" },
  { stage: 2, icon: "qa", label: "QA" },
  { stage: 3, icon: "review", label: "Review" },
  { stage: 4, icon: "release", label: "Release" },
];

// Each stage spans 20% of the canvas. The two build paths converge before QA.
const routes = [
  { stage: 1, route: "M100 100C200 100 200 46 300 46" },
  { stage: 1, route: "M100 100C200 100 200 154 300 154" },
  { stage: 2, route: "M300 46C400 46 400 100 500 100" },
  { stage: 2, route: "M300 154C400 154 400 100 500 100" },
  { stage: 3, route: "M500 100H700" },
  { stage: 4, route: "M700 100H900" },
];

function Workflow({ step }) {
  return (
    <div className={styles.workflow} aria-hidden="true">
      <svg className={styles.lines} viewBox="0 0 1000 200" preserveAspectRatio="none">
        {routes.map(({ stage, route }) => (
          <g key={route}>
            <path d={route} />
            <path d={route} pathLength="1" className={styles.progress}
              strokeDasharray="1" strokeDashoffset={step >= stage ? 0 : 1} />
          </g>
        ))}
      </svg>
      {nodes.map(({ stage, icon, label, y = "50%" }) => (
        <div key={icon} className={styles.node} style={{ left: (10 + stage * 20) + "%", top: y }}
          data-state={step === stage ? "active" : step > stage ? "done" : "pending"}>
          <Icon name={step > stage ? "done" : icon} />
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
}

function getSteps(commit) {
  return [
    {
      title: "Set the scope",
      detail: "I ask for a CSV of hours worked between two dates. James passes my request to Cody, who assigns the work.",
    },
    commit === 1 ? {
      title: "Build in parallel",
      detail: "Alex adds the export button and date picker while Henry builds the API that returns the CSV.",
    } : {
      title: `Commit ${commit} needs fresh checks`,
      detail: "Changing the code clears both approvals. Marcus must run QA again before Edward can review the new commit.",
    },
    {
      title: `Commit ${commit} passed QA`,
      detail: "Marcus tests the date filter and checks that the hours in the CSV match the timesheet.",
    },
    {
      title: `Commit ${commit} passed review`,
      detail: "Edward reviews the exact commit Marcus tested. Try changing the code to see what happens to both checks.",
    },
    {
      title: "Approve the release",
      detail: `GitHub CI passes on commit ${commit}. I give final approval before deployment to Railway.`,
    },
  ];
}

export default function Engineering() {
  const [step, setStep] = useState(0);
  const [commit, setCommit] = useState(1);
  const nextButton = useRef(null);
  const steps = getSteps(commit);
  const last = step === steps.length - 1;

  function changeCode() {
    setCommit(commit + 1);
    setStep(1);
    nextButton.current.focus();
  }

  function advance() {
    if (last) setCommit(1);
    setStep(last ? 0 : step + 1);
  }

  return (
    <section className={`section-wrap ${styles.section}`} id="engineering"
      aria-labelledby="engineering-title" tabIndex={-1}>
      <div className={styles.intro}>
        <h2 id="engineering-title">How I build with AI agents</h2>
        <p>
          I built a dashboard to coordinate AI coding agents. They can build the interface
          and API in parallel while I track progress in Slack. I check the QA and review
          results for the same commit before I approve a release.
        </p>
      </div>
      <div className={styles.demo} role="group" aria-labelledby="demo-title">
        <div className={styles.header}>
          <div className={styles.product}>
            <svg width="42" height="42" viewBox="0 0 40 40" aria-hidden="true">
              <defs>
                <linearGradient id="command-blue" x2=".8" y2="1">
                  <stop stopColor="#4ed1ff" />
                  <stop offset=".45" stopColor="#1776fc" />
                  <stop offset="1" stopColor="#2040d8" />
                </linearGradient>
              </defs>
              <rect width="40" height="40" rx="12" fill="url(#command-blue)" />
              <path d="M16 10 10 30m20-20-6 20M13 20h14" stroke="white" strokeWidth="6" strokeLinecap="round" />
            </svg>
            <h3 id="demo-title">Agent Command Center</h3>
          </div>
          <div className={styles.metadata}>
            <span>Timesheet export demo</span>
            <span>Step {step + 1} of {steps.length}</span>
          </div>
        </div>
        <Workflow step={step} />
        <div className={styles.footer}>
          <div role="status" aria-atomic="true">
            <h4>{steps[step].title}</h4>
            <p>{steps[step].detail}</p>
          </div>
          <div className={styles.actions}>
            {step === 3 && (
              <button type="button" className={styles.change} onClick={changeCode}>Change code</button>
            )}
            <button type="button" className={styles.back} aria-label="Previous step"
              disabled={step === 0} onClick={() => setStep(step - 1)}>
              <Icon name="back" />
            </button>
            <button type="button" className={styles.advance} ref={nextButton} onClick={advance}>
              {last ? "Restart demo" : "Next step"}
              <Icon name={last ? "restart" : "next"} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
