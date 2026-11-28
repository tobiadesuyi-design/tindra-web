# Accounts and set-up

Three free accounts, made once by Tobi or the owners, all in TINDRA's name using hello@tindrahealth.co.uk. About 20 minutes, easiest on a laptop.

| # | Account | What to do | Why |
|---|---|---|---|
| 1 | GitHub (free) | Sign up. Create a private repository called `tindra-web`, empty. Then ask Claude to add it to the chat. | Where the website's code lives. Claude builds here. |
| 2 | Cloudflare (free) | Sign up. Workers and Pages, then Create, then Pages, then Connect to Git. Choose `tindra-web`. Build command `npm run build`, output folder `dist`. | Hosts the site for free. Every change Claude makes goes live on its own. |
| 3 | Cloudflare Pages Functions (free) | Sign up. New project called `tindra`, region London. Later, paste the Semble API key under Edge Functions, then Secrets. Never into the chat. | Runs the two small server pieces: next available times and the contact form. |
| 4 | Domain | Once the site is ready, add tindrahealth.co.uk in Cloudflare Pages under Custom domains, and follow its steps at the domain registrar. | Puts the site on TINDRA's own address. |

Monthly cost: £0 for hosting and server functions. The domain costs whatever the registrar charges, usually around £10 a year.

What Claude can't do: create the accounts, enter passwords, or see secrets. Everything else, including the build, the Cloudflare settings and the Cloudflare Pages Functions, Claude does in the repo.
