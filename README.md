# YouShop Co-Pilot Creator & Compliance AI

A small, static prototype for demonstrating creator script generation and
heuristic content checks. It runs in the browser without a server or external
services.

## Run locally

Open `index.html` in a browser. Choose a sample product and audience, then
select **Gerar scripts**. Edit the sample copy and select **Auditar texto** to
see heuristic findings and suggested wording.

Run the local logic tests with Node.js:

```sh
node --test compliance.test.js
```

## Publish as a GitHub Pages site

After uploading these files to the repository's root:

1. Open the repository's **Settings → Pages**.
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select branch `main` and folder `/ (root)`, then save.
4. Wait for the Pages deployment to finish. GitHub will show the public site URL
   in the Pages settings.

## Important

This is an educational demo. Generated scripts and compliance findings are
deterministic examples and simple heuristics, not legal advice, regulatory
verification, compliance certification, or authorization to publish. Human
review is required. Do not use real personal or sensitive data.
