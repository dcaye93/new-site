# dcaye93.github.io

My research website. GitHub Pages builds it with Jekyll every time a file changes.

## Where things live

| To change | Edit |
| --- | --- |
| A paper | a file in `_papers` |
| A research thread and its history | a file in `_threads` |
| A blog post | a file in `_posts` |
| Emerging topics, news, findings, pipeline, field photos | the matching file in `_data` |
| About me text, career, awards | `about.md` |
| Homepage introduction and the featured story | the top of `index.html` |
| Links, email and site name | `_config.yml` |
| Colours and fonts | the top of `assets/css/site.css` |
| Photos | `assets/img` |

The homepage counts papers and threads by itself.

## Add a paper

Copy a file in `_papers`, rename it, and change the details. Under `threads`, list the keys of the threads it belongs to (`lianas`, `tree-health`, `timber`), or leave it as `[]`. The paper then shows on the Publications page and is counted on the homepage and its thread.

## Add a step to a thread

Open the thread in `_threads` and add an entry at the top of `history`. Use `published`, `progress` or `next` for `state`.

## Write a blog post

Add a file to `_posts` named like `2027-01-15-my-title.md`. Copy the layout from `_drafts/example-post.md`. The Blog link appears in the menu with the first post.

## Edit with forms instead

Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and open this repository. The forms are set up in `.pages.yml`. Each save goes to GitHub, and the site rebuilds in a minute or two.
