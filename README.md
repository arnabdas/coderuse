# My Static Blog

This is a statically generated blog built with [Astro](https://astro.build/), [React](https://reactjs.org/), [Ant Design](https://ant.design/), and [Keystatic](https://keystatic.com/) for content management.

## Tech Stack
- **Framework**: Astro (SSG)
- **UI Components**: React & Ant Design
- **Styling**: SCSS & Ant Design Theme
- **CMS**: Keystatic (Markdown/Markdoc + Frontmatter)
- **Deployment**: GitHub Actions -> Cloudflare Pages

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```
The site will be running at `http://localhost:4321`. This mode supports Hot Module Replacement (HMR), meaning any changes you make to the code or content will instantly reflect in the browser without needing to refresh.

### 3. Keystatic Admin UI
Navigate to `http://localhost:4321/keystatic` to access the Keystatic Admin UI.
In development mode, Keystatic stores your changes locally as markdown/markdoc files inside the `src/content/` directory.

### 4. Preview Production Build Locally
To ensure your blog looks and behaves exactly as it will on Cloudflare Pages, it's recommended to test the final built version locally:
```bash
# First, build the static site
npm run build

# Then, preview the built site
npm run preview
```
The preview server will typically run at `http://localhost:4321`. Note that the Keystatic Admin UI will not be functional in preview mode because it relies on the development server to save files locally.

## Configuration for Production

### Keystatic GitHub Storage
By default, Keystatic uses `local` storage which is meant for development. To use Keystatic in production (like on Cloudflare Pages), you need to change the storage mode to `github` so it can push commits directly to your repository.

Edit `keystatic.config.ts` and change the storage configuration:
```ts
storage: {
  kind: 'github',
  repo: 'your-github-username/your-repo-name'
}
```
*Note: If you want to keep `local` storage for development, consider using `import.meta.env.DEV` to conditionally switch between `local` and `github` storage modes.*

### Deployment to Cloudflare Pages
This repository includes a GitHub Action workflow (`.github/workflows/deploy.yml`) which automatically deploys to Cloudflare Pages when you push to the `main` branch.

**Setup Instructions:**
1. Go to your Cloudflare Dashboard and create a new **Pages** project using Direct Upload.
2. In your GitHub Repository Settings > Secrets and variables > Actions, add the following secrets:
   - `CLOUDFLARE_API_TOKEN`: Your Cloudflare API Token (with Pages write permissions).
   - `CLOUDFLARE_ACCOUNT_ID`: Your Cloudflare Account ID.
3. Update the `projectName` inside `.github/workflows/deploy.yml` with your Cloudflare Pages project name.

Once configured, any push to `main` (including content changes made via Keystatic) will trigger a new build and deploy to Cloudflare Pages automatically!

## SEO & Social Media Cards Configuration

This blog includes built-in SEO mapping and Open Graph (OG) / Twitter social media tags. 

### Global Configuration
You can customize the default fallback tags (like the site name, default description, default featured image, and URL) in `src/config/site.ts`. The default URL inside the configuration must match your actual production domain for the absolute URLs of social card images to load correctly.

### Post-Specific SEO
Inside the Keystatic Admin UI, each Post has optional `summary` and `featured image` fields. 
When creating a post:
- **Summary**: Will be used as the SEO meta description and social media card description for that specific post route.
- **Featured Image**: Will override the default site image and be presented when your post is shared on Facebook, WhatsApp, Instagram, or Twitter.

> **Image Size Requirements:**
> For optimal display across all social media platforms (Twitter large image summary, Facebook Open Graph, LinkedIn, WhatsApp, etc.), **all featured images should be exactly `1200 x 630` pixels**.
