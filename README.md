<div align="center">

<img src="public/assets/display.png" alt="Talk2Doc — Find care that speaks your language" width="100%" />

<br />

# Talk2Doc – Multilingual Healthcare Platform

Multilingual symptom checker matching foreign residents in Korea to hospitals by language.

<br />

[![Next.js](https://img.shields.io/badge/Next.js-16-black?logo=next.js)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss)](https://tailwindcss.com)
[![shadcn/ui](https://img.shields.io/badge/shadcn%2Fui-black?logo=shadcnui&logoColor=white)](https://ui.shadcn.com)
[![Vercel](https://img.shields.io/badge/Deployed-Vercel-black?logo=vercel)](https://vercel.com)

</div>

---

## TL;DR

Multilingual healthcare platform that helps foreigners in Korea find hospitals in their language, describe symptoms to an AI assistant, and book appointments or human translators — built in 3 days, won the Grand Prize.

---

## The Problem

**2.5 million foreigners** live in Korea. **1.3 million** hold national health insurance. But when they get sick, nearly every hospital website and phone line operates in Korean only.

Existing platforms either target Korean locals or cater to medical tourists. There is nothing for everyday foreign residents who need to find a nearby clinic where someone actually speaks their language.

---

## Demo

<div align="center">
  <img src="public/assets/talk2doc.gif" alt="Talk2Doc demo" width="320" />
</div>

---

## How It Works

<img src="public/assets/user-workflow.png" alt="User workflow: search by language → AI symptom check → book appointment → leave review" width="100%" />

| Step | What happens |
|------|-------------|
| **1. Search** | Filter hospitals by your language and location |
| **2. Diagnose** | Describe symptoms in your language; the AI recommends the right clinic type |
| **3. Book** | Confirm an appointment or request a human/AI translator |
| **4. Review** | Leave a rating so the next foreigner knows what to expect |

---

## Screenshots

<div align="center">
  <img src="public/assets/chat-question.png" alt="Hospital search results with language tags" width="320" style="margin-right: 16px" />
  &nbsp;&nbsp;&nbsp;
  <img src="public/assets/chat-response.png" alt="AI assistant recommending dental clinics for a toothache" width="320" />
</div>

<p align="center"><sub>Left: hospital search results filtered by language &nbsp;|&nbsp; Right: AI assistant recommending clinics for a reported symptom</sub></p>

---

## Features

- **Hospital search by language & location** — find clinics with staff who actually speak your language, not just Google Translate
- **AI symptom triage** — describe what you're feeling in your own language; the assistant identifies the right specialty and surfaces matching hospitals
- **Translator booking** — human and AI translation options for cases where no nearby clinic covers your language
- **Community reviews** — ratings and notes from other foreigners, so results are trustworthy from day one

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript 5 |
| UI | shadcn/ui + Radix UI + Tailwind CSS 4 |
| AI | Vercel AI SDK |
| Forms | React Hook Form + Zod |
| Deployment | Vercel |

---

## Hackathon Context

Built at the **MakerSpace Global Hackathon** at Dongguk University as a team of four. Won the **Grand Prize (대상)** — the top award across all participating teams.

Timeline: idea to working demo in **3 days**.

---

## What We Learned

- **A specific user makes decisions faster.** Building around "Sara in Seoul" — a Russian-speaking resident who needs a doctor — meant every feature debate had a clear answer.
- **Scoping is a skill.** We cut three features in the first hour. The demo was cleaner for it.
- **Pitching is different from building.** Judges want a story, not a feature list.
- **The real signal was the room.** Winning felt good, but seeing actual foreigners nod at the problem during the presentation was the most valuable moment.

