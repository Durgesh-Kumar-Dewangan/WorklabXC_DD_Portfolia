# Durgesh XC · AI/ML Developer Portfolio

Personal portfolio of **Durgesh Kumar Dewangan**, B.Tech (Hons.) CSE (AI) student at CSVTU Bhilai and AI/ML developer. It is a zero-dependency static site (plain HTML, CSS and JavaScript), so it deploys to Vercel with no build step.

- Light and dark theme that follows the visitor's system setting
- Animated neural-network hero, scroll reveals, project cards that expand
- Preview dialogs for the resume, UI screenshots, newsletter issues and screen recordings
- Respects `prefers-reduced-motion`
- Accessible: semantic sections, labelled buttons, keyboard-friendly dialogs

## Project structure

```
.
├── index.html              # All page content (sections, project cards, preview templates)
├── 404.html                # Custom not-found page
├── favicon.svg
├── robots.txt
├── vercel.json             # Clean URLs, security headers, long-term asset caching
├── .gitignore
└── assets/
    ├── css/style.css       # All styling and theme variables
    ├── js/main.js          # Animations, card toggles, contact email switcher
    ├── js/preview.js       # Preview dialog (documents + videos) and its config
    ├── img/                # Portrait, logos, resume pages, EAIE screens, newsletter issues, video posters
    └── video/              # WorkLab walkthrough and Self-Healing ERP recordings (.mp4)
```

## Run locally

Any static server works:

```bash
python3 -m http.server 8000
# open http://localhost:8000
```

Or `npx serve .`. Opening `index.html` directly also works.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: portfolio"
git branch -M main
git remote add origin https://github.com/Durgesh-Kumar-Dewangan/<repo-name>.git
git push -u origin main
```

## Deploy on Vercel

**Dashboard (recommended)**

1. Go to [vercel.com/new](https://vercel.com/new) and import the GitHub repository.
2. Framework Preset: **Other**. Leave Build Command and Output Directory empty.
3. Click **Deploy**. Every push to `main` redeploys automatically.

**CLI**

```bash
npm i -g vercel
vercel          # preview deployment
vercel --prod   # production deployment
```

### After the first deploy

Social-share previews (Open Graph) need an absolute image URL. In `index.html`, change

```html
<meta property="og:image" content="assets/img/portrait.jpg">
```

to your live URL, for example `https://your-site.vercel.app/assets/img/portrait.jpg`, and add `<meta property="og:url" content="https://your-site.vercel.app/">`.

## Content summary

### Profile

- Durgesh Kumar Dewangan, Bhilai, India
- B.Tech (Honors), Computer Science & Engineering (AI), Chhattisgarh Swami Vivekanand Technical University, Bhilai, 2023 to June 2027
- CGPA 7.07 (till 6th semester)
- Focus: LLM and RAG systems with groundedness checks, trust scores and explainability
- Languages: Hindi, English

### Experience

| Role | Period | Highlights |
| --- | --- | --- |
| AI/ML Intern, TestAIng Solutions Pvt. Ltd. (AiEnsured) | Feb 2026 – June 2026 | Deployed 3 AI evaluation projects into an internal AI testing platform via REST APIs. Built Groundedness, Faithfulness, Hallucination Detection and Trust Score modules. Designed Multi-RAG and Multimodal RAG pipelines (LangChain, Gemini, Hugging Face, FAISS, ChromaDB). Implemented SHAP, LIME and evidence tracing. Built FastAPI services and ingestion pipelines. |

### Projects

| Project | Period | Stack | Summary |
| --- | --- | --- | --- |
| Enterprise AI Implementation Engineer | Nov 2026 – present | Python, FastAPI, React, REST APIs, OAuth, PostgreSQL, Docker, Pytest | Turns business requirements into a technical spec, API integration plan and tested starter code, with human review. [Live demo](https://eaie.vercel.app/) |
| ERP Doctor: debugging and recovery | Nov 2026 – present | Python, FastAPI, React, PostgreSQL/Supabase, NetworkX, React Flow, Pytest | Diagnoses ERP failures from logs and health signals, maps blast radius, asks approval before fixes, verifies and audits. |
| Self-Healing ERP incident response | Oct 2026 – present | Python, FastAPI, React, PostgreSQL, Redis (optional), Pytest | Alert to verified closure with runbooks, rollback, approvals and an audit timeline. |
| NSYA: AI syllabus-to-learning-path platform | July 2026 – present | Python, FastAPI, FAISS, BM25, SQLite, JavaScript, Mistral, Groq, Gemini, Ollama | Syllabus (PDF, image or text) to a full ordered course with per-lesson trust reports. Hybrid vector and BM25 retrieval, 83 offline tests. |
| WorkLab3D: interactive 3D learning | 2026 – present | Three.js, Babylon.js, Python, FastAPI | 3D learning space deployed for the Programmers' Paradise technical society. |
| AI Evaluation Framework | May 2026 | Python, FastAPI, LangChain, Gemini, FAISS, SHAP, LIME | Groundedness, faithfulness and hallucination checks with trust score, exposed through REST APIs. |
| WorkLaB.ai: AI-powered assessment platform | 2025 – 2026 | React, TypeScript, Node.js, Tailwind CSS, Supabase, PostgreSQL, Gemini/GPT | Syllabus to practice test, automatic grading, in-browser compiler, study planning. |
| AI Resume Analyzer & Career Assistant | Dec 2025 | Python, OpenAI/Gemini, prompt engineering | ATS compatibility check and skill recommendations with structured JSON output. |

Also featured: **WireSwift**, a monthly LinkedIn newsletter on AI, tech and innovation (issues are viewable inside the site).

### Skills

- **GenAI & LLM:** OpenAI, Gemini, Mistral, Groq, Ollama, Hugging Face, LLaMA, LangChain, RAG, Multi-RAG, embeddings, prompt engineering, model evaluation, SHAP, LIME
- **Languages & backend:** Python, JavaScript, TypeScript, SQL, FastAPI, Node.js, REST APIs, API integration, OAuth, data ingestion, debugging
- **Search & databases:** FAISS, ChromaDB, BM25, SQLite, PostgreSQL, Supabase, Redis
- **Frontend & 3D:** React, Tailwind CSS, Three.js, Babylon.js, React Flow
- **Tools & delivery:** Git/GitHub, Linux, Docker, Pytest, CI/CD, deployment, automation, AWS (testing exposure), Grafana k6, NetworkX
- **Product & operations:** Excel, Word, troubleshooting, technical documentation, explaining AI simply, cross-team coordination

### Certifications

- DataCamp: Forward Deployed Engineer Career Track (in progress)
- DataCamp: AI Engineer for Data Scientists Associate (ID AEDS0014771139536, valid Feb 2026 – Feb 2028)
- DataCamp: AI Engineer for Developers Associate (ID AIEDA0012062113306, valid Feb 2026 – Feb 2028)
- Google Cloud Skills Boost: Prompt Design in Vertex AI (badge)
- NVIDIA: Building LLM Applications With Prompt Engineering

### Contact

- Email: durgeshcsvtu0@gmail.com (main), github.durgesh@gmail.com
- LinkedIn: https://www.linkedin.com/in/durgeshkumardewangan/
- GitHub: https://github.com/Durgesh-Kumar-Dewangan

## How to edit

| To change | Edit |
| --- | --- |
| Text, projects, skills, links | `index.html` |
| Colours, spacing, fonts | `:root` variables at the top of `assets/css/style.css` |
| Preview dialogs (which images or video each project opens) | `CFG` object in `assets/js/preview.js` |
| Photo, resume pages, screenshots | Replace the files in `assets/img/` keeping the same names |
| Videos | Replace the files in `assets/video/` |

Fonts (DM Sans, JetBrains Mono) load from Google Fonts. The site falls back to system fonts if they are blocked.

## Notes

- Total size is about 8 MB, mostly screenshots and one 3.5 MB video. Videos load only when a preview is opened and large images are lazy-loaded.
- Vercel serves `/assets/*` with a one-year immutable cache. If you replace a file, rename it (for example `portrait-v2.jpg`) so visitors get the new version.
- The resume is shown as page images inside the site. To offer a downloadable PDF, add it as `assets/resume.pdf` and link it from `index.html`.

## License

© 2026 Durgesh Kumar Dewangan. All rights reserved.
