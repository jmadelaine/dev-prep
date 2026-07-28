import { createRootRoute, createRoute, createRouter } from '@tanstack/react-router';
import {
  AppLayout,
  GitFirstBranchTaskPage,
  PullRequestFlowTaskPage,
  ReportAndFixBugTaskPage,
  TaskIndexPage,
  TerminalBasicsTaskPage,
} from './App';

const rootRoute = createRootRoute({
  component: AppLayout,
});

const indexRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/',
  component: TaskIndexPage,
});

const terminalBasicsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tasks/terminal-basics',
  component: TerminalBasicsTaskPage,
});

const gitFirstBranchRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tasks/git-first-branch',
  component: GitFirstBranchTaskPage,
});

const pullRequestFlowRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tasks/pull-request-flow',
  component: PullRequestFlowTaskPage,
});

const reportAndFixBugRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: '/tasks/report-and-fix-bug',
  component: ReportAndFixBugTaskPage,
});

const routeTree = rootRoute.addChildren([
  indexRoute,
  terminalBasicsRoute,
  gitFirstBranchRoute,
  pullRequestFlowRoute,
  reportAndFixBugRoute,
]);

export const router = createRouter({ routeTree });

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router;
  }
}
