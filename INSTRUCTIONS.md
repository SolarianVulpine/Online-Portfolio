# Portfolio setup and deployment

This project is a React + TypeScript single-page portfolio built with Vite,
Tailwind CSS, and shadcn/ui-style components. The reusable Button component is
in `src/components/ui/button.tsx`.

## Run locally

Install Node.js (LTS recommended), then from this folder:

```powershell
npm install
npm run dev
```

Vite prints a local URL (usually `http://localhost:5173`). Before publishing,
run the production checks:

```powershell
npm run lint
npm run build
npm run preview
```

The optimized static site is written to `dist/`.

## Finish the portfolio assignment

The site now uses Torin Teale's name and the provided portrait at
`src/assets/personalPhoto.jpg`. The color palette is sunrise-inspired and the
main typeface is Atkinson Hyperlegible, selected for readability. The project
cards still contain the generated sample project content and decorative
artwork; replace these with real projects and screenshots before submission.

The draft resume PDF is served from `public/resume.pdf`. The portfolio now
features the three projects listed in `portfolioProjects/`, links to their
GitHub READMEs, and the live Name2RGB Web Launch demo. The GitHub profile is
used for contact. `The Workshop E-Commerce Project` still needs a real
screenshot before the assignment is ready to submit.

- Add the e-commerce screenshot to `src/assets/` and add it to the
  `screenshots` list for that project in `src/App.tsx`. Keep its alternative
  text descriptive.
- Add any additional deployed project URLs to the corresponding project
  records in `src/App.tsx`.
- If you want to share a public email or another professional profile, add it
  to the Contact section and footer in `src/App.tsx`.
- Replace `public/resume.pdf` with the latest draft when it is updated. The
  Resume section already provides a download link to this file.
- Update the display name and description in `index.html` if your preferred
  professional title changes.

The Google Fonts import in `src/index.css` loads Atkinson Hyperlegible and DM
Mono. If the site must work without third-party font requests, self-host the
font files and update the CSS import.

The UI uses the shadcn/ui convention of owning and styling components in the
project rather than relying on a hosted component runtime. Keep reusable
components under `src/components/ui/`.

## Deploy to AWS (S3 + CloudFront)

This is a static site: it needs no server or database. A private S3 bucket
behind CloudFront is a good production setup. It supports HTTPS, custom domains,
and edge caching without making the bucket public. No AWS resources are created
or deployed automatically by this repository.

### One-time AWS setup

1. Create an AWS account and configure the AWS CLI locally with an IAM identity
   limited to the required S3 bucket and CloudFront distribution. Do not put
   AWS keys in this repository or in client-side environment variables.
2. Create a uniquely named S3 bucket in your preferred region. Keep **Block all
   public access** enabled and do not enable public website hosting.
3. Request a public certificate for your domain in AWS Certificate Manager
   (**us-east-1**, required by CloudFront). Complete its DNS validation.
4. Create a CloudFront distribution with the S3 bucket as its origin. Use
   **Origin Access Control (OAC)** so only CloudFront can read the private
   bucket. Set the default root object to `index.html`, enable HTTPS, and attach
   the certificate and domain name if you have them.
5. If you later add client-side routes, configure CloudFront custom error
   responses for S3 `403` and `404` to return `/index.html` with response code
   `200`. The current one-page site does not require this routing fallback.
6. If using Route 53, add the CloudFront alias record for the domain and
   `www` hostname you configured. Otherwise, follow your DNS provider's
   instructions for CloudFront.

### Publish and update

Build locally and set the bucket name and distribution ID for the current
PowerShell session:

```powershell
npm run build
$env:S3_BUCKET = "your-unique-bucket-name"
$env:CLOUDFRONT_DISTRIBUTION_ID = "E1234567890ABC"
aws sts get-caller-identity
aws s3 sync .\dist "s3://$env:S3_BUCKET/" --delete --cache-control "public,max-age=300"
aws cloudfront create-invalidation --distribution-id $env:CLOUDFRONT_DISTRIBUTION_ID --paths "/*"
```

The identity check confirms which AWS account and role will receive the
deployment. `--delete` removes files from the bucket that are no longer in
`dist/`; verify the bucket variable before running it. CloudFront may take a few
minutes to finish an invalidation. Open the distribution domain or your custom
domain to verify the result.

### Optional next steps

- Add a GitHub Actions workflow to run lint/build on every pull request and
  publish on merges to your chosen deployment branch. Store AWS access using
  GitHub OIDC and an IAM role rather than long-lived access keys.
- Add a custom 404 page and structured social preview metadata once your domain
  and profile details are final.
- Consider AWS Amplify Hosting instead if you prefer a managed Git-connected
  build and deployment workflow over maintaining S3 and CloudFront separately.
