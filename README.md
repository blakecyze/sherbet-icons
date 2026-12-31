# Sherbet Icons

595 chunky two-tone icons that act out what they mean. A bell rings, a box opens, a loader finishes. Each one has its own colour, its own hover and its own click.

<p>
<img src="svg-animated/bell.svg" width="72" alt="Bell">
<img src="svg-animated/rocket.svg" width="72" alt="Rocket">
<img src="svg-animated/heart.svg" width="72" alt="Heart">
<img src="svg-animated/gift.svg" width="72" alt="Gift">
<img src="svg-animated/cat.svg" width="72" alt="Cat">
<img src="svg-animated/gears.svg" width="72" alt="Gears">
<img src="svg-animated/coffee.svg" width="72" alt="Coffee">
<img src="svg-animated/sunrise.svg" width="72" alt="Sunrise">
<img src="svg-animated/thinking.svg" width="72" alt="Thinking">
<img src="svg-animated/skateboard.svg" width="72" alt="Skateboard">
</p>

**[See all 595 icons](ICONS.md)**

- **Small.** An icon with both its motions is about 0.85 KB gzipped on average. One icon and the code that plays it come to about 6 KB, and you only ship the icons you import.
- **Quiet.** Nothing runs at rest, and reduced motion is respected everywhere.
- **Yours to tune.** Size, colour, tint and speed, for one icon or the whole app.
- **Light and dark** colours are built in.

> **Not on npm yet.** The first release is coming soon. Until then, `npm install github:blakecyze/sherbet-icons` gets you the same package, and the files below are ready to download. The script tag starts working with the release.

## Pick your way in

| You have | Use |
|---|---|
| React or Next.js | [`<Bell />` components](#react) |
| Vue, Svelte or anything else with a bundler | [The `<sherbet-icon>` tag](#vue-svelte-and-everything-else) |
| A plain web page | [One script tag](#no-build-step) |
| An `<img>`, a README, a slide or a design file | [SVG and PNG files](#files) |

## React

```sh
npm install sherbet-icons
```

```jsx
import { Bell, Loader } from "sherbet-icons/react";

<button><Bell /> Alerts</button>
<Loader busy={saving} size={20} />
```

Inside a button or a link, the whole control plays the icon. Leave `size` out and it matches the text beside it.

| Prop | |
|---|---|
| `size` | Pixels or any CSS length |
| `busy` | Keeps moving while something is going on |
| `label` | Read aloud. Without one, the icon is hidden from screen readers |
| `ink` | Any colour instead of its own, or `[onLight, onDark]` |
| `tintInk` | A second colour, for the tint |
| `tint` | How strong the tint is, .15 to .65. Drawn at .4 |
| `speed` | 1 as drawn, .8 calmer, 1.25 livelier |
| `mono` | Uses the text colour |
| `bright` | A livelier light-mode ink, for icons with no words beside them |
| `ref` | `.play()` runs the hover once, `.tap()` the click |

A few names, such as `Map` and `Image`, are also JavaScript's own. Rename those as you import them: `import { Map as MapIcon } from "sherbet-icons/react"`.

Only know which icon at run time? `<Sherbet icon={data} />` takes any of them, with the data from `sherbet-icons`. Names, labels, groups and search tags are in `sherbet-icons/catalog.json`.

## Vue, Svelte and everything else

`<sherbet-icon>` is a standard custom element, so it works in any framework. Register the icons you use once, where your app starts:

```js
import { register } from "sherbet-icons/element";
import { Heart, Loader } from "sherbet-icons";
register(Heart, Loader);
```

```html
<button><sherbet-icon name="heart"></sherbet-icon> Like</button>
<sherbet-icon name="loader" busy></sherbet-icon>
```

The attributes are the same as the React props, with `tint-ink` for `tintInk`. In Vue, [tell the compiler](https://vuejs.org/guide/extras/web-components.html) that `sherbet-icon` is a custom element.

## No build step

One script tag. Each icon is fetched the first time it appears, so a page only downloads the ones it shows.

```html
<script type="module" src="https://cdn.jsdelivr.net/npm/sherbet-icons@0.1/dist/cdn.js"></script>

<button><sherbet-icon name="heart"></sherbet-icon> Like</button>
```

## Files

| Folder | What it is |
|---|---|
| [`svg-animated`](svg-animated) | Moves by itself, over and over, with no code. Works in an `<img>`, and follows light and dark |
| [`svg`](svg) | Still. Takes the text colour when pasted into a page |
| [`svg-light`](svg-light), [`svg-dark`](svg-dark) | Still, in its own colours for a light or a dark background |
| [`png-light`](png-light), [`png-dark`](png-dark) | The same as 256 px PNGs with a clear background |

To get them all, choose **Code → Download ZIP** at the top of this page. The SVGs also come with the package, as `sherbet-icons/svg/bell.svg` and so on.

The animated files have room around the drawing for it to move in. Show one at 40 px to match a still icon at 24 px.

## Make them yours

Set it once, for everything inside:

```jsx
import { SherbetProvider } from "sherbet-icons/react";

<SherbetProvider tint={0.25} speed={0.8}>…</SherbetProvider>
```

Or in CSS, with or without React:

```css
:root {
  --sherbet-tint: .25;
  --sherbet-speed: .8;
  --sherbet-ink: #1d4ed8;       /* one colour for every icon */
  --sherbet-tint-ink: #fbbf24;  /* and a second for the tint */
}
```

### Dark mode

The colours use `light-dark()`, so tell the page which one it is in:

```css
:root { color-scheme: light dark; }   /* follows the system */
.dark { color-scheme: dark; }         /* or your own switch */
```

## Two states, or many

```js
import { swap, states } from "sherbet-icons/states";
import { Play, Pause, Thinking, WebSearch, CheckCircle } from "sherbet-icons";

swap(button, span, [Play, Pause]);               // click to turn one into the other

const job = states(span, [Thinking, WebSearch, CheckCircle]);
job.set("web-search");
job.set("check-circle");                         // lands once, then stays still
```

Loaders and working states keep moving while they show. Endings play their click once.

## Accessibility

- **Say it in words too.** Put status text in an element with `role="status"`, so screen readers hear both "Working" and "Done". The icons don't announce anything themselves.
- **Give long waits a stop button.** Movement that starts by itself and lasts over five seconds beside other content needs a way to stop it (WCAG 2.2.2).
- **Reduced motion** is respected everywhere. A busy icon fades slowly instead of moving, and the animated files stay still.

## Something wrong or missing?

[Open an issue](https://github.com/blakecyze/sherbet-icons/issues) to report a problem or ask for an icon. For a motion that looks wrong, say which icon and which browser. This repo is built from another one, so pull requests can't be merged here.

## Licence

Free to use in personal and commercial work, with no credit needed. You may not modify, repackage, redistribute or sell the icons themselves. The settings above are yours to change as you like. The full terms are in [LICENSE.md](LICENSE.md).
