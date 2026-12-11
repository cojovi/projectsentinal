# CLAUDE.md

Guidance for Claude Code when working in this repository.

## What this is

**Protocol Sentinel** (https://protocolsentinel.com), a Hexo 7 blog with the Aurora 2.5.3 theme, plus Python tools that draft AI-assisted articles. The repo and folder are spelled `projectsentinal` (old working name); the brand is "Protocol Sentinel".

## Layout

| Path | Role |
|---|---|
| `blog/` | The site. Own `package.json`; Hexo and Aurora come from npm |
| `blog/source/_posts/` | Published posts (Markdown + front matter) |
| `blog/reviews/<stem>.json` | Optional evidence sidecars for posts |
| `blog/authority/build.cjs` | Build wrapper: runs hexo generate, quality gate, prerendered HTML, SEO/OG meta, Netlify redirects |
| `blog/test/` | `node:test` suite run on every deploy |
| `test/` | Post hero images. Posts hotlink them as `github.com/cojovi/projectsentinal/blob/main/test/<file>?raw=true`, and `build.cjs` copies them into `/media/`. Never move or rename these |
| `protocolsentinel_logos/` | Brand art; a few posts hotlink images here too |
| `create_article.py` | Main article generator (OpenAI, DALL-E). Writes `draft: true` posts to `blog/source/_posts/` and images to `test/` |
| `create_article_git.py`, `protocol_sentinal_blog_creator.py`, `gemini_image.py` | Older generator variants; the git ones commit and push, so review before running |
| `scripts/` | Search engine ping helpers (IndexNow, Google) |
| `showcase/check-opengraph.cjs` | Checks for `blog/scripts/opengraph.js` |
| `archived_blogs/` | Retired posts, not built |
| `docs/` | Editorial playbook, plans, showcase guide |

## Commands

```bash
cd blog
npm install
npm run build      # node authority/build.cjs -> blog/public/
npm test           # node --test test/*.test.cjs (needs a build first)
npm run server     # hexo server for local preview
```

Article generation needs `OPENAI_API_KEY`: `pip install -r requirements.txt requests && python create_article.py`.

## Deploy

Netlify (`netlify.toml`): base `blog`, command `npm run build && npm test`, publish `public`, Node 22, TZ America/Chicago. A failing test blocks the deploy.

## Conventions

- Permalink is `post/:slug` (see `blog/_config.yml`).
- Generators never auto-publish; a test enforces that new posts land as drafts.
- Front matter fields `cover`, `image`, `feature`, `og_image` drive cards and social previews.
- Work on a branch and open a PR; never commit straight to `main`.
