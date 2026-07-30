import { Link, Outlet } from '@tanstack/react-router';
import { useState } from 'react';
import './App.css';

type Task = {
  id: string;
  title: string;
  summary: string;
  status: 'ready' | 'planned';
  route?: string;
  skills: string[];
};

const tasks: Task[] = [
  {
    id: 'terminal-basics',
    title: 'Terminal basics',
    summary: 'Navigate a project, list files, and create folders from the command line.',
    status: 'ready',
    route: '/tasks/terminal-basics',
    skills: ['ls', 'cd', 'mkdir'],
  },
  {
    id: 'git-first-branch',
    title: 'First branch and commit',
    summary:
      'Create a feature branch, make a focused change, inspect the diff, and commit it cleanly.',
    status: 'ready',
    route: '/tasks/git-first-branch',
    skills: ['status', 'branch', 'diff', 'add', 'commit'],
  },
  {
    id: 'pull-request-flow',
    title: 'Pull request flow',
    summary: 'Open a PR, check the diff, write clear notes, and merge the branch.',
    status: 'ready',
    route: '/tasks/pull-request-flow',
    skills: ['PRs', 'reviews', 'merge readiness'],
  },
  {
    id: 'report-and-fix-bug',
    title: 'Report and fix a bug',
    summary: 'Run a broken stepping-stones control, file an issue, fix the bug, and verify it.',
    status: 'ready',
    route: '/tasks/report-and-fix-bug',
    skills: ['issues', 'debugging', 'bugfix PRs'],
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
          <Link to="/" activeProps={{ className: 'nav-link active' }} className="nav-link">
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
          Small tasks that build confidence with team workflows, command-line habits, Git, React,
          debugging, and communication.
        </p>
      </div>

      <div className="task-list" aria-label="Practice task list">
        {tasks.map((task, index) => (
          <article className="task-card" key={task.id}>
            <div className="task-card-header">
              <span className="task-number">{String(index + 1).padStart(2, '0')}</span>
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
          Complete this from a terminal inside the repo. The goal is to prove you can move around,
          list files and folders, and create folders without relying on the editor file tree.
        </p>
      </div>

      <div className="challenge-grid">
        <section className="challenge-panel">
          <h2>Scenario</h2>
          <p>
            You have joined a project and need to get oriented without relying on the editor file
            tree. Look around the project, move between folders, and create a place for your own
            notes.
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
              List the repo root again and confirm the <code>notes</code> folder exists.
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
              You can explain what <code>ls</code>, <code>cd</code>, and <code>mkdir</code> do.
            </li>
            <li>You can move into a folder and back out again.</li>
            <li>You can explain the difference between a relative and absolute path.</li>
          </ul>
        </section>
      </div>
    </section>
  );
}

function BranchPracticeCard() {
  const [isClicked, setIsClicked] = useState(true);
  return (
    <div className="change-target">
      <button
        onClick={() => {
          setIsClicked((prev) => !prev);
        }}
      >
        {isClicked ? 'On' : 'Off'}
      </button>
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
          Make a small React change on a feature branch, inspect what changed, and commit only the
          files related to that work.
        </p>
      </div>

      <div className="challenge-grid">
        <section className="challenge-panel">
          <h2>Scenario</h2>
          <p>
            A teammate has left placeholder text in the card below. Treat it like a small ticket:
            branch first, replace the placeholder with the requested button, check your work, then
            commit it with a clear message.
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
            <li>Replace the placeholder paragraph with a button that uses React state.</li>
            <li>
              The button should start as <code>Off</code>, then switch between <code>On</code> and{' '}
              <code>Off</code> each time you click it.
            </li>
            <li>Inspect the diff and confirm it only contains the intended change.</li>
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
              The placeholder paragraph in <code>BranchPracticeCard</code> has been replaced with a
              button.
            </li>
            <li>
              The button starts with the text <code>Off</code>.
            </li>
            <li>
              Clicking the button switches the text between <code>On</code> and <code>Off</code>.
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
          Practice the normal PR path: prepare a branch for review, write a useful PR description,
          check that it is ready, and merge it.
        </p>
      </div>

      <div className="challenge-grid">
        <section className="challenge-panel">
          <h2>Scenario</h2>
          <p>
            You have finished the toggle button from Challenge 02 and need to get it reviewed.
            Before asking for review, make sure the branch diff is clean and the PR description
            gives reviewers the context they need.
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
            <li>Fill in the PR notes so a reviewer can understand what changed.</li>
            <li>Open the pull request.</li>
            <li>Confirm the PR only includes the intended branch changes.</li>
            <li>
              Merge the pull request into <code>main</code>.
            </li>
            <li>
              Return to <code>main</code> and confirm it includes the merged work.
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

function SteppingStonesCard() {
  const [stepsToMove, setStepsToMove] = useState(1);
  const [steps, setSteps] = useState(0);
  const stoneCount = 10;
  const currentStoneIndex = steps % stoneCount;
  const stonesPerRow = stoneCount / 2;
  const stoneIndexes = Array.from({ length: stoneCount }, (_, index) => index);
  const topRowStones = stoneIndexes.slice(0, stonesPerRow);
  const bottomRowStones = stoneIndexes.slice(stonesPerRow).reverse();

  function moveOneStep() {
    setSteps((prev) => prev + 1);
  }

  function renderStone(index: number) {
    return (
      <div
        className={index === currentStoneIndex ? 'progress-step active' : 'progress-step'}
        key={index}
        aria-label={index === currentStoneIndex ? `Stone ${index + 1}, current` : undefined}
      />
    );
  }

  return (
    <div className="change-target progress-target">
      <span className="change-target-label">Stepping stone demo</span>
      <p>
        The <code>Step</code> button moves across the number of stones defined by{' '}
        <code>Steps to take</code>.
      </p>
      <label className="progress-input-label">
        Steps to take
        <input
          type="number"
          min="1"
          max="10"
          value={stepsToMove}
          onChange={(event) => setStepsToMove(Number(event.target.value))}
        />
      </label>
      <div className="progress-actions">
        <button
          type="button"
          onClick={() => {
            Array.from({ length: stepsToMove }).forEach(() => moveOneStep());
          }}
        >
          Step
        </button>
      </div>
      <h3>Current stone: {currentStoneIndex + 1}</h3>
      <div className="progress-bar" aria-label="Stone stepping path">
        <div className="progress-row">{topRowStones.map(renderStone)}</div>
        <div className="progress-row reverse">{bottomRowStones.map(renderStone)}</div>
      </div>
    </div>
  );
}

const bugIssueTemplate = `## Summary
The Step button only advances the stepping stones by one position.

## Steps to reproduce
1. Open the "Report and fix a bug" challenge.
2. Confirm the current stone starts at 1.
3. Change Steps to take to 4.
4. Click Step once.

## Expected result
The current stone changes from 1 to 5.

## Actual result
The current stone changes from 1 to 2.

## Notes
The fix should keep the existing Step control and Steps to take input.`;

export function ReportAndFixBugTaskPage() {
  return (
    <section className="page task-detail">
      <Link to="/" className="back-link">
        Back to tasks
      </Link>

      <div className="page-heading compact">
        <p className="eyebrow">Challenge 04</p>
        <h1>Report and fix a bug</h1>
        <p>
          Reproduce a bug, file a clear issue, fix the implementation, and verify the intended
          behaviour.
        </p>
      </div>

      <div className="challenge-grid">
        <section className="challenge-panel">
          <h2>Scenario</h2>
          <p>
            A teammate added a ten-stone control, but it does not move the requested number of
            steps. Reproduce the bug, report it by creating an issue in GitHub, fix the bug, then
            create a PR for the fix.
          </p>
        </section>

        <section className="challenge-panel">
          <h2>Rules</h2>
          <ul>
            <li>Run the app and reproduce the bug before editing code.</li>
            <li>Create a GitHub issue for the bug before starting the fix.</li>
            <li>Change the minimum amount of code to fix the bug.</li>
            <li>Inspect the diff before committing.</li>
          </ul>
        </section>

        <section className="challenge-panel wide">
          <SteppingStonesCard />
        </section>

        <section className="challenge-panel wide">
          <h2>Bug report issue</h2>
          <p>Copy this markdown into a new repo issue before creating the bugfix branch.</p>
          <pre className="markdown-template">
            <code>{bugIssueTemplate}</code>
          </pre>
        </section>

        <section className="challenge-panel wide">
          <h2>Tasks</h2>
          <ol>
            <li>
              Confirm the current stone starts at <code>1</code>.
            </li>
            <li>
              Change <code>Steps to take</code> to <code>4</code>.
            </li>
            <li>
              Click <code>Step</code> and confirm the current stone changes to <code>2</code>.
            </li>
            <li>Create a GitHub issue using the bug report template above.</li>
            <li>
              Create a <code>bug/{'<bug_description>'}</code> branch for the fix.
            </li>
            <li>Fix the bug with the smallest focused code change.</li>
            <li>
              Confirm <code>1</code> step moves forward by one position.
            </li>
            <li>
              Confirm <code>4</code> steps moves forward by four positions.
            </li>
            <li>Confirm the path wraps from stone 10 back to stone 1.</li>
            <li>Open a PR for the bugfix and link it to the issue.</li>
          </ol>
        </section>

        <section className="challenge-panel wide">
          <h2>Done when</h2>
          <ul>
            <li>The repo has a GitHub issue describing the bug.</li>
            <li>The existing Step control and Steps to take input still work.</li>
            <li>One step moves forward by one position.</li>
            <li>Four steps moves forward by four positions.</li>
            <li>The path wraps from stone 10 back to stone 1.</li>
            <li>The PR links to the bug issue.</li>
            <li>The PR is merged.</li>
          </ul>
        </section>
      </div>
    </section>
  );
}
