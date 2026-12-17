# Saheli — a women’s health companion

*Saheli* means “female friend”. A fast, private chatbot for women’s health that runs entirely in the browser. No build step, no dependencies, no server.

## What it covers
**Periods and hormones:** period pain, heavy or irregular bleeding, PCOS/PCOD, PMS and PMDD, thyroid and hair loss.
**Pregnancy and after:** early pregnancy care, postpartum recovery, baby blues, breastfeeding.
**Everyday gynaecological health:** UTIs, discharge and itching, breast changes, contraception.
**Across life:** perimenopause and menopause, anaemia and iron, bone health, sleep, stress and mood, plus common illnesses.

## Built for safety
- **Emergency detection first.** Soaking a pad every hour, bleeding or reduced baby movement in pregnancy, waters breaking, severe pelvic pain, chest pain and similar trigger a full-width alert with the right number for your region.
- **Abuse and assault.** Gets a supportive reply with a women’s helpline (India 181/1091, US, UK) rather than a generic answer.
- **Mental health.** Self-harm phrases get a caring reply and a crisis line.
- **Guided symptom check** with women-specific starting points and a clear next step.

## Built for privacy
- Chats stay in your browser. **Private mode** saves nothing.
- **Quick exit** button (or press Esc twice) clears the screen and leaves instantly.

## Tools
Period and ovulation estimator, pregnancy due date and trimester calculator, BMI, 4-7-8 breathing, voice input and read-aloud, dark mode, export chat.

## Run it
Open `index.html`, or `python -m http.server`.

## Optional AI backend
```html
<script>window.PULSE_ENDPOINT = "https://your-server.example/chat";</script>
```
Receives `{ "message", "messages" }`, returns `{ "reply" }`. Keep API keys on your server. Emergency, abuse, and self-harm checks always run locally first.

## Extend
Add an entry to `KB` in `script.js`: `{ k: /regex/, t, say, care: [], see: [] }`. Have new content reviewed by a clinician before publishing.

## Disclaimer
General information only, not medical advice, diagnosis, or treatment. In an emergency, call your local emergency number. Helpline numbers should be re-checked before you deploy.
