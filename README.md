# LinkFlow Shortener Frontend

Modern SaaS frontend application for creating shortened URLs and handling redirect experiences.

Built using Angular, AWS S3, CloudFront and Terraform.

---

# Features

- URL shortening interface
- Copy-to-clipboard support
- Recent links history
- Redirect loading screen
- Friendly not-found experience
- Responsive SaaS UI
- CloudFront distribution
- S3 static hosting
- Terraform infrastructure provisioning
- GitHub Actions deployment pipeline

---

# Tech Stack

- Angular
- TypeScript
- SCSS
- Angular Router
- Angular HttpClient
- AWS S3
- AWS CloudFront
- Terraform
- GitHub Actions

---

# Project Structure

```bash
src/
  app/
    core/
    shared/
    pages/
    services/
    models/

terraform/
  providers.tf
  s3.tf
  cloudfront.tf
  variables.tf
  outputs.tf

.github/
  workflows/
    deploy.yml

scripts/
  deploy.sh
```

---

# Main Features

## URL Shortening

Users can:

- paste long URLs
- generate short links
- copy generated URLs instantly

---

## Redirect Experience

The application includes a redirect loading screen:

```text
/short/:code
```

Flow:

1. User enters redirect route
2. Frontend displays loading screen
3. Waits 5 seconds
4. Redirects to redirect-service
5. Redirect-service resolves final destination

---

## Invalid Link Handling

If the short code does not exist:

- redirect-service redirects to:
  
```text
/not-found
```

The frontend then displays a friendly error page.

---

## Recent Links

Generated links are stored locally using:

```text
localStorage
```

This allows users to access recently shortened URLs.

---

# Responsive Design

The application is fully responsive for:

- mobile
- tablet
- desktop

---

# API Integration

## Shortener Endpoint

```http
POST /shorten
```

---

## Request

```json
{
  "url": "https://google.com"
}
```

---

## Response

```json
{
  "shortUrl": "https://domain.com/aZ91xK",
  "code": "aZ91xK"
}
```

---

# Environment Configuration

## app.config.ts

```ts
export const APP_CONFIG = {
  SHORTENER_API_URL: '',
  REDIRECT_SERVICE_URL: ''
};
```

---

# Shared Architecture

The project uses:

- CoreModule
- SharedModule
- Lazy loaded pages
- Component-based architecture

---

# Styling System

Global styling is centralized in:

```bash
src/styles.scss
```

The application uses:

- CSS variables
- dark SaaS palette
- reusable UI styles

---

# Infrastructure

Terraform provisions:

- S3 bucket
- CloudFront distribution
- HTTPS delivery
- SPA routing configuration

---

# SPA Routing

CloudFront is configured to support Angular routes:

```text
403 → /index.html
404 → /index.html
```

---

# Local Development

## Install dependencies

```bash
npm install
```

---

## Run locally

```bash
ng serve
```

---

# Deployment

## Deploy using script

```bash
./scripts/deploy.sh
```

---

## Terraform Apply

```bash
terraform init
terraform apply
```

---

# GitHub Actions

Deployment pipeline includes:

- dependency installation
- Angular build
- Terraform apply
- S3 deployment
- CloudFront invalidation

---

# Future Improvements

- User authentication
- Custom aliases
- QR code generation
- Link expiration
- Team workspaces
- Real-time analytics integration

---

# License

MIT
