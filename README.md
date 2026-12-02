# How AI reads African languages

A one-page demo of the **ZiFutures SuperBPE tokenizer** (14 African languages, 50,000 tokens). Code and method: https://github.com/ZiFutures/superbpe-african-tokenizer

Type a sentence and see how it is split into tokens, plus a table across sample sentences in 13 languages and a mixed Joburg one. Everything runs in the browser; nothing typed leaves the page.

## Files

- `index.html`: the page.
- `tokenizer.js`: the shortest-path encoder (finds the fewest tokens that spell the text).
- `zifutures-tokenizer.json`: the tokenizer (`outputs/tokenizers/superbpe/vocab.json` from `scripts/run_full.py`).
- `fertility.csv`: the full results table.
- `docs/review-of-my-tokenizer.md`: review notes and what was fixed.
- `SHOWCASE.md`: the talk-through.

## Run it on your laptop

```
cd C:\Users\EDGI\african-tokenizer-demo
npx serve .
```

Then open the address it prints.

## Put it on GitHub

Create an empty repo under ZiFutures (for example `african-tokenizer-demo`), then:

```
cd C:\Users\EDGI\african-tokenizer-demo
git init
git add .
git commit -m "Demo page for the ZiFutures SuperBPE tokenizer, 14 languages"
git branch -M main
git remote add origin https://github.com/ZiFutures/african-tokenizer-demo.git
git push -u origin main
```

## Put it online (any one)

- **GitHub Pages**: repo Settings > Pages, branch `main`, folder `/ (root)`.
- **Netlify**: drag the folder onto https://app.netlify.com/drop.
- **Vercel**: Add New > Project, import the repo, Framework "Other", no build command.
