# teru-teru-bozu

A [teru teru bozu](https://en.wikipedia.org/wiki/Teru_teru_b%C5%8Dzu), the doll hung in Japan to ask for good weather, as a web component. It swings in the wind, gets soaked in the rain and collects snow.

**[Try it in your browser](https://gteru.github.io/teru-teru-bozu/)**

One file, no dependencies, no build step. To try it locally, open `index.html`.

## Use it

Load it from [jsDelivr](https://www.jsdelivr.com/), with nothing to download:

```html
<script src="https://cdn.jsdelivr.net/gh/GTeru/teru-teru-bozu/teru-teru-bozu.js"></script>

<teru-teru-bozu></teru-teru-bozu>
<teru-teru-bozu wind="30" wet></teru-teru-bozu>
```

Or copy `teru-teru-bozu.js` into your site and point the `src` at your copy:

```html
<script src="teru-teru-bozu.js"></script>
```

## Attributes

| Attribute | Default | What it does |
|---|---|---|
| `wind` | `10` | Wind speed in km/h. More wind means a wider, faster swing. From 40 km/h the doll gets dizzy: `> <` eyes and a frown. |
| `wet` | off | Soaks the doll: the cloth clings and drips. |
| `snowy` | off | Piles snow up on the doll's head. |

All are also properties:

```js
const doll = document.querySelector("teru-teru-bozu");
doll.wind = 25;
doll.wet = true;
doll.snowy = true;
```

## Style

Set the size with `width` (16rem by default). The string hangs from the top edge, so place the doll against the top of something.

| CSS variable | Default |
|---|---|
| `--bozu-cloth` | `#fff` |
| `--bozu-ribbon` | `#e2452b` |
| `--bozu-string` | the text colour |
| `--bozu-wet-cloth` | `#e6eef6` |
| `--bozu-wet-ribbon` | `#c23620` |
| `--bozu-soak` | `.38` (how dark the wet hem gets, 0 to 1) |
| `--bozu-drop` | `#5f97cb` |
| `--bozu-snow` | `#f4f9ff` |

```css
teru-teru-bozu { width: 10rem; --bozu-ribbon: #2b6be2; }
```

## Accessibility

- It's announced as an image named "Teru teru bozu". Set `aria-label` to change that, or `aria-hidden="true"` if it's only decoration.
- To make it clickable, put it inside a `<button>`.
- With "reduce motion" turned on, it hangs still and doesn't drip.

## License

[MIT](LICENSE)
