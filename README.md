# Torin Teale — Portfolio

An in-progress personal portfolio built with React, TypeScript, Vite, Tailwind
CSS, and shadcn/ui-style components.

## Status

- Personal introduction and portrait are in place.
- Three projects are listed with GitHub README links and available screenshots.
- Name2RGB Web Launch includes a live demo link.
- A draft resume PDF is available to download.
- The Workshop E-Commerce Project still needs a screenshot.
- Contact currently points to the GitHub profile; a public email can be added
  later.
- AWS hosting has not been configured or deployed.

This is an incomplete project and project content may need further review and
personalization before use as a final professional portfolio.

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

The static production site is written to `dist/`. See
[INSTRUCTIONS.md](./INSTRUCTIONS.md) for customization and the AWS S3 +
CloudFront deployment walkthrough.
