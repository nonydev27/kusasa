# Deployment

Kusasa needs a **long-running Node server with a persistent disk**, because it stores `db.json` and uploads on the filesystem.

| Host | Works? | Notes |
|---|---|---|
| VPS (DigitalOcean, Hetzner, Contabo, a campus server…) | Yes, recommended | Cheapest and simplest. Guide below. |
| Railway | Yes | Attach a volume and set `KUSASA_DATA_DIR` to its mount path. |
| Render | Yes | Paid plan with a persistent disk; set `KUSASA_DATA_DIR` to the disk's mount path. |
| Fly.io | Yes | Use a volume; run one machine only. |
| Vercel / Netlify | **No, not as-is** | No persistent disk: uploads vanish and `db.json` can't be written. Moving storage to Supabase or S3 first is required. See [Data and storage](data-and-storage.md#moving-to-a-hosted-database-later). |

**Always run exactly one instance.** The write queue that protects `db.json` only works within one process.

## Environment variables in production

```bash
ADMIN_PASSWORD=<strong password>
ADMIN_SECRET=<openssl rand -base64 32>
KUSASA_DATA_DIR=/var/lib/kusasa        # a folder that survives redeploys
NODE_ENV=production
```

Set `KUSASA_DATA_DIR` for **both** `npm run build` and `npm start`. The build prerenders pages from the data, so it must read the real data folder.

## VPS guide (Ubuntu)

### 1. Install Node and get the code

```bash
curl -fsSL https://deb.nodesource.com/setup_22.x | sudo -E bash -
sudo apt install -y nodejs nginx git
sudo mkdir -p /var/lib/kusasa && sudo chown $USER /var/lib/kusasa

git clone https://github.com/nonydev27/kusasa.git ~/kusasa
cd ~/kusasa
npm ci
```

### 2. Configure and build

Create `~/kusasa/.env.local` with the variables above, then build:

```bash
npm run build
```

### 3. Keep it running with pm2

```bash
sudo npm i -g pm2
pm2 start npm --name kusasa -- start -- -p 3000
pm2 save
pm2 startup        # follow the printed command so it restarts on reboot
```

### 4. Put nginx in front

`/etc/nginx/sites-available/kusasa`:

```nginx
server {
    server_name your-domain.com;

    # admins upload files up to 50 MB; the app accepts request bodies up to 60 MB
    client_max_body_size 60m;

    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_set_header Host $host;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header X-Forwarded-Host $host;
    }
}
```

```bash
sudo ln -s /etc/nginx/sites-available/kusasa /etc/nginx/sites-enabled/
sudo nginx -t && sudo systemctl reload nginx
sudo apt install -y certbot python3-certbot-nginx
sudo certbot --nginx -d your-domain.com     # HTTPS, required for the secure admin cookie
```

Without `client_max_body_size`, nginx rejects anything over 1 MB with *413 Request Entity Too Large*.

### 5. Updating the site

```bash
cd ~/kusasa
git pull
npm ci
npm run build
pm2 restart kusasa
```

Your data in `/var/lib/kusasa` isn't touched by updates.

### 6. Backups

Add a nightly backup with `crontab -e`:

```cron
0 2 * * * tar czf /home/$USER/backups/kusasa-$(date +\%F).tar.gz -C /var/lib kusasa
```

Copy backups off the server regularly. See [Data and storage](data-and-storage.md#backups).

## Upload size limits

| Layer | Limit | Where it's set |
|---|---|---|
| Per file | 50 MB | `MAX_FILE` in `src/app/admin/actions.ts` |
| Whole upload request | 60 MB | `experimental.serverActions.bodySizeLimit` in `next.config.ts` |
| nginx | must be ≥ 60 MB | `client_max_body_size` |

Several large files in one upload can go over 60 MB in total. Admins should upload big scans in smaller batches, or you can raise the last two limits together.

## HTTPS and the admin cookie

In production the admin cookie is `Secure`, so it is only sent over HTTPS. If sign-in seems to work but you land back on the login page, the site is probably being served over plain HTTP.
