# Newton Mwenda — Developer & Cybersecurity Portfolio

A responsive, single-page React portfolio built with Vite, JavaScript, Bootstrap 5, Bootstrap Icons, and custom CSS. Personal details and content are centralized in `src/data/portfolio.js`.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```sh
npm install
npm run dev
```

Create a production build with `npm run build`; preview it with `npm run preview`.

## Customize

1. Edit `src/data/portfolio.js` to update your biography, status, education, skills, project descriptions/status, cybersecurity focus, certification status, location, email, social links, and CV path. Project GitHub and demo links are intentionally blank until real URLs are available.
2. Add your CV PDF at `public/documents/Newton-Mwenda-CV.pdf`. The download buttons show a helpful fallback until the file exists. Update `cvPath` in the data file if you use a different filename.
3. Replace the optional profile placeholder in `src/sections/Hero.jsx` with your own image whenever you are ready. No photo is included.
4. Add lab entries to the `labs` array in `src/data/portfolio.js` and extend the journal section if desired. Do not publish credentials, private IP information, or sensitive target details.
5. Add real repository and live demo URLs to the relevant project objects when they exist.
6. The contact form validates its fields and opens the visitor’s email app using `mailto:`; it does not submit or store messages. Replace `your-email@example.com` with the address you want to publish. A backend or email service is needed for direct form delivery.

## Certificates and privacy

The certificate manager accepts PDF, PNG, JPG, and JPEG files up to 5 MB with a title, issuer, date, optional credential ID, and optional verification URL. It supports preview/open, edit, and remove. Files stay in this browser’s local storage and are not sent to a server or published to GitHub. They do not sync between browsers or devices; browser storage is limited and is not an archival backup. The Security+ card begins as **In Progress**. Change that setting in the data file only when appropriate; do not mark it **Earned** until you have passed and received the credential.

## Publish with GitHub Pages

The `.github/workflows/pages.yml` workflow builds the site and publishes the `dist` directory on every push to `master`. In the repository, open **Settings → Pages** and choose **GitHub Actions** as the source if it is not already selected. The repository project site will be served under `/portfolio/`. No backend or API keys are required.
