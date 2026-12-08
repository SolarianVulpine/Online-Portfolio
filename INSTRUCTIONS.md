# Portfolio setup and AWS deployment

This React + TypeScript portfolio is a static site built with Vite. It needs no
application server or database. The production files are written to `dist/`.

## Run locally

Install Node.js (LTS recommended), then from this folder:

```powershell
npm install
npm run dev
```

Before publishing, run the checks and build:

```powershell
npm run lint
npm run build
npm run preview
```

## Review before publishing

- The Workshop project has no screenshot or live demo yet. Its card uses a
  clearly labeled placeholder.
- The resume PDF is a draft. Replace `public/resume.pdf` with the approved
  version before launch.
- Contact currently links to GitHub. Add a public email or another professional
  contact method if desired.
- The fonts are loaded from Google Fonts in `src/index.css`. Self-host them if
  the site needs to avoid third-party font requests.

## AWS assignment deployment: S3 + CloudFront

The class exercise first hosts the site publicly on S3, then adds CloudFront
with Origin Access Control (OAC), and finally blocks direct public S3 access.
Follow the class sequence and any school account policies. After the security
step, visitors should use the CloudFront URL, not the S3 website endpoint.

This is a React/Vite site, so publish the complete production build from
`dist/`—not the source files and not only `index.html` and a stylesheet. The
build contains the generated JavaScript/CSS bundles and required images, fonts,
resume, and other public files.

### Confirm the AWS CLI profile

Use AWS CLI v2. On Windows, if PowerShell selects v1 instead, put the v2
installation first in this PowerShell window:

```powershell
$env:Path = "C:\Program Files\Amazon\AWSCLIV2;$env:Path"
aws --version
```

For a personal account, authenticate through the Management Console if allowed
by the account policy. For an organization account, use its approved IAM
Identity Center profile. If the account is school-managed, follow the
administrator's approved method. Do not use root access keys or put credentials
in this repository.

```powershell
aws login --profile portfolio-deploy
aws sts get-caller-identity --profile portfolio-deploy
```

Check that the reported account/role is the intended one before continuing.

### Part 1: Public S3 website exercise

1. Use the bucket created for the assignment. Keep it dedicated to this site.
   The class setup allows public access for this initial exercise.
2. In the bucket's **Properties**, enable **Static website hosting** and set
   `index.html` as the index document.
3. Add this public-read bucket policy, replacing `your-unique-bucket-name`
   with the bucket name. This makes every object in the bucket publicly
   readable. Only upload files that are intended for public viewing; review the
   draft resume in `dist/resume.pdf` first.

   ```json
   {
     "Version": "2012-10-17",
     "Statement": [
       {
         "Sid": "PublicReadGetObject",
         "Effect": "Allow",
         "Principal": "*",
         "Action": "s3:GetObject",
         "Resource": "arn:aws:s3:::your-unique-bucket-name/*"
       }
     ]
   }
   ```
4. Build and sync the contents of `dist/` to the bucket:

   ```powershell
   npm run lint
   npm run build
   $env:AWS_PROFILE = "portfolio-deploy"
   $env:S3_BUCKET = "your-unique-bucket-name"
   aws s3 sync .\dist "s3://$env:S3_BUCKET/" --cache-control "public,max-age=300"
   ```

5. Test the bucket's **website endpoint** from the S3 Properties page. S3 website
   endpoints use HTTP; this is for the initial class exercise.

This sync leaves other bucket objects untouched, which is useful when the same
bucket is also used for the assignment's versioning and SDK exercises. Confirm
the bucket name before syncing. Old hashed build assets may remain after later
deployments; they are harmless unless linked from the current `index.html`.

### Part 2: Put CloudFront in front of S3

Create a CloudFront distribution using the regular S3 bucket origin—not the S3
website endpoint. Configure OAC and allow CloudFront to update the bucket
policy. Set the default root object to `index.html`, use the recommended cache
defaults, create the distribution, wait for it to deploy, and test its HTTPS
domain. A custom domain and ACM certificate are optional; CloudFront requires
the certificate in `us-east-1`.

### Part 3: Secure the bucket

After confirming the CloudFront URL works:

1. Remove the public-read statement from the bucket policy.
2. Turn on all four **Block public access** settings for the bucket.
3. Keep the CloudFront OAC bucket-policy statement in place.
4. Verify that CloudFront still serves the site and the S3 website endpoint no
   longer allows direct access.

The portfolio uses in-page anchors and does not need a routing fallback. If
client-side routes are added later, configure CloudFront's S3 `403` and `404`
responses to serve `/index.html` with a `200` response.

### Parts 4 and 5: Other class tasks

Follow the assignment for bucket versioning and lifecycle rules. Glacier
Flexible Retrieval has a 90-day minimum storage duration; transitioning
noncurrent versions after 30 days can incur charges.

The CLI sync above deploys the website; it does not replace the assignment's
JavaScript SDK upload/download/delete exercises. Use a separate test object for
those scripts and never test deletion against live website files. The provided
starter scripts are not part of this repository.
