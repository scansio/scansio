# Portfolio: setup and deployment

The portfolio is a static [Astro](https://astro.build) site. The build produces plain HTML, CSS and a few kilobytes of JavaScript in `dist/`, and the Docker image serves that folder with unprivileged nginx on port **8080**.

`README.md` in this repository is the GitHub profile page, so the site's documentation lives here instead.

## Local development

Requires Node.js 20 or newer.

```sh
npm install
npm run dev        # http://localhost:4321
npm run build      # writes dist/
npm run preview    # serves dist/ locally
npm run check      # type-checks .astro and .ts files
```

## Where things are

| Path | What |
|---|---|
| `src/data/site.ts` | **All content**: profile, projects, experience, open source, links. Edit here. |
| `src/pages/index.astro` | The page: section order, markup, and the small script (scroll reveal, nav highlight, live preview dialog). |
| `src/components/` | `ProjectCard`, `SectionHead`, `Icon`. |
| `src/styles/global.css` | Design tokens (colours, type, spacing) at the top, then one block per section. |
| `src/assets/projects/` | Screenshots of the live sites; resized and converted to WebP at build time. |
| `public/` | Favicon, social image (`og.png`), web manifest. |
| `deploy/nginx.conf` | Server config: caching, compression, security headers, `/healthz`. |

### Adding or changing a project

1. Add an entry to `projects` in `src/data/site.ts`. Only link URLs you have opened.
2. For a live site, add a 1440×900 screenshot to `src/assets/projects/` and import it at the top of the file.
3. Set `preview` only if the site can be framed (it sends no `X-Frame-Options` header and no `frame-ancestors` directive). Then add its origin to `frame-src` in `deploy/nginx.conf`, or the browser will block the frame in production.
4. With no public site, leave `image` out and give a `flow` instead; the card shows a pipeline diagram.

## Deploying to Dokploy

Menu names below are from memory of the Dokploy UI and may differ slightly between versions.

### 1. Create the application

1. In Dokploy, open a project and choose **Create Service → Application**.
2. **Provider**: GitHub, repository `scansio/scansio`, branch `main`.
3. **Build Type**: `Dockerfile`. Dockerfile path `Dockerfile`, context path `.`.
4. Under **Environment → Build Arguments**, set the public origin with no trailing slash:

   ```
   SITE_URL=https://emmanuel-paul-elom.fasthotspot.net
   ```

   It is read at build time and baked into the canonical URL, Open Graph tags, `robots.txt` and `sitemap.xml`. The Dockerfile already defaults to the value above, so this step only matters if the domain changes.

### 2. Add the domain

1. Create a DNS `A` record for `emmanuel-paul-elom.fasthotspot.net` pointing at the Dokploy server. If `*.fasthotspot.net` already points there for Fasthotspot's tenant subdomains, the name resolves already.
2. In the application's **Domains** tab add the host `emmanuel-paul-elom.fasthotspot.net`, container port **8080**, HTTPS on, certificate provider Let's Encrypt.

> This hostname sits under a domain that another application also serves subdomains from. Before going live, confirm that the other application has no router or wildcard rule that would also match `emmanuel-paul-elom`, and that the name cannot be claimed there. After deploying, load the URL and check that it is the portfolio that answers.

### 3. Deploy

Press **Deploy**. Turn on **Auto Deploy** to rebuild on every push to `main`.

The image has a health check on `/healthz`. For zero-downtime swaps, add the same check under **Advanced → Swarm Settings → Health Check**.

### Checking a deployment

```sh
curl -I https://emmanuel-paul-elom.fasthotspot.net/          # 200, with a Content-Security-Policy header
curl    https://emmanuel-paul-elom.fasthotspot.net/healthz   # ok
curl    https://emmanuel-paul-elom.fasthotspot.net/robots.txt
```

## Running the container locally

```sh
docker build -t scansio-portfolio .
docker run --rm -p 8080:8080 scansio-portfolio     # http://localhost:8080
```

or `docker compose up --build`. `docker-compose.yml` also works as a Dokploy **Compose** service, though the plain application above is simpler.
