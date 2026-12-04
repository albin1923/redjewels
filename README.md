# Red Jewels Ventures

Website for Red Jewels Ventures Pvt. Ltd., including the football academy portals and construction projects.

## Development

```bash
npm install
cp .env.example .env.local
npm run dev
```

Set private values for `ADMIN_PIN` and `ADMIN_SESSION_SECRET` in `.env.local` before using the admin area. The PIN must be at least 8 characters, and the session secret must be at least 32 characters. Keep `.env.local` private and configure the same variables in the deployment environment.

The admin login returns a configuration error until both values are set. No default admin credentials or signing key are provided.

## Build

```bash
npm run build
npm start
```