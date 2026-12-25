# Putting the site on GoDaddy Node.js Hosting

Upload `lifestyle-group-godaddy.zip` as it is. Don't unzip it first.

1. In Node.js Hosting, choose **Upload ZIP** and pick the zip.
2. Add the settings below as secrets (environment variables). Add them before the first deploy, because the site address is used while the site is being built. Never put a filled-in `.env` file inside the zip.
3. Deploy, then open the preview link.
4. Send one test through the welcome form and one through the invitation form. Check that both appear in Supabase.
5. Publish when everything works, and connect your domain under Settings. Then change `NEXT_PUBLIC_SITE_URL` to your real address and deploy again.

Don't add a `NODE_ENV` setting. The site always builds and runs in production mode.

## Settings for the live site

    NEXT_PUBLIC_SITE_URL=https://www.your-domain.com
    SUPABASE_URL=
    SUPABASE_SECRET_KEY=
    RESEND_API_KEY=
    OTP_FROM_EMAIL=
    OTP_SECRET=            (a long random text, at least 32 characters)
    LEADS_EXPORT_TOKEN=    (another long random text)
    SITE_ENV=production

## To look at the preview before Resend is ready

Use only `OTP_SECRET` and `OTP_DEMO=1`. The welcome form then shows the code on the screen instead of emailing it.
Before you publish, remove `OTP_DEMO` and add `SITE_ENV=production`, which switches this off for good.

Without the two Supabase settings, leads are only kept in a file on the server and can be lost at the next deploy.
