# IBM Awareness

React/Vite website for Inclusion Body Myositis (IBM) information and resources. The site is deployed with Netlify; pushes to `master` trigger the production build.

## Blogger workflow on a new computer

### Prerequisites

- Git and GitHub access with permission to push to `dunc101/ibm-awareness`.
- Node.js 22 LTS (includes npm).
- OpenCode, launched from this repository's root directory.
- Internet access and an OpenCode model/tools that can search the web and read source pages.

The project command is `.opencode/commands/blogger.md`. OpenCode discovers it as `/blogger` when this repository is the active project. The command contains the research, medical-content, SEO, validation, and publishing safeguards.

### Install

```sh
git clone https://github.com/dunc101/ibm-awareness.git
cd ibm-awareness
cd frontend
npm install
npx playwright install chromium
cd ..
```

Open OpenCode with `ibm-awareness` as the working directory. The `ibm-research-agent` and `ibm-seo-agent` skills are recommended if available in your OpenCode environment; they are not stored in this repository. The command still includes its workflow and safeguards if those skills are unavailable.

### Run

Start with a no-write research preview:

```text
/blogger preview
```

To create eligible posts, regenerate discovery files, validate, commit, and push to production:

```text
/blogger
```

You can also ask the AI: **“Run the IBM Awareness research-blogger workflow.”** If `/blogger` is not listed, ask OpenCode to read `.opencode/commands/blogger.md` and follow it.

The workflow checks the live blog date and local content before researching, only writes posts with verified sources, and stops without publishing if a baseline or validation check fails. If it stops, review the local changes before retrying; do not overwrite or discard them. It only pushes from `master` tracking `origin/master` and never force-pushes.

After a successful push, Netlify should build and deploy the site. Confirm the deployment in Netlify before treating the new posts as live.

## Manual frontend checks

From `frontend`:

```sh
npm run lint
npm run sitemap
npm run build
npm run prerender
```
