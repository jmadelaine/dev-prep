import { Link, Outlet } from "@tanstack/react-router";
import "./App.css";

type Task = {
  id: string;
  title: string;
  summary: string;
  status: "ready" | "planned";
  route?: string;
  skills: string[];
};

const tasks: Task[] = [
  {
    id: "terminal-basics",
    title: "Terminal basics",
    summary:
      "Navigate a project, list files, and create folders from the command line.",
    status: "ready",
    route: "/tasks/terminal-basics",
    skills: ["ls", "cd", "mkdir"],
  },
  {
    id: "git-first-branch",
    title: "First branch and commit",
    summary:
      "Create a feature branch, make a focused change, inspect the diff, and commit it cleanly.",
    status: "ready",
    route: "/tasks/git-first-branch",
    skills: ["status", "branch", "diff", "add", "commit"],
  },
  {
    id: "pull-request-flow",
    title: "Pull request flow",
    summary:
      "Open a PR, check the diff, write clear notes, and merge the branch.",
    status: "ready",
    route: "/tasks/pull-request-flow",
    skills: ["PRs", "reviews", "merge readiness"],
  },
];

export function AppLayout() {
  return (
    <div className="app-shell">
      <header className="site-header">
        <Link to="/" className="brand" aria-label="Dev Prep home">
          Dev Prep
        </Link>
        <nav aria-label="Primary navigation">
          <Link
            to="/"
            activeProps={{ className: "nav-link active" }}
            className="nav-link"
          >
            Tasks
          </Link>
        </nav>
      </header>
      <main>
        <Outlet />
      </main>
    </div>
  );
}

export function TaskIndexPage() {
  return (
    <section className="page task-index">
      <div className="page-heading">
        <p className="eyebrow">First software job prep</p>
        <h1>Practice challenges</h1>
        <p>
          Small tasks that build confidence with team workflows, command-line
          habits, Git, React, debugging, and communication.
        </p>
      </div>

      <div className="task-list" aria-label="Practice task list">
        {tasks.map((task, index) => (
          <article className="task-card" key={task.id}>
            <div className="task-card-header">
              <span className="task-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className={`status ${task.status}`}>{task.status}</span>
            </div>
            <h2>{task.title}</h2>
            <p>{task.summary}</p>
            <div className="skill-list" aria-label={`${task.title} skills`}>
              {task.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
            {task.route ? (
              <Link to={task.route} className="task-link">
                Open challenge
              </Link>
            ) : (
              <span className="task-link disabled">Coming later</span>
            )}
          </article>
        ))}
      </div>
    </section>
  );
}

export function TerminalBasicsTaskPage() {
  return (
    <section className="page task-detail">
      <Link to="/" className="back-link">
        Back to tasks
      </Link>

      <div className="page-heading compact">
        <p className="eyebrow">Challenge 01</p>
        <h1>Terminal basics</h1>
        <p>
          Complete this from a terminal inside the repo. The goal is to prove
          you can move around, list files and folders, and create folders
          without relying on the editor file tree.
        </p>
      </div>

      <div className="challenge-grid">
        <section className="challenge-panel">
          <h2>Scenario</h2>
          <p>
            You have joined a project and need to get oriented without relying
            on the editor file tree. Look around the project, move between
            folders, and create a place for your own notes.
          </p>
        </section>

        <section className="challenge-panel">
          <h2>Rules</h2>
          <ul>
            <li>Use the terminal for every file and folder operation.</li>
            <li>Do not use Finder, Explorer, or the editor file tree.</li>
            <li>Keep commands simple enough that you can explain each one.</li>
          </ul>
        </section>

        <section className="challenge-panel wide">
          <h2>Tasks</h2>
          <ol>
            <li>List the files in the repo root, including hidden files.</li>
            <li>
              Move into the <code>src</code> folder, then back to the repo root.
            </li>
            <li>
              Create a folder called <code>notes</code>.
            </li>
            <li>
              Move into <code>notes</code>, then back to the repo root.
            </li>
            <li>
              List the repo root again and confirm the <code>notes</code> folder
              exists.
            </li>
          </ol>
        </section>

        <section className="challenge-panel wide">
          <h2>Done when</h2>
          <ul>
            <li>
              The <code>notes</code> folder exists in the repo.
            </li>
            <li>
              You can explain what <code>ls</code>, <code>cd</code>, and{" "}
              <code>mkdir</code> do.
            </li>
            <li>You can move into a folder and back out again.</li>
            <li>
              You can explain the difference between a relative and absolute
              path.
            </li>
          </ul>
        </section>
      </div>
    </section>
  );
}

function BranchPracticeCard() {
  return (
    <div className="change-target">
      <p>
        Replace this text with a button that shows "On" when toggled on and
        "Off" when toggled off.
      </p>
    </div>
  );
}

export function GitFirstBranchTaskPage() {
  return (
    <section className="page task-detail">
      <Link to="/" className="back-link">
        Back to tasks
      </Link>

      <div className="page-heading compact">
        <p className="eyebrow">Challenge 02</p>
        <h1>First branch and commit</h1>
        <p>
          Make a small React change on a feature branch, inspect what changed,
          and commit only the files related to that work.
        </p>
      </div>

      <div className="challenge-grid">
        <section className="challenge-panel">
          <h2>Scenario</h2>
          <p>
            A teammate has left placeholder text in the card below. Treat it
            like a small ticket: branch first, replace the placeholder with the
            requested button, check your work, then commit it with a clear
            message.
          </p>
        </section>

        <section className="challenge-panel">
          <h2>Rules</h2>
          <ul>
            <li>Start from a clean working tree.</li>
            <li>Create a feature branch before editing code.</li>
            <li>Keep the change focused on this challenge page.</li>
            <li>Inspect the diff before staging anything.</li>
          </ul>
        </section>

        <section className="challenge-panel wide">
          <BranchPracticeCard />
        </section>

        <section className="challenge-panel wide">
          <h2>Tasks</h2>
          <ol>
            <li>Check the current git status.</li>
            <li>Create and switch to a new feature branch.</li>
            <li>
              Edit <code>BranchPracticeCard</code> in <code>src/App.tsx</code>.
            </li>
            <li>
              Replace the placeholder paragraph with a button that uses React
              state.
            </li>
            <li>
              The button should start as <code>Off</code>, then switch between{" "}
              <code>On</code> and <code>Off</code> each time you click it.
            </li>
            <li>
              Inspect the diff and confirm it only contains the intended change.
            </li>
            <li>Stage the relevant files.</li>
            <li>Commit the change with a short, specific commit message.</li>
          </ol>
        </section>

        <section className="challenge-panel wide">
          <h2>Done when</h2>
          <ul>
            <li>
              You are on a feature branch, not <code>main</code>.
            </li>
            <li>
              The placeholder paragraph in <code>BranchPracticeCard</code> has
              been replaced with a button.
            </li>
            <li>
              The button starts with the text <code>Off</code>.
            </li>
            <li>
              Clicking the button switches the text between <code>On</code> and{" "}
              <code>Off</code>.
            </li>
            <li>The toggle is implemented with React state.</li>
            <li>The work is committed with a clear message.</li>
          </ul>
        </section>
      </div>
    </section>
  );
}

export function PullRequestFlowTaskPage() {
  return (
    <section className="page task-detail">
      <Link to="/" className="back-link">
        Back to tasks
      </Link>

      <div className="page-heading compact">
        <p className="eyebrow">Challenge 03</p>
        <h1>Pull request flow</h1>
        <p>
          Practice the normal PR path: prepare a branch for review, write a
          useful PR description, check that it is ready, and merge it.
        </p>
      </div>

      <div className="challenge-grid">
        <section className="challenge-panel">
          <h2>Scenario</h2>
          <p>
            You have finished the toggle button from Challenge 02 and need to
            get it reviewed. Before asking for review, make sure the branch diff
            is clean and the PR description gives reviewers the context they
            need.
          </p>
        </section>

        <section className="challenge-panel">
          <h2>Rules</h2>
          <ul>
            <li>Use the feature branch from Challenge 02.</li>
            <li>Do not add unrelated formatting or refactors.</li>
            <li>Read the diff before asking for review.</li>
            <li>Only merge once the PR is ready.</li>
          </ul>
        </section>

        <section className="challenge-panel wide">
          <h2>Tasks</h2>
          <ol>
            <li>Confirm you are on the feature branch from Challenge 02.</li>
            <li>
              Compare your branch against <code>main</code>.
            </li>
            <li>
              Fill in the PR notes so a reviewer can understand what changed.
            </li>
            <li>Open the pull request.</li>
            <li>Confirm the PR only includes the intended branch changes.</li>
            <li>
              Merge the pull request into <code>main</code>.
            </li>
            <li>
              Return to <code>main</code> and confirm it includes the merged
              work.
            </li>
          </ol>
        </section>

        <section className="challenge-panel wide">
          <h2>Done when</h2>
          <ul>
            <li>The PR description clearly explains what changed.</li>
            <li>The PR diff only includes the intended branch changes.</li>
            <li>
              The pull request has been merged into <code>main</code>.
            </li>
            <li>
              Your local <code>main</code> branch includes the merged work.
            </li>
          </ul>
        </section>
      </div>
    </section>
  );
}
