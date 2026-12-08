# Torin Teale — Portfolio

A personal portfolio built with React, TypeScript, Vite, Tailwind CSS, and
shadcn/ui-style components.

## Status

- The site presents Torin as a creative technologist, with a retro sci-fi
  visual style, personal introduction, and portrait.
- Three projects are listed with GitHub README links; two have screenshots and
  Name2RGB Web Launch includes a live demo.
- The Workshop project still needs a screenshot and has no live demo.
- The downloadable resume is a draft; contact currently points to GitHub.
- AWS resources have not been created and the site has not been deployed.

Review project details and replace the draft resume before a public launch. See
[INSTRUCTIONS.md](./INSTRUCTIONS.md) for the private S3 + CloudFront deployment
steps.

## Selected projects

### Name Color Generator

A C command-line tool that converts first, middle, and last names into RGB
values and a matching hexadecimal color.

[GitHub README](https://github.com/SolarianVulpine/nameToRGB/blob/main/README.md)

![Name Color Generator running in a terminal](src/assets/name2RGB.jpg)

### Name2RGB Web Launch

A React web app for generating a color from a name, with theme selection, a
live palette preview, and copyable color values.

[GitHub README](https://github.com/SolarianVulpine/Name2RGB_WebLaunch/blob/main/README.md)
· [Live demo](https://solarianvulpine.github.io/Name2RGB_WebLaunch/)

![Name2RGB Web Launch home screen and theme selection](src/assets/name2RGBWebLaunchA.jpg)

![Name2RGB Web Launch input panel and live color preview](src/assets/name2RGBWebLaunchB.jpg)

### The Workshop E-Commerce Project

An e-commerce frontend project centered on product discovery, cart management,
customer profiles, and order history.

[GitHub README](https://github.com/SolarianVulpine/TheWorkshopFinalProject/blob/main/README.md)

_Screenshot not available yet._

## Run locally

Requires Node.js (LTS recommended).

```powershell
npm install
npm run dev
```

Run the checks and production build with:

```powershell
npm run lint
npm run build
```

The static production site is written to `dist/`.
