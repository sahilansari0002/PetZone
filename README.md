<a name="overview"></a>
<img src="docs/readme-hero.svg" width="100%" alt="Pet Zone · Animal adoption · React · TypeScript · Supabase">

<p align="center"><a href="https://petzoneakola.netlify.app"><strong>Live demo ↗</strong></a> &nbsp; ✦ &nbsp; <a href="LICENSE.md"><strong>License</strong></a> &nbsp; ✦ &nbsp; <a href="https://sahil-ali-java-portfolio.compassionatehorn32.chatgpt.site"><strong>Portfolio ↗</strong></a> &nbsp; ✦ &nbsp; <a href="https://www.linkedin.com/in/sahilansari0002/"><strong>LinkedIn ↗</strong></a></p>

**Pet Zone** · Visitors can browse pets, open an adoption application and explore products or donations. Separate admin pages cover pets and shelters.

| Explore | What to look for |
| :--- | :--- |
| [`AdoptionPage.tsx`](src/pages/AdoptionPage.tsx) | Follow the adoption application. |
| [`supabase.ts`](src/lib/supabase.ts) | Check how the browser client is configured. |
| [`index.ts`](supabase/functions/send-adoption-email/index.ts) | Review the notification function. |

## Run locally

Set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` for your own Supabase project in a local environment file. Use a browser-safe key. The tables and access policies must also exist in that project.

```sh
git clone https://github.com/sahilansari0002/PetZone.git
cd PetZone
npm ci
npm run dev
```

Open the local URL printed by the development server. Use `npm run build` for a production build.

<a href="https://www.linkedin.com/in/sahilansari0002/"><img src="docs/readme-connect.svg" width="100%" alt="Connect with Sahil Ali on LinkedIn"></a>
