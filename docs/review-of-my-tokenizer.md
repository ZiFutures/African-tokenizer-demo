# Review: ZiFutures/superbpe-african-tokenizer

Read on 1 December 2026, all code and config files in the repo.

## Where it stands

| Stage | Status |
|---|---|
| 1. Download data (`01_download_data.py`, `loaders.py`) | Written. Six sources (CC-100, MasakhaNER, Wikipedia, OPUS-100, FLORES, AfriBERTa corpus). |
| 2. Preprocess (`02_preprocess.py`, `preprocessing/`) | Written. Unicode clean-up, language check, length and quality filters, Yoruba diacritic check, MinHash dedup, train/val/test split. |
| 3. Train BPE | Not written (`03_train_bpe.py` missing). |
| 4. Train SuperBPE | Not written. `tokenizer/morphology/` is empty. |
| 5. Evaluate | Not written. `evaluation/` is empty, but `configs/eval.yaml` sets clear targets. |
| 6. Package and upload | Not written. |
| Environment | `install_log.txt` shows the conda install failed and rolled back. |

So the data half is done carefully and the tokenizer half was never started. There is no `tokenizer.json` yet, which is why there was nothing to compare with the winning team.

## What is strong (say this when presenting)

- **Ethics in the data.** JW300 is deliberately left out because JW.org does not allow text mining and refused Masakhane permission. Few projects document this. It is a good talking point for "ethical tech".
- **Honest handling of tool limits.** The language check is skipped, not faked, for languages `langdetect` doesn't support, and the code says so.
- **Measurable goals.** `eval.yaml` sets real targets: 30% fewer tokens than plain BPE, morpheme alignment above 0.60, and downstream tests on MasakhaNER, AfriSenti and FLORES. That is more ambitious than the winning team's evaluation.
- **Clean structure.** Configs, a typed document schema, streamed processing, fixed seeds.

## Bugs found

1. **Dedup throws away short documents.** `dedup.py` builds MinHash from 13-word shingles. Any document under 13 words gets an empty MinHash, and all empty MinHashes look identical, so every short document after the first is dropped as a "duplicate". MasakhaNER and FLORES are sentence-level, so most of them would be lost. Fix: use shorter shingles (for example 5 words, or character shingles) and skip dedup for very short texts.
2. **The Yoruba diacritic check is also applied to Igbo.** Igbo uses ị, ọ, ụ and ṅ, but the check looks for Yoruba letters (ẹ, ṣ). Igbo text with only ị or ụ is wrongly discarded. Give Igbo its own letter set.
3. **`setup.py` points to a module that doesn't exist** (`superbpe.cli`), and lists `tokenizers` and `transformers` but not what the code actually uses (`datasets`, `datasketch`, `pyyaml`, `langdetect`).
4. **Small things.** The length filter runs twice. The README refers to a `Technical_Implementation_Document_v1.1.docx` that isn't in the repo. `install_log.txt` is a broken install log and shouldn't be in the repo.

## Where I went wrong compared with the winners (my honest reading)

- **Infrastructure before a first result.** Six stages, DVC, conda, wandb and eight languages were planned before one tokenizer was trained. The winners trained early, then improved.
- **The environment ate the time.** The conda install failed. A Colab notebook would have avoided that.
- **No baseline to beat.** The winners measured characters per token from day one. Here the measurements were designed but never run.
- **What they did that this plan didn't:** they split the vocabulary budget by language type (agglutinative, fusional, analytic) so no group took over, and they encoded with a shortest-path method that guarantees the fewest tokens.

## Improvements, in order

1. Fix bugs 1 and 2 (an hour).
2. Move to a Colab notebook: run stages 1 and 2 for **Swahili and isiZulu only**, then train plain BPE with the Hugging Face `tokenizers` library (stage 3). That gives a first `tokenizer.json`.
3. Add stage 4 SuperBPE: a second training pass that is allowed to merge across spaces. The SuperBPE paper's authors published their training code; check whether it can be reused before writing your own.
4. Run the simplest evaluation first: characters per token and words per token on the test split, against plain BPE and against the winning team's tokenizer.
5. Add South African languages (isiXhosa, Sesotho, Setswana, Afrikaans) once the pilot works. Check which sources have them first.
6. Publish on Hugging Face with a model card that includes the data ethics notes.

## How far this can go

**By 8 December (realistic).** A demo page with **two tokenizers side by side**: the winning team's (credited) and a first version of mine (Swahili and isiZulu BPE, trained in Colab). Talk: "Here's what I planned, here's what won, here's what I learned." That is honest, and it is exactly what the call-out asks for: talk through your development choices.

**January to March 2027.** Finish SuperBPE and the evaluation, add South African languages, publish on Hugging Face. This becomes ZiFutures' first open-source release.

**Bigger (a ZiFutures product line).**
- **"Language tax" tracker:** a public page measuring how many more tokens, and so how much more money, popular AI services charge for the same sentence in isiZulu, Sesotho or Chichewa than in English. Useful to NGOs, journalists and funders, and easy to understand.
- **Tokenizer playground and API** that African developers can use for free.
- **A short paper** for an African NLP workshop (for example AfricaNLP), built on the evaluation.
- **Practical use in safety tools:** better tokenization helps moderation and fact-checking work in the languages young people actually use.
