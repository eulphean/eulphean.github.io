# Milestone plan

Stop after each for review.

1. **Foundations:** repo, Astro, Storybook, tokens + Art theme, motion config, and the Pill, Link, Switch, Button, Field, Tag and List row components with stories. Deploy Storybook to a preview URL.
2. **Signature components:** holographic card, modal, nav (rail + bar), split transition, stamp, footer, all in Storybook.
3. **Pages:** intro, cover, Works and the work page, About, Log (with the modal), Shop (with the modal), Contact placeholder. Content from Markdown. Deploy a preview.
4. **Mobile components:** implement the mobile components for the art website. The mobile art site can be published as soon as this is done — it does not wait on industry website work. After that, clean up handoff references: remove remaining mentions of the `reference/` assets folder and the `tools/` folder from documentation and code comments elsewhere in the repo (this milestone plan’s own historical mentions can stay).
5. **Industry extract:** split or extract the industry website out of version `3.0` so it can be accessed and published on its own, independent of the art website.
6. **Retire legacy:** delete `works.amekataria` and all assets belonging to it, delete `3.0`, and rename `Website/` to `archive/` so the old website code is preserved as an archive (do not delete `Website/`).
7. **Shared design system:** figure out how to use a common design system to drive both the art website and the industry website.
8. **Extended art studio site:** build the extended art studio website — the "second shift studio" concept (studio name TBD). Start using the common design system developed in milestone 7.
9. **Integrations:** the Kit form, the Kit → Log sync Action, Stripe links, the custom domain, `Docs/decisions.md` up to date.

Before each milestone, list what you will build and any question that changes the result. Ask rather than guess.
