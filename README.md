# Abhijit Ghosh | STEAM & Technology Educator

<p align="center">
  <img src="https://img.shields.io/badge/Next.js-App%20Router-black?style=for-the-badge&logo=next.js" alt="Next.js" />
  <img src="https://img.shields.io/badge/TypeScript-Strict-blue?style=for-the-badge&logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Tailwind%20CSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Motion-Animations-FF5C5C?style=for-the-badge&logo=framer" alt="Motion" />
</p>

<p align="center">
  <strong>A personal portfolio bringing together education, technology, creativity and software development.</strong>
</p>

<p align="center">
  <a href="https://github.com/abhi-ghosh">GitHub</a>
  &nbsp; · &nbsp;
  <a href="https://abhiwillcode.vercel.app/">Developer Portfolio</a>
  &nbsp; · &nbsp;
  <a href="https://jobskru.com/profile/abhiwillteach">JobsKru</a>
</p>

---

## 👋 About

Welcome to my STEAM & Technology Educator portfolio.

This project presents my teaching philosophy, academic background, professional credentials, lesson demonstrations and software development projects in one place.

It is designed to communicate the intersection of my interests in **STEAM education, computing, science, mathematics and technology**.

The website features a dark visual identity, custom lesson illustrations, responsive layouts and subtle scroll-triggered animations.

## ✨ Features

| Feature                | Description                                                                    |
| ---------------------- | ------------------------------------------------------------------------------ |
| 🎓 Educator profile    | Introduction, academic background and professional experience                  |
| 📚 Teaching showcase   | Eight lesson demonstrations across computing, science, mathematics and English |
| 🧠 Teaching philosophy | My approach to curiosity, clarity, resilience and learning through technology  |
| 🏅 Credentials         | Professional certifications, educator credentials and ongoing courses          |
| 💻 Software projects   | Selected applications and development projects                                 |
| 📄 Lesson plans        | Downloadable lesson resources with progress indicators                         |
| 🎬 Introduction video  | Embedded video introducing my teaching profile                                 |
| 📱 Responsive design   | Layouts optimized for mobile, tablet and desktop                               |
| ✨ Scroll animations   | Viewport-triggered reveal animations powered by Motion                         |

## 🛠️ Tech Stack

**Framework & Language**

- [Next.js](https://nextjs.org/) - App Router
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)

**Styling & Animation**

- [Tailwind CSS v4](https://tailwindcss.com/)
- [Motion for React](https://motion.dev/docs/react)

**Icons**

- [Reicon](https://reicon.dev/icons) via `reicon-react`

**Development**

- npm
- Git & GitHub
- Vercel

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed:

- [Node.js](https://nodejs.org/) 20.9 or newer
- npm

### Installation

Clone your repository:

```bash
git clone https://github.com/abhi-ghosh/teaching-portfolio.git
```

Navigate into the project:

```bash
cd teaching-portfolio
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Useful Commands

```bash
# Start development server
npm run dev

# Run TypeScript checks
npm run typecheck

# Run linting
npm run lint

# Create production build
npm run build
```

## 📂 Project Structure

The project follows a component-based architecture, with content separated from presentation.

```text
teaching-portfolio/
│
├── public/
│   ├── credentials/
│   ├── downloads/
│   ├── images/
│   └── favicon.svg
│
├── src/
│   ├── app/
│   │   └── globals.css
│   │
│   ├── components/
│   │
│   ├── lib/
│   │   └── styles.ts
│   │
│   └── data.tsx
│
├── next.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## ✏️ Customizing Content

Most portfolio content is centralized in:

`src/data.tsx`

This is the main place to make content changes without having to edit individual presentation components.

You can update:

- **Profile:** Name, role, location, contact details and social links.
- **Hero:** Introduction, focus areas and navigation.
- **CVs:** Download links for teaching resumes.
- **Teaching:** Lesson topics, categories, descriptions and YouTube destinations.
- **Lesson plans:** Resource descriptions, progress and download links.
- **Credentials:** Qualification names, institutions, verification links and course progress.
- **Teaching philosophy:** Personal teaching principles and descriptions.
- **Projects:** Project descriptions, technology stacks and destinations.
- **Experience:** Professional history and language proficiency.
- **Contact:** Email, LinkedIn, JobsKru and JobsDB links.

The content is driven by data objects and arrays, keeping it separate from the JSX that renders the interface.

## 🎨 Styling & Design System

The project follows a **Tailwind-first styling approach**.

Component-specific styling is written directly in JSX using Tailwind utility classes.

The styling architecture is intentionally simple:

- `src/app/globals.css` contains design tokens, theme mappings and global resets.
- `src/lib/styles.ts` contains shared Tailwind class strings reused across components.
- Individual components use inline Tailwind utilities for layout, spacing, typography, responsive behaviour and interaction states.

Colours and fonts are centralized through CSS variables and Tailwind's `@theme inline` configuration.

The portfolio intentionally uses a dark-only colour scheme.

## 🎬 Teaching Demonstrations

The teaching showcase currently contains eight demonstrations, all marked **Coming soon**.

Their links currently open YouTube search results for their respective topics, keeping the cards useful while original lesson videos are being prepared.

When a lesson video is published, update its `videoUrl` in `src/data.tsx` to the actual YouTube watch URL.

The current lesson sequence is:

| Area                       | Topics                                 |
| -------------------------- | -------------------------------------- |
| 💻 Computing & Programming | Scratch, Python, JavaScript, Recursion |
| 🧪 Chemistry               | Mole Concept & Molar Mass              |
| ⚡ Physics                 | Ohm's Law                              |
| 📐 Mathematics             | The Quadratic Formula                  |
| 📝 English                 | Pronouns                               |

VEX GO and VEX 123 appear as educator credentials only. The portfolio does not claim to offer lessons using VEX equipment.

## 📄 Lesson Plans

Lesson-plan objects use a `progress` property to control their presentation.

Example:

```ts
{
  subject: "COMPUTING",
  title: "Recursion in Programming",
  detail: "Planned lesson resource",
  progress: "pending",
}
```

**Progress states:**

- `pending` - Displays an In Development status and hides the download link.
- `done` - Displays a download link when `downloadUrl` and `downloadFilename` are provided.

To publish a completed lesson plan:

1. Place the PDF inside `public/downloads/`.
2. Update its matching object in `src/data.tsx`.
3. Set `progress` to `"done"`.
4. Add the correct `downloadUrl` and `downloadFilename`.

## 🏅 Credentials & Certificates

Completed qualifications are displayed in the order defined in `src/data.tsx`.

The Raspberry Pi Foundation Scratch certificate uses a local PDF:

```text
/credentials/Abhijit_Ghosh_Scratch_Certificate_RaspberryPiFoundation.pdf
```

Place the certificate in `public/credentials/` using that exact filename.

The ZIP includes `public/credentials/README.txt` as a reminder, but the certificate itself was not included in the supplied project assets.

Credential links use different labels depending on their destination:

- **Verify credential** - External verification URLs.
- **View certificate** - Local PDF certificates.

The Forage job simulation is presented separately from professional certifications and explicitly labelled as a simulation.

Ongoing course progress is maintained in `src/data.tsx`:

- ASU TESOL: 90%
- Meta Back-End Developer Professional Certificate: 50%

Update these values as progress changes.

## 💻 Software Projects

The projects section showcases selected software development work alongside links to live demonstrations.

The Projects heading links directly to my [GitHub profile](https://github.com/abhi-ghosh) and [Developer Portfolio](https://abhiwillcode.vercel.app/).

## 📬 Contact & Profiles

You can find my professional profiles through the website:

- [GitHub](https://github.com/abhi-ghosh)
- [LinkedIn](https://linkedin.com/in/abhiwillcode)
- [JobsKru](https://jobskru.com/profile/abhiwillteach)
- [JobsDB](https://th.jobsdb.com/profiles/abhijit-ghosh-p67jmjrk3c)

The contact section also includes an email link. The footer intentionally avoids duplicating the LinkedIn link.

## 🌐 Deployment

The portfolio is designed to be deployed through [Vercel](https://vercel.com/).

### Deploy from GitHub

1. Create a new, empty GitHub repository.
2. Extract the project ZIP and open the project directory in your terminal.
3. Initialize Git and commit the project:

```bash
git init
git add .
git commit -m "Initial portfolio"
```

4. Connect your local project to your GitHub repository and push the code.
5. Import the repository into Vercel.
6. Vercel should automatically detect Next.js and configure the build settings.

No environment variables are required for the current website.

## 🖼️ Included Assets

| File                                                    | Purpose                    |
| ------------------------------------------------------- | -------------------------- |
| `public/images/abhijit-ghosh.webp`                      | Profile photograph         |
| `public/downloads/Abhijit_Ghosh_STEAM_CV.pdf`           | STEAM & Technology CV      |
| `public/downloads/Abhijit_Ghosh_Science_Teacher_CV.pdf` | Science Teacher CV         |
| `public/favicon.svg`                                    | Custom AG monogram favicon |

The introduction video is embedded using the YouTube video ID configured in `src/data.tsx`.

## 📦 Dependencies & Resources

- [Next.js](https://nextjs.org/)
- [React](https://react.dev/)
- [TypeScript](https://www.typescriptlang.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Motion for React](https://motion.dev/docs/react)
- [Reicon](https://reicon.dev/icons)

---

<p align="center">
  Designed and developed with ♡ by <strong>Abhijit Ghosh</strong>
</p>

<p align="center">
  <a href="https://github.com/abhi-ghosh">GitHub</a>
  &nbsp; · &nbsp;
  <a href="https://abhiwillcode.vercel.app/">Developer Portfolio</a>
</p>
