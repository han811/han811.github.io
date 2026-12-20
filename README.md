# [Taehan Kim](https://han811.github.io)

Personal website built with Jekyll and hosted on GitHub Pages.

## Local preview

Start Docker Desktop, run `docker compose up -d` in this directory, and open [localhost:4000](http://localhost:4000). Edits reload automatically. After changing `_config.yml`, run `docker compose restart site`. Run `docker compose stop` to stop the preview.

## Editing the site

Edit the files in [content/](content/) to update the site. Adding a post, job or project automatically updates its list.

| Menu | Content | Page |
| --- | --- | --- |
| Home | [Bio and education](content/_pages/index.md) and [robots](content/_data/robots.yml) | [Home layout](_layouts/home.html) |
| Publications | [Papers](content/_data/publications.yml) | [Publications](content/_pages/publications.html) |
| Work Experience | [Jobs](content/_work-experience/) | [Work Experience](content/_pages/work-experience.html) |
| Projects | [Projects](content/_projects/) | [Projects](content/_pages/projects.html) |
| Blog | [Posts](content/_posts/) | [Blog](content/_pages/posts.html) |

Edit [links.yml](content/_data/links.yml) for the menu, contact links and CV. Images and videos live in [assets/img/](assets/img/).

Each [page](content/_pages/) sets its public URL with `permalink`. Shared templates live in [_layouts/](_layouts/) and [_includes/](_includes/). Edit [main.scss](assets/css/main.scss) for styling.

## Writing a post

Copy [content/_posts/_template.md](content/_posts/_template.md) to `content/_posts/YYYY-MM-DD-slug.md`. Set the title and write below the second `---`. Remove `lang: ko` for English posts. Uncomment `math: true` for KaTeX.

For example, `content/_posts/2026-09-20-robot-learning.md` appears at `/blog/2026/robot-learning/`. The home page lists the five most recent posts. Future posts appear on the first build after their date in Seoul.

## Updating research and work

Use `home: true` to feature a paper or job on the home page. Add new papers at the top of the publications file. The first link opens when a reader clicks the title or thumbnail.

Use one Markdown file per job or project. Set `start` and `end` as `YYYY-MM`. Leave out `end` for a current role. The home page uses the latest job for the current title and employer. When copying an entry, remove its old `redirect_from` field.

Save company logos in [assets/img/work-experience/logos/](assets/img/work-experience/logos/). Each job's `logo` block sets the file path (`src`), background color and display size for its card. The `image` field controls the link preview and doubles as the card image when you omit `logo`.
