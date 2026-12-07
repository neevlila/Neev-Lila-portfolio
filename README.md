<div align="center">

<img src="assets/readme-banner.svg" alt="Neev Lila — Developer Portfolio, Design. Engineer. Ship." width="100%" />

<br />

**An interactive portfolio built to present the work, not distract from it.**

A modern, responsive home for projects, technical experience, certifications and contact.

<br />

[**Explore Live Portfolio**](https://neevlila.vercel.app/) &nbsp; · &nbsp; [**View Projects**](https://neevlila.vercel.app/#projects) &nbsp; · &nbsp; [**Get in Touch**](https://neevlila.vercel.app/#contact)

<br />

`React 18` &nbsp; `TypeScript` &nbsp; `Vite` &nbsp; `Tailwind CSS` &nbsp; `React Three Fiber` &nbsp; `shadcn/ui`

</div>

<br />

## 01 / Overview

This repository contains the source code for [**Neev Lila's developer portfolio**](https://neevlila.vercel.app/). It combines a restrained dark visual system, interactive 3D elements and a project-first layout with a lightweight React and TypeScript application.

The site includes an introduction, background and experience, technical skills, project case studies, certifications and a working contact form. It is intended to be both a personal introduction and a practical example of frontend engineering.

**Design direction:** deep navy surfaces, electric-blue accents, readable typography, subtle motion and intentional spacing.

<br />

## 02 / Portfolio Preview

<div align="center">
  <a href="https://neevlila.vercel.app/">
    <img src="assets/home.png" alt="Screenshot of the portfolio homepage" width="100%" />
  </a>
  <sub>Homepage · Introduction and visual identity</sub>
</div>

<br />

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="assets/projects.png" alt="Portfolio projects section screenshot" width="100%" />
      <br /><sub>Selected project work</sub>
    </td>
    <td width="50%" valign="top">
      <img src="assets/skills.png" alt="Portfolio skills section screenshot" width="100%" />
      <br /><sub>Technical skills</sub>
    </td>
  </tr>
</table>

<div align="center">
  <img src="assets/certs.png" alt="Portfolio certifications section screenshot" width="100%" />
  <br /><sub>Certifications and learning</sub>
</div>

<sub>These images are committed to this repository. The live site may have changed since the screenshots were captured.</sub>

<br />

## 03 / What It Includes

| Experience | Implementation |
| :--- | :--- |
| **Responsive layout** | Tailwind CSS and reusable React components for desktop and mobile |
| **Interactive hero** | React Three Fiber / Three.js background, conditionally loaded for wider viewports |
| **Project showcase** | Cards linking to project repositories and available demos |
| **Skills and timeline** | Dedicated sections for development tools and experience |
| **Certifications** | Visual certificate gallery |
| **Contact form** | React Hook Form, Zod validation and Web3Forms submission |
| **Metadata** | Canonical URL, Open Graph, social previews and JSON-LD |
| **Lazy-loaded sections** | React lazy imports for below-the-fold page sections |

**Performance approach.** The code conditionally excludes the 3D background on mobile-width viewports and splits page sections into lazy-loaded modules. These are implementation details, not a claim that every deployment achieves a particular Lighthouse score.

<br />

## 04 / Technology

<table>
<tr>
<td width="50%" valign="top">

**Frontend**

- React 18 + TypeScript
- Vite
- Tailwind CSS
- shadcn/ui and Radix UI
- Lucide icons

</td>
<td width="50%" valign="top">

**Interaction and tooling**

- Three.js + React Three Fiber
- React Router
- React Hook Form + Zod
- ESLint
- Vercel deployment

</td>
</tr>
</table>

<br />

## 05 / Project Structure

```text
Neev-Lila-portfolio/
├── assets/                 # README screenshots and banner
├── public/                 # Public images, favicon, robots.txt
├── src/
│   ├── components/         # Header, hero, projects, skills, contact
│   │   └── ui/             # Reusable interface primitives
│   ├── hooks/              # Shared React hooks
│   ├── lib/                # Shared utilities
│   ├── pages/              # Page composition
│   ├── App.tsx             # Application routes
│   ├── index.css           # Global styles and design tokens
│   └── main.tsx            # Application entry point
├── index.html              # Document shell and metadata
├── package.json
├── tailwind.config.ts
└── vite.config.ts
```

<br />

## 06 / Run It Locally

**Prerequisites:** Node.js and npm compatible with the dependency versions in `package-lock.json`.

```bash
# Clone the repository
git clone https://github.com/neevlila/Neev-Lila-portfolio.git
cd Neev-Lila-portfolio

# Install the locked dependencies
npm ci

# Start the local development server
npm run dev
```

The Vite development server is configured to run at **http://localhost:8080**.

To create and inspect a production build:

```bash
npm run build
npm run preview
```

For static lint checks:

```bash
npm run lint
```

Some features, such as contact-form delivery, rely on third-party services and require valid provider configuration.

<br />

## 07 / Featured Work Beyond This Portfolio

| Project | Focus | Links |
| :--- | :--- | :--- |
| **VECTALIS** | Browser-native AI business intelligence and interactive data dashboards | [App](https://vectalis.vercel.app/) · [Code](https://github.com/neevlila/Vectalis) |
| **Face Mark** | Local-first face-recognition attendance and analytics | [Project](https://face-mark-alpha.vercel.app/) · [Code](https://github.com/neevlila/Face-Recognition-Attendence-System) |
| **TexSetu** | B2B textile job-work coordination | [Code](https://github.com/neevlila/TexSetu) |
| **Krishi Mitra** | AI-assisted crop guidance and agricultural information | [App](https://krishi-miitra.vercel.app/) · [Code](https://github.com/neevlila/krishi-mitra) |

<sub>This table highlights newer work across my GitHub account. The live portfolio's own Projects section is maintained separately and may showcase a different selection.</sub>

<br />

## 08 / Connect

Interested in the implementation, an internship or a collaboration? Reach out through the portfolio or one of the channels below.

**[Live Portfolio](https://neevlila.vercel.app/)** &nbsp; · &nbsp; **[GitHub](https://github.com/neevlila)** &nbsp; · &nbsp; **[LinkedIn](https://www.linkedin.com/in/neevlila/)** &nbsp; · &nbsp; **[Email](mailto:nneev223@gmail.com)**

<br />

<div align="center">

<img src="assets/readme-banner.svg" alt="" width="100%" />

<sub>Designed with intention. Built to ship.</sub>

</div>
