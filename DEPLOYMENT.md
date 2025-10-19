# Deployment Guide

## Prerequisites

- Node.js 18+ installed
- Docker and Docker Compose (for containerized deployment)
- Backend API running and accessible

## Local Development

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment:**
   ```bash
   cp .env.example .env
   # Edit .env with your settings
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Run tests:**
   ```bash
   npm test
   ```

## Production Build

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Preview the build:**
   ```bash
   npm run preview
   ```

## Docker Deployment

### Option 1: Docker only

1. **Build the image:**
   ```bash
   docker build -t blog-frontend:latest .
   ```

2. **Run the container:**
   ```bash
   docker run -d \
     -p 3000:80 \
     -e VITE_API_BASE_URL=http://your-api-url:8000/api \
     -e VITE_APP_NAME="Blog Platform" \
     --name blog-frontend \
     blog-frontend:latest
   ```

### Option 2: Docker Compose

1. **Update docker-compose.yml** with your backend configuration

2. **Start services:**
   ```bash
   docker-compose up -d
   ```

3. **View logs:**
   ```bash
   docker-compose logs -f frontend
   ```

4. **Stop services:**
   ```bash
   docker-compose down
   ```

## Environment Variables

Create a `.env` file with the following variables:

```env
# API Configuration
VITE_API_BASE_URL=http://localhost:8000/api

# Application Configuration
VITE_APP_NAME=Blog Platform
```

### Production Environment Variables

For production, update these to your production API URL:

```env
VITE_API_BASE_URL=https://api.yourdomain.com/api
VITE_APP_NAME=Your Blog Name
```

## Deployment Platforms

### Vercel

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Deploy:**
   ```bash
   vercel
   ```

3. **Set environment variables** in Vercel dashboard

### Netlify

1. **Install Netlify CLI:**
   ```bash
   npm i -g netlify-cli
   ```

2. **Deploy:**
   ```bash
   netlify deploy --prod
   ```

3. **Configure build settings:**
   - Build command: `npm run build`
   - Publish directory: `dist`

### AWS S3 + CloudFront

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Upload to S3:**
   ```bash
   aws s3 sync dist/ s3://your-bucket-name --delete
   ```

3. **Invalidate CloudFront:**
   ```bash
   aws cloudfront create-invalidation --distribution-id YOUR_DIST_ID --paths "/*"
   ```

### Nginx (Manual)

1. **Build the application:**
   ```bash
   npm run build
   ```

2. **Copy files to web server:**
   ```bash
   scp -r dist/* user@server:/var/www/blog
   ```

3. **Configure Nginx:**
   ```nginx
   server {
       listen 80;
       server_name yourdomain.com;
       root /var/www/blog;
       index index.html;

       location / {
           try_files $uri $uri/ /index.html;
       }

       # Enable gzip
       gzip on;
       gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript;
   }
   ```

4. **Reload Nginx:**
   ```bash
   sudo nginx -t
   sudo systemctl reload nginx
   ```

## Health Checks

Add a health check endpoint by creating `public/health.json`:
```json
{
  "status": "ok",
  "timestamp": "2024-01-01T00:00:00Z"
}
```

## Monitoring

### Performance Monitoring

Consider integrating:
- Google Analytics
- Sentry for error tracking
- Web Vitals monitoring

### Example Sentry Integration:

```typescript
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
  integrations: [new Sentry.BrowserTracing()],
  tracesSampleRate: 1.0,
});
```

## Troubleshooting

### Build fails

1. Clear cache and reinstall:
   ```bash
   rm -rf node_modules package-lock.json
   npm install
   ```

2. Check Node version:
   ```bash
   node --version  # Should be 18+
   ```

### API connection issues

1. Verify CORS settings on backend
2. Check API URL in `.env`
3. Verify network connectivity

### Docker issues

1. Clear Docker cache:
   ```bash
   docker system prune -a
   ```

2. Rebuild without cache:
   ```bash
   docker build --no-cache -t blog-frontend .
   ```

## Security Best Practices

1. **Environment Variables**: Never commit `.env` files
2. **API Keys**: Store sensitive data in environment variables
3. **HTTPS**: Always use HTTPS in production
4. **Headers**: Security headers are configured in nginx.conf
5. **Dependencies**: Regularly update dependencies
   ```bash
   npm audit
   npm audit fix
   ```

## Performance Optimization

1. **Code Splitting**: Already implemented via React.lazy
2. **Image Optimization**: Use appropriate image formats
3. **CDN**: Serve static assets via CDN
4. **Caching**: Configure browser caching
5. **Minification**: Handled by Vite build

## Continuous Deployment

### GitHub Actions Example

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - uses: actions/setup-node@v2
        with:
          node-version: '18'
      - run: npm ci
      - run: npm run build
      - run: npm test
      # Add deployment steps here
```

## Support

For issues and questions:
- Check the main README.md
- Review error logs
- Check backend API status
- Open an issue on GitHub
