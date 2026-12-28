# A living research website

A research website built around threads: long questions that grow as studies are added. GitHub Pages builds it with Jekyll every time a file changes.

## Make it your own

1. Copy this repository into your own GitHub account. On GitHub, turn on Pages under Settings, Pages.
2. In `_config.yml`, set `url` to your address, like `https://yourname.github.io`. Set `baseurl` to `""` if the repository is called `yourname.github.io`, or to `"/repository-name"` if it is not.
3. Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and open the repository. Change your name, email and links under "Your name, email and links", then work down the other forms.
4. Delete the papers, threads and photos that are not yours, and add your own.
5. Colours and fonts are at the top of `assets/css/site.css`.

Sections with nothing in them hide themselves, so start small.

## Where things live

| To change | Edit |
| --- | --- |
| A paper | a file in `_papers` |
| A research thread and its history | a file in `_threads` |
| A blog post | a file in `_posts` |
| Emerging topics, findings, pipeline, field photos | the matching file in `_data` |
| About me text, career, awards | `about.md` |
| The map on the About page | `_data/places.yml` |
| Header logo, homepage introduction and the text at the top of each page | `_data/text.yml` |
| Links, email and site name | `_config.yml` |
| Colours and fonts | the top of `assets/css/site.css` |
| Photos | `assets/img` |
| The small picture in the browser tab | `assets/favicon.svg`, or your own logo in `_data/text.yml` |

The homepage shows a card for every established thread by itself.

## Add a paper

Copy a file in `_papers`, rename it, and change the details. Under `threads`, list the key of each thread it belongs to (the `key` line at the top of the thread's file), or leave it as `[]`. Two threads that share a paper link to each other by themselves. The paper then shows on the Publications page and is counted on its thread.

## Say what a thread shows

Each entry under `claims` is one thing you have learned: the year, the claim, where it was tested and the studies behind it. List them oldest first. They make the timeline on the page. The one-page summary, with its QR code, is made from the same words, so there is nothing extra to write. Studies without a claim yet go under `growing`. Change `reviewed` whenever you have checked the page.

A new thread can start without claims. Until it has some, the page shows `history` instead: add each study at the top, with `published`, `progress` or `next` for `state`.

## Add a place to the map

Open `_data/places.yml`. Each type is a line in the legend, with its places under it. Copy the two numbers for `at` from Google Maps. With no places, the map is hidden. The map pictures come from EOX, free for non-commercial sites with the credit shown on the map.

## Links

A link to another website starts with `https://`. A link to a page on this site starts with `/`, like `/research/lianas/`.

## Change the size of a photo

Every photo has a width in pixels in its form. Leave it empty for the normal size.

## Change the size of the text

In the "Homepage, page text and logo" form, open "Text sizes". 100 is normal, 110 is a little bigger. It changes the whole website. The printed one-page summary keeps its size, so it still fits on one page.

## Add a banner

Every page can have a photo across the top. The box is in the form for that page, with its height next to it. A thread without a banner uses its main photo.

## Write a blog post

Add a file to `_posts` named like `2027-01-15-my-title.md`. Copy the layout from `_drafts/example-post.md`. The newest post shows big under "Latest updates" on the homepage, with the next three small below it. With no posts, that section is hidden. The Blog link appears in the menu with the first post.

## Edit with forms instead

Sign in at [app.pagescms.org](https://app.pagescms.org) with GitHub and open this repository. The forms are set up in `.pages.yml`. Each save goes to GitHub, and the site rebuilds in a minute or two.
