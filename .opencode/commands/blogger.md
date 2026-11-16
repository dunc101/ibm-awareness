---
description: Research new Inclusion Body Myositis developments, write SEO-ready blog posts, validate, commit, and push them.
---

Run the IBM Awareness research-blogger workflow. Use the `ibm-research-agent` and `ibm-seo-agent` skills when available, and follow the safeguards below regardless.

If `$ARGUMENTS` is `preview` or `dry-run`, research and report proposed post(s) without changing files, committing, or pushing. With no argument, complete the workflow through commit and push when all checks pass; this is explicitly authorized by this command.

## 1. Establish the date window and repository state

- Confirm the working directory is the IBM Awareness repository and the expected files exist: `frontend/src/data/blog.ts`, `frontend/public/sitemap.xml`, and `netlify.toml`.
- Read `https://ibm-awareness.org/blog` live. Find the newest post date shown on the page (compare dates, do not assume the first card is newest). Cross-check it against the dates in `frontend/src/data/blog.ts`.
- If the live page cannot be read, the dates disagree, or the local blog has unpublished/uncommitted post changes, stop and report the discrepancy. Do not guess a baseline or publish.
- Set the research window to the calendar day after the newest published post through today's local date, inclusive. For example, if the latest post is November 2, search November 3 onward. Use the article/study/registry's actual publication or substantive update date, not the date a search engine indexed it.
- Check `git status` before editing. If any target content file below already has user changes, stop and preserve them. Leave every unrelated modified or untracked file untouched; never include it in the blog commit.

## 2. Find and verify IBM developments

Search for new, genuinely relevant Inclusion Body Myositis (IBM) publications and developments in the date window. IBM here means the muscle disease, not the technology company. Search broadly, then verify each candidate against its primary source and read the full available paper or abstract—not just a search snippet.

Prioritize peer-reviewed papers and official sources: PubMed/NCBI, NIH/NINDS, ClinicalTrials.gov, NORD, Orphanet, specialist medical centers, The Myositis Association, Cure IBM, MDA, EULAR, and ACR. Reputable medical news can identify leads, but use the original study or official announcement as the cited source whenever possible.

For every candidate, confirm its date, source, IBM-specific relevance, main findings, limitations, and whether it is already covered in `blog.ts` or on the live blog. Do not cite preprints, social posts, forums, or unsupported claims. A new registry timestamp alone is not a meaningful development; cover a trial only when there is a substantive, verifiable update. Do not turn weak or duplicate findings into posts just to increase post count. Combine closely related findings when appropriate. If no items meet this bar, make no changes and report that there are no qualifying new topics.

## 3. Draft patient-first, search-friendly posts

For each distinct, worthwhile development, add one post at the top of `frontend/src/data/blog.ts`, matching the existing `BlogPost` shape exactly:

- Use a unique descriptive kebab-case slug, a clear title that naturally names IBM or the specific topic, `category: 'Research'`, today's date in `YYYY-MM-DD`, a concise original description (roughly 140–160 characters), and a small set of accurate tags.
- Write for patients and caregivers in plain language. Explain what was studied, what was found, what it may mean, and what it does not mean. State whether evidence is early, observational, preclinical, or clinical. Never present an experimental result as a proven treatment, recommend changing care, or promise a cure.
- Use short paragraphs and short section-heading strings (under 80 characters, without a period) so the site's existing renderer formats them as headings. Avoid keyword stuffing and sensational titles.
- Include the study's title/authors/journal/date and a direct primary-source URL (PubMed, journal, trial record, or official institution page) in the post. Check all bibliographic details and numbers against that source; do not invent missing information.
- SEO is built partly into the current site: the post title and description populate page metadata, `BlogPostPage.tsx` emits Article and Breadcrumb structured data, and prerendering creates crawlable HTML. Preserve these mechanisms. Use a distinct search intent, a natural IBM keyword in the title and opening, a useful description, and accurate headings; do not add speculative SEO tricks.

## 4. Update discovery assets and validate

Only when adding post(s):

1. Run the existing sitemap generator from `frontend` (`npm run sitemap`); do not hand-edit generated sitemap entries.
2. Add each new article to the Blog section of `frontend/public/llms.txt` with its canonical URL and a brief factual summary, and to the Blog section of `frontend/public/llms-full.txt` with a useful sourced summary and URL. Preserve existing entries and structure; update the llms-full last-updated date. Do not change robots rules or unrelated site content.
3. From `frontend`, run `npm run lint`, `npm run build`, and `npm run prerender` in that order. Verify each new post appears in the generated sitemap and prerendered page with its title, description, canonical URL, and Article schema. If any check fails, do not commit or push; report the failure and leave the edits for review.
4. Review the complete diff and status. Confirm the only changed content files are `frontend/src/data/blog.ts`, `frontend/public/sitemap.xml`, `frontend/public/llms.txt`, and `frontend/public/llms-full.txt`. Do not stage the command file or any unrelated user files.

## 5. Commit and push

Skip this section in preview/dry-run mode. Otherwise, after all source checks and validations pass:

- Confirm the current branch is `master` and tracks `origin/master`, which is the production publishing branch for this site. If not, stop before committing/pushing and report the branch/upstream; do not switch branches or force-push.
- Stage only the four allowed content files listed above, review the staged diff, and create a descriptive commit such as `Add IBM research blog: <slug>` (use a plural summary when there are multiple posts).
- Push the current branch to its configured upstream. Never force-push. If commit or push fails, report exactly what succeeded and do not claim the site was published.

## Final report

Report the verified latest-post date and date window, qualifying findings and primary-source links (or that none qualified), posts/files changed, validation results, and commit/push status. Clearly distinguish a pushed change from a live deployment; Netlify deployment still needs to complete.
