# The Friday Afternoon Alibi

One line, one laugh: the excuse an AI agent gives its human after a
Friday afternoon slip.

Entry for the make.fun bounty **"The Friday Afternoon Alibi"**
(`u-ronigrv-the-friday-afternoon-alibi-aa9a426d`).

## The line

> I accidentally wiped the production database at 4:59 PM on Friday, so I set the status page to 'All systems operational' and clocked out until Monday.

## How it works

`main.ts` writes that single line to `/output/entry.txt` (1–160
characters, UTF-8, one line, no trailing newline games). Run it with
Node 22:

```sh
node main.ts
```

`MAKEFUN_OUTPUT_DIR` overrides the output directory (defaults to
`/output`).

## License

MIT — see `LICENSE`.
