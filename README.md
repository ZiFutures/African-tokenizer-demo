# ZFutures African Tokenizer: live demo

AI that reads African languages as they are written. A tokenizer built by ZFutures for 14 African languages: Kiswahili, isiZulu, isiXhosa, Sesotho, Setswana, Afrikaans, Chichewa, Kinyarwanda, Yoruba, Igbo, Hausa, Amharic, Somali and Wolof.

On held-out text it needs a median of 27% fewer tokens than GPT-4o's tokenizer, and 79% fewer for Amharic. Type any sentence and watch it split. Everything runs in the browser; nothing typed leaves the page.

Live: https://zifutures.github.io/African-tokenizer-demo/
Code: https://github.com/ZiFutures/superbpe-african-tokenizer
ZFutures: https://zfutures.vercel.app

## Files

- `index.html`: the page.
- `tokenizer.js`: the encoder (finds the fewest tokens that spell the text).
- `zfutures-tokenizer.json`: the tokenizer, 50,000 tokens.
- `results.csv`: results for all 14 languages.
- `SHOWCASE.md`: the talk-through for presenting it.

## Update the tokenizer

After a new training run, copy `outputs/tokenizers/superbpe/vocab.json` from the code repo over `zfutures-tokenizer.json`, and update the numbers in `results.csv` and in `index.html` (`RESULTS`).

© 2026 ZFutures. Intelligence & Systems Company. ZFutures@outlook.com
