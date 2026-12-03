# ZFutures African Tokenizer: talk-through (about 8 minutes)

For the "Builders who showcase" slot: demo tech built from community need, and talk through the development choices.

## Before you start

- Open https://zifutures.github.io/African-tokenizer-demo/ a few minutes early and check the coloured boxes appear.
- Have one sentence ready in your own language, in case nobody volunteers.

## 1. The hook (1 min)

"When you type to an AI, it doesn't read words. It cuts your text into pieces called tokens. Let's see how it cuts your language."

Ask someone in the room for a sentence in their language. Type it in.

## 2. What they are seeing (1 min)

- Each coloured box is one token. The dot is a space. Fewer boxes is better.
- Click through the language buttons. Point out when one box holds **more than one word**: a "superword". That is the "Super" in SuperBPE.
- It was trained on 14 African languages. A language it hasn't seen (try English or French) breaks into more pieces.

## 3. Why it matters (1.5 min)

- AI services charge per token and can only hold so many at once. More pieces means it costs more, is slower, and understands less.
- Most big AI tools learned mostly from English. African languages pay that "language tax" every day.
- For the app the young people are designing: if Fact-Check or moderation can't read isiZulu or Sesotho well, it misses harm or wrongly flags young people. Language is a safety issue.

## 4. How I built it (3 min)

**14 languages.** Swahili, isiZulu, Yoruba, Igbo, Hausa, Amharic, Somali, Wolof, isiXhosa, Sesotho, Setswana, Afrikaans, Kinyarwanda and Chichewa.

**Data, chosen carefully.** Only text whose owners allow this use: web text, Wikipedia, translations, and a South African government newspaper. One large, well-known collection of African-language text was left out on purpose, because its owners forbid text mining. Ask the room: is data you're not allowed to use ever worth it?

**Cleaning.** Fix Unicode, remove wrong-language text, low-quality text, duplicates, and website junk repeated across pages ("Contact us", copyright lines). I found a bug in my own cleaning: short sentences were all treated as duplicates and thrown away. Testing found it; fixing it gave the tokenizer much more real text.

**Fairness.** Every language gets the same amount of training text (40 million characters), so big languages don't swamp small ones. Small languages like Wolof are repeated to catch up.

**Two stages.** First learn word-pieces (BPE), then let it learn pieces that cross spaces (superwords), like "van die" in Afrikaans or "ma ọ bụ" in Igbo.

**Fewest-token encoding.** For any text, it searches for the split that needs the fewest tokens, so a sentence is never cut into more pieces than necessary.

**Results.** Held-out test text, 1 million characters per language. Tokens per word, lower is better.

| Language | ZFutures SuperBPE | Plain BPE, same size | GPT-4o tokenizer |
|---|---|---|---|
| Swahili | **1.45** | 1.55 | 1.87 |
| isiZulu | **1.99** | 2.03 | 2.74 |
| isiXhosa | **1.95** | 2.00 | 2.56 |
| Sesotho | **1.10** | 1.32 | 1.68 |
| Setswana | **1.12** | 1.36 | 1.66 |
| Afrikaans | **1.45** | 1.58 | 1.67 |
| Chichewa | **1.62** | 1.71 | 2.26 |
| Kinyarwanda | **1.59** | 1.67 | 2.19 |
| Yoruba | **1.14** | 1.31 | 1.62 |
| Igbo | **1.15** | 1.31 | 1.69 |
| Hausa | **1.22** | 1.35 | 1.65 |
| Somali | **1.47** | 1.57 | 1.91 |
| Wolof | **1.61** | 1.68 | 1.98 |
| Amharic | 1.90 | **1.88** | 8.95 |

The GPT-4o column is the "language tax". For the same text it needs about a quarter more pieces in most of these languages, and almost 5 times as many in Amharic.

## 5. Honest limits and next steps (1 min)

- The superwords help most in Sesotho, Setswana, Yoruba and Igbo (up to 18% fewer pieces than plain BPE). They hardly help isiZulu and isiXhosa, where words are already long, and not at all in Amharic.
- Adding Kinyarwanda and Chichewa made the other 12 a tiny bit worse: 14 languages now share the same 50,000 pieces. Next version: a bigger vocabulary and about 25 languages, including Oromo, Malagasy, Shona, Tigrinya, Lingala and Luganda. Ask the room: who should decide which languages come next?
- Yoruba written with full tone marks ("Ẹ káàárọ̀") breaks into many small pieces, while the same words without tone marks stay whole. Most Yoruba on the web leaves tone marks out, so that's what it learned. Correctly marked text deserves better: next version needs more carefully written Yoruba (and Igbo). Show this live with the Yoruba button. It is a good example of how data decides who an AI serves well.
- Not yet tested on real AI tasks (understanding, translation).
- Next: publish it openly through ZFutures.

## Questions you may get

- *Is this an AI?* No. It is the first step every language AI takes before it "thinks". A better first step helps everything after it.
- *Does it keep what I type?* No. It runs in your browser and nothing is sent anywhere.
- *Why compare with GPT-4o?* It is one of the most used AI tools today, and its tokenizer is public, so anyone can check the numbers. It also has a much bigger vocabulary (about 200,000 pieces against our 50,000), so beating it on African languages shows how much a focused design matters.
- *Can we use it in our app?* Yes, once it is published with an open licence.
