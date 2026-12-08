# Design system

The look: dark "ink" background, warm "paper" cream for contrast sections, gold accent, an elegant serif for headlines, and horizontal motion everywhere.

## Colour tokens

Defined in `src/app/globals.css` and used as Tailwind classes (`bg-ink`, `text-gold`, `border-paper/20`, …).

| Token | Hex | Used for |
|---|---|---|
| `ink` | `#0c0c0b` | Page background |
| `ink-2` | `#161614` | Cards |
| `ink-3` | `#22221f` | Dropdowns, raised surfaces |
| `paper` | `#f4efe4` | Main text, light sections |
| `paper-2` | `#e9e2d3` | Alternative light surface |
| `gold` | `#f2b51d` | Primary accent, buttons, highlights |
| `gold-soft` | `#f7d57a` | Soft accent |
| `leaf` | `#1d7a4f` | "Live" and success states |
| `ember` | `#d4432f` | Errors, delete actions |
| `mute` | `#8f8a7e` | Labels, secondary text |

Each college also has its own accent colour (`accent` in `seed.ts`), used for its short name, card glows and hover fills.

## Type

| Font | Variable / class | Used for |
|---|---|---|
| Instrument Serif (regular and italic) | `font-display` | Headlines, big numbers, college short names |
| Geist | `font-sans` (default) | Body text and UI |
| Geist Mono | `font-mono` | Small uppercase labels, course codes, counters |

Patterns that repeat:

- Headline with an italic gold half: `Walk into every exam already <em className="text-gold">prepared.</em>`
- Labels: `font-mono text-xs uppercase tracking-widest text-mute`

## Motion components

All in `src/components/motion/`. They respect the system "reduce motion" setting: CSS animations through `globals.css`, Motion animations through `MotionProvider` (`reducedMotion="user"`) in `layout.tsx`.

### `HorizontalScroll`

Pins a section while the user scrolls down and moves its content sideways. Used for the colleges on the home page and the planks on `/agenda`.

```tsx
<HorizontalScroll header={<h2>Title</h2>} className="bg-paper text-ink">
  {items.map((i) => <div className="w-[40vw] shrink-0">…</div>)}
</HorizontalScroll>
```

- Children must be `shrink-0` with a set width.
- The section's height is computed from how wide the content is, so the scroll speed stays the same however many cards there are.
- A gold progress line under the track shows how far along you are.

### `Rail`

A native horizontal scroller with snap points, mouse drag and arrow buttons that disable at each end. Used for departments, courses by level, recent uploads and related courses.

```tsx
<Rail title={<h2>Departments</h2>} aside={<span>Drag →</span>}>
  {cards}
</Rail>
```

A drag never counts as a click, so dragging over a card doesn't open it.

### `Marquee`

An endless scrolling strip of items. It pauses on hover.

```tsx
<Marquee items={["A", "B", "C"]} reverse separator={<span className="size-3 rounded-full bg-gold" />} />
```

### `Reveal` and `SplitWords`

- `Reveal from="left" | "right" | "up"` slides content in once, the first time it scrolls into view.
- `SplitWords text="…"` slides a headline's words up one after another when the page loads.

### Page and tab transitions

- `src/app/template.tsx` slides each new page in from the right.
- Active nav items, course-page tabs and admin tabs use a shared `layoutId` pill that glides between options.
- Admin tab panels slide left or right depending on which way you move.

## Layout conventions

- Content width: `mx-auto max-w-7xl px-6 md:px-8`.
- Pages start with `pt-36` to clear the floating nav.
- Cards: `rounded-3xl border border-white/10 bg-ink-2`. Hover adds `-translate-y-1` and a gold border.
- `<main>` uses `overflow-x-clip`, not `overflow-hidden`, so sliding content can't cause sideways scrolling and sticky sections keep working.

## Checklist for a new page

1. Put it in `src/app/<route>/page.tsx`. Give it a `metadata` title.
2. If it reads `params` or `searchParams`, render an inner async component inside `<Suspense fallback={<PageSkeleton />}>`.
3. Get data through `src/lib/data.ts`, never `db.ts`.
4. Start with `Crumbs` and a `font-display` headline, using `SplitWords` for the headline.
5. Use `Rail` for any horizontal list.
6. Test at phone width (390 px) as well as desktop.
