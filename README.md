# Sporting2Impact Website

The website of Sporting2Impact Inc, a 501(c)(3) nonprofit that runs community fitness, wellness and
sports events across Maryland. Free For Charity hosts it and maintains the code.

Published at <https://freeforcharity.github.io/FFC-EX-sporting2Impact.org/index.html>.

## Manage this site

The "Manage this site" link in the website footer points here. Anyone on the charity's team who
wants to change the website starts with this section.

### Site owners: the charity's staff and board

You decide what the site says. You do not need to know any code. You describe a change in plain
English to an AI assistant, check the preview, and approve it.

1. **Get access.** Create a free GitHub account with two-factor sign-in turned on, then ask FFC
   to add you to this repository. Then
   [accept the repository invitation](https://ffcadmin.org/site-owner/accept-invitation/).
2. **Set up your AI assistant once.** Follow
   [Edit your charity's website](https://ffcadmin.org/site-owner/). It covers the one-time AI assistant and GitHub
   setup. When it asks which repository to use, give it `FreeForCharity/FFC-EX-sporting2Impact.org`.
3. **Take the training.** [Site owner training](https://ffcadmin.org/site-owner/training/) covers making a first edit,
   previewing it and publishing it safely.
4. **Look up common changes.** The [common edits cookbook](https://ffcadmin.org/site-owner/common-edits/) shows how to update
   contact details, add an event, or swap a photo.

The optional FFC helper skills give your assistant FFC's rules and steps:

- Claude: <https://github.com/FreeForCharity/FFC-IN-Claude-Plugins>
- Gemini: <https://github.com/FreeForCharity/FFC-IN-Gemini-Gems/releases/download/latest/free-for-charity-helper.zip>

### Site managers: volunteers who make larger changes

You work in this repository directly, with an AI coding assistant or by hand.

- [Web developer training](https://ffcadmin.org/training/web-developer/)
- [Developer environment setup](https://ffcadmin.org/developer-environment-setup/), with separate guides for each AI coding
  tool
- [All FFC guides](https://ffcadmin.org/guides/)

### Getting help

The help section of [Edit your charity's website](https://ffcadmin.org/site-owner/) explains how to reach FFC,
including by text message. Please don't post personal details in GitHub issues; this repository
is public.

## Where the content lives

| To change                                 | Edit                                          |
| ----------------------------------------- | --------------------------------------------- |
| Events, dates, sign-up links, attendance  | `src/data/events.ts`                          |
| News posts                                | `src/data/news.ts`                            |
| Founders, youth advisors, instructors     | `src/data/team.ts`                            |
| Sponsors                                  | `src/data/sponsors.ts`                        |
| The holiday and campaign banner           | `src/data/banners.ts`                         |
| Name, contact details, donation form, EIN | `src/lib/site.config.ts`                      |
| Home and Join Us text                     | `src/app/page.tsx`, `src/app/joinus/page.tsx` |
| Pictures                                  | `public/Images/`                              |

An event moves from Upcoming to Past by itself once it starts. Events show as upcoming from four weeks
before they start.

**Do not publish the name, school or grade of anyone under 18.** List young volunteers by role only.
This repository is public, so that includes issues and pull requests.

## Working on the code

This is a [Next.js](https://nextjs.org/) site exported as static files and served by GitHub Pages. It
is built on Free For Charity's
[footer-only template](https://github.com/FreeForCharity/FFC-IN-Footer_Only_Template).

```bash
pnpm install
pnpm run dev
```

Before you open a pull request:

```bash
pnpm run format
pnpm run lint
pnpm test
pnpm run build
pnpm run test:e2e
pnpm run check:drift
```

Changes go to `main` through a pull request and the merge queue, then publish automatically. See
[AGENTS.md](./AGENTS.md) for conventions and [DEPLOYMENT.md](./DEPLOYMENT.md) for publishing.

The site uses GitHub's own address for now. Do not add `public/CNAME` or change DNS: moving
sporting2impact.org here is a separate step that Free For Charity and Sporting2Impact agree on first.

## License

The code is under the [Apache 2.0 license](./LICENSE). The text, logo and photographs belong to
Sporting2Impact Inc or their owners.
