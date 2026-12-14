<div align="center">
  <img src="public/og-image.png" alt="AgeVersal — Your Age. Your Time. Your Story." width="100%" />

  # AgeVersal

  **Your Age. Your Time. Your Story.**

  Precision age calculators, birthday countdowns, Gregorian date utilities, and personal life-milestone tools.

  <p>
    <strong>17 calculators</strong> · <strong>3 focused tool suites</strong> · <strong>Local-first calculations</strong>
  </p>
</div>

---

## Overview

**AgeVersal** is a responsive web application for calculating chronological age, tracking birthdays, comparing dates, and exploring meaningful calendar milestones. It brings 17 practical tools together in three focused suites: **Age & Birthday**, **Date & Time**, and **Life & Milestones**.

The project is built around reliable calendar arithmetic rather than rough month-length approximations. Its date engine uses validated Gregorian civil dates and integer Julian Day Number calculations to handle leap years, month boundaries, date differences, and weekday lookups consistently.

Age and date calculations run in the user's browser. No account is required, and the application does not need a third-party API key for its current calculator features.

## Features

### 1. Age & Birthday

| Tool | What it does |
|---|---|
| **Age Calculator** | Calculates chronological age in years, months, and days, along with total elapsed days, completed weeks and months, the next birthday, and the next milestone. An optional birth time adds hour/minute/second precision. |
| **Birthday Countdown** | Displays a live days, hours, minutes, and seconds countdown to the next birthday, using India Standard Time (IST). |
| **Age Difference** | Compares two dates of birth, identifies who is older, and calculates the exact calendar gap. |
| **Age on Any Date** | Calculates a person's age on a selected past or future reference date. |
| **Pet Age Calculator** | Estimates human-equivalent age and life stage for dogs and cats. Dog estimates can be adjusted by size: small, medium, large, or giant. |

### 2. Date & Time

| Tool | What it does |
|---|---|
| **Date Difference** | Measures the calendar duration between two dates in years, months, days, and total days. |
| **Days Between Dates** | Counts calendar days with inclusive or exclusive counting. |
| **Weeks Between Dates** | Calculates completed weeks and remaining days between two dates. |
| **Add Days to Date** | Adds days, weeks, months, or years to a starting date. |
| **Subtract Days from Date** | Subtracts days, weeks, months, or years from a starting date. |
| **Leap Year Calculator** | Checks Gregorian leap-year rules and lists leap years within a selected range. |
| **Time Duration Calculator** | Calculates hours, minutes, seconds, and decimal hours, including durations that cross midnight. |
| **Days Until a Date** | Counts the days and weeks remaining until a selected date. |
| **Business Days Calculator** | Counts working days with inclusive counting, optional Saturday workdays, and optional exclusions for 26 January, 15 August, and 2 October. |
| **Calendar & Weekday Finder** | Displays a month calendar and identifies the weekday for a selected date. |

### 3. Life & Milestones

| Tool | What it does |
|---|---|
| **Life Statistics & Milestones** | Calculates days lived and projects milestones such as 1,000 weeks, 10,000 days, and decade birthdays. It also displays clearly labelled illustrative estimates for heartbeats, breaths, and sleep time. |
| **Day of Birth Finder** | Finds the weekday, day of the year, quarter, month length, and leap-year status for a date. |

### Experience and usability

- Responsive layout for desktop, tablet, and mobile screens.
- Light and dark themes.
- Searchable tool directory, including the `Ctrl + K` / `Cmd + K` shortcut.
- Recently used tools and saved favourites.
- Copyable calculator summaries where available.
- Related-tool navigation, breadcrumbs, and not-found handling.
- Motion effects that respect the user's reduced-motion preference.
- Page-level metadata, Open Graph/Twitter metadata, and structured data support.

## Screenshots and preview assets

The repository includes a branded social-preview graphic at `public/og-image.png`, favicon assets, Apple touch icons, Android icons, and a web app manifest. The preview graphic is used at the top of this README.

## Technology Stack

| Area | Technology |
|---|---|
| UI | React 19 |
| Language | TypeScript |
| Build tool and dev server | Vite 8 |
| Styling | Tailwind CSS 4 |
| Routing | React Router 7 |
| Animation | Motion |
| Icons | Lucide React |
| Server wrapper | Node.js + Express |
| Development TypeScript runner | `tsx` |
| Unit tests | Node.js built-in test runner (`node:test`) |
| Static hosting configuration | Netlify |

## How It Works

AgeVersal separates the user interface from its calendar calculation logic:

1. A user enters a date, time, or calculation option in a React tool page.
2. The page validates the input and calls a function from the calculation modules.
3. The calculation layer performs Gregorian calendar, age, date-duration, or time-duration arithmetic.
4. The result is presented in the interface and can be copied where the tool supports it.
5. Theme, favourites, and recently used tool IDs are stored locally in the browser.

```mermaid
flowchart TD
    A[User] --> B[React + TypeScript Interface]
    B --> C[Tool Pages and Input Validation]
    C --> D[Calculation Modules]
    D --> E[Civil Date and Gregorian Calendar Logic]
    D --> F[Age and Milestone Logic]
    D --> G[Date and Time Utility Logic]
    E --> H[Calculated Result]
    F --> H
    G --> H
    H --> I[Result UI / Copy Summary]
    B <--> J[Browser Local Storage]
    K[Express Server] --> L[Static App and SEO Endpoints]
    K -. development .-> M[Vite Middleware]
```

### Calendar calculation approach

- Dates are represented as validated `CivilDate` values (`year`, `month`, and `day`).
- Date-only calculations use integer Julian Day Numbers to avoid common JavaScript `Date` timezone-shift issues.
- Gregorian leap-year rules include century exceptions: years divisible by 100 are not leap years unless also divisible by 400.
- Calendar differences use actual month lengths, not a fixed 30-day month approximation.
- Date display includes the Indian `DD/MM/YYYY` format; several current-date calculations use `Asia/Kolkata` as the default timezone.

## Project Structure

```text
ageversal-main/
├── public/
│   ├── favicon and app icons
│   ├── og-image.png
│   ├── robots.txt
│   ├── sitemap.xml
│   └── site.webmanifest
├── src/
│   ├── components/
│   │   ├── calculator/       # Calculator layouts, date inputs, FAQ sections
│   │   ├── cards/            # Tool cards
│   │   ├── home/             # Homepage visuals
│   │   ├── layout/           # Navbar, footer, creator credit
│   │   ├── navigation/       # Search modal
│   │   └── ui/               # Shared UI and motion components
│   ├── data/
│   │   ├── discoveryFacts.ts
│   │   └── toolsRegistry.ts
│   ├── hooks/                # Theme, local preferences, page SEO
│   ├── lib/
│   │   └── calculations/     # Age, civil date, and date/time calculations
│   ├── pages/
│   │   ├── age/              # Age and birthday tools
│   │   ├── date/             # Date and time tools
│   │   └── info/             # About, contact, privacy, and terms pages
│   ├── App.tsx
│   ├── index.css
│   └── main.tsx
├── .env.example
├── netlify.toml
├── package.json
├── server.ts
├── tsconfig.json
└── vite.config.ts
```

## Getting Started

### Prerequisites

- Node.js and npm, or Bun.
- Git (optional, for cloning the repository).

### 1. Clone the repository

```bash
git clone <your-repository-url>
cd ageversal-main
```

Replace `<your-repository-url>` with the URL of your GitHub repository. When working from the downloaded project ZIP, extract it and open the `ageversal-main` directory in your terminal.

### 2. Install dependencies

Using npm:

```bash
npm install
```

Or using Bun:

```bash
bun install
```

### 3. Configure environment variables

Copy the example environment file:

```bash
cp .env.example .env
```

On Windows PowerShell:

```powershell
Copy-Item .env.example .env
```

The current example file contains one setting:

| Variable | Purpose | Default |
|---|---|---|
| `APP_URL` | Base URL used by the Express server when generating absolute URLs in `robots.txt` and `sitemap.xml`. | `http://localhost:3000` |
| `PORT` | Optional Express listening port. | `3000` |

`PORT` is read by `server.ts` but is not listed in `.env.example`. No API key is required for the currently implemented calculator features.

### 4. Start the development server

```bash
npm run dev
```

Or with Bun:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The development server is an Express application with Vite middleware and hot-module reloading.

## Available Scripts

| Command | Description |
|---|---|
| `npm run dev` | Starts the Express + Vite development server. |
| `npm run build` | Builds the frontend into `dist/`. |
| `npm run preview` | Runs Vite's local preview server for the production build. |
| `npm start` | Starts the Express server in production mode; run the build first. |
| `npm run lint` | Runs the TypeScript compiler in no-emit mode (`tsc --noEmit`). This script is a type check, not an ESLint run. |
| `npm run clean` | Removes the `dist` directory and generated `server.js` file. |

### Build for production

```bash
npm run build
npm run preview
```

To run the production Express server after building:

```bash
npm start
```

The production Express server serves the generated `dist/` directory and provides server-generated `robots.txt` and `sitemap.xml` endpoints.

## Running the Tests

The repository includes calculation tests using Node's built-in test runner. There is currently no `test` script in `package.json`; run the test file directly from the project root:

```bash
node --import tsx --test src/lib/calculations/calculations.test.ts
```

The tests cover date validation, Gregorian leap-year rules, exact age calculations, February 29 birthday conventions, month-end dates, weekday calculations, age differences, life statistics, pet-age estimates, inclusive/exclusive date ranges, business days, and overnight time durations.

Run the TypeScript check separately with:

```bash
npm run lint
```

## Deployment

### Netlify

The repository includes a `netlify.toml` configuration:

| Setting | Value |
|---|---|
| Build command | `npm run build` |
| Publish directory | `dist` |
| Routing | Single-page application fallback to `/index.html` |

To deploy:

1. Push the project to GitHub.
2. Import the repository in Netlify.
3. Confirm the build command is `npm run build`.
4. Confirm the publish directory is `dist`.
5. Deploy the site.

The Netlify configuration also defines basic security headers and cache headers for static assets. Netlify serves the built static frontend; it does not run the Express `server.ts` process as part of this static configuration.

**SEO deployment note:** Netlify publishes `public/robots.txt` and `public/sitemap.xml` as static files. The included static sitemap currently contains path-only `<loc>` entries. For a production launch, update those entries to the site's full canonical URLs. When hosting through the Express server instead, `APP_URL` is used to generate absolute sitemap and robots URLs dynamically.

### Other Node.js hosting

For a Node.js host that supports a long-running Express process:

1. Install dependencies.
2. Set `APP_URL` to the public site URL and `PORT` if required by the host.
3. Run `npm run build`.
4. Start the server with `npm start`.

The hosting platform must support a persistent Node.js process for this deployment option.

## Privacy and Data Handling

AgeVersal is designed to run its calculator logic locally in the browser:

- Birth dates, selected calendar dates, and calculator inputs are processed by client-side code.
- No account or sign-in is required.
- The application uses browser `localStorage` for the theme preference, favourite tool IDs, and recently visited tool IDs.
- The Privacy Policy page includes a control to clear those locally saved preferences.
- The current application source does not include a database-backed user profile or calculator API.

### Current implementation limitations

A few behaviors should be understood before using the site in a production context:

- **Contact form:** the form validates the entered details and displays a local confirmation. It does not currently send an email or submit the message to a backend service.
- **Business holidays:** the business-day calculator can exclude 26 January, 15 August, and 2 October. It is not a complete state-wise, regional, or annually updated holiday calendar.
- **Biological statistics:** heartbeat, breath, and sleep figures are estimates based on stated population-average assumptions; they are not measured personal health data.
- **Pet age:** dog and cat age conversions are illustrative veterinary-guideline estimates. They are not a diagnosis or a substitute for advice from a veterinarian.
- **Official eligibility dates:** always verify exam, employment, legal, or government cutoff dates with the organization responsible for the rule.
- **Birth-time precision:** when no time of birth is provided, the app labels hour/minute/second totals as estimates rather than presenting them as exact.

## Contributing

Contributions that improve calculation accuracy, accessibility, usability, documentation, or test coverage are welcome.

1. Fork the repository.
2. Create a feature branch:

   ```bash
   git checkout -b feature/your-change
   ```

3. Make your changes and add or update tests for calculation logic.
4. Run the TypeScript check and calculation tests.
5. Build the application to check for production compilation issues:

   ```bash
   npm run lint
   node --import tsx --test src/lib/calculations/calculations.test.ts
   npm run build
   ```

6. Commit your changes and open a pull request with a clear description.

### Guidelines for calculation changes

- Keep date-only operations timezone-safe.
- Validate dates before performing calculations.
- Handle leap days, month-end dates, and year boundaries explicitly.
- Avoid fixed-length month or year assumptions for calendar differences.
- Label estimates clearly and do not present them as exact measurements.
- Add regression tests for edge cases.

## License

No license file is included in the supplied project. Add a `LICENSE` file before publishing the repository with an explicit open-source license. Until then, the project's reuse and distribution terms are not specified.

---

<div align="center">
  <strong>AgeVersal — Every Moment Has a Story.</strong>
  <br />
  Made to help you understand your age, your dates, and the milestones in between.
</div>
