# Configuration Guide

## Local Development

### Prerequisites Installation

**Node.js and npm**
```bash
# Download from https://nodejs.org/
# Verify installation
node --version
npm --version
```

**Python (Alternative)**
```bash
# Download from https://python.org/
python --version
```

### Development Setup

1. Clone/Download project
2. Navigate to directory:
   ```bash
   cd website
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

4. Start development server:
   ```bash
   npm start
   ```

5. Open browser to `http://localhost:8000`

## Environment Variables

Create `.env` file in root directory (for future backend integration):

```
SITE_NAME=Edomics Academy
API_URL=http://localhost:3000
ADMIN_EMAIL=admin@edomicsacademy.com
```

## Project Configuration

### Tailwind CSS
- **Location**: `tailwind.config.js`
- **CDN Version**: Used for development (https://cdn.tailwindcss.com)
- **Production**: Use npm build process

### Custom CSS
- **Location**: `css/styles.css`
- **Color Variables**: Defined in `:root`
- **Media Queries**: Mobile-first approach

### JavaScript
- **Location**: `js/script.js`
- **Entry Point**: DOMContentLoaded event
- **Features**: Mobile menu, smooth scroll, event handling

## Browser Configuration

### Cache Control
Add to `.htaccess` for Apache servers:
```apache
<IfModule mod_expires.c>
  ExpiresActive On
  ExpiresByType text/html "now"
  ExpiresByType text/css "max-age=31536000"
  ExpiresByType application/javascript "max-age=31536000"
</IfModule>
```

### Meta Tags
Located in `index.html` `<head>`:
- Charset: UTF-8
- Viewport: Responsive design
- Description: SEO
- Keywords: Search optimization

## Performance Optimization

### Current Setup
- CDN for Tailwind CSS
- CDN for Font Awesome
- Google Fonts via CDN
- Unsplash images via CDN

### Recommendations
1. Implement image lazy loading
2. Minimize CSS/JS files
3. Use service workers for caching
4. Implement compression
5. Add sitemap and robots.txt

## Deployment

### To GitHub Pages
```bash
# Initialize git
git init
git add .
git commit -m "Initial commit"

# Create GitHub repository
# Push to GitHub
git remote add origin https://github.com/username/edomics-academy.git
git branch -M main
git push -u origin main

# Enable GitHub Pages in repository settings
```

### To Netlify
```bash
# Install Netlify CLI
npm install -g netlify-cli

# Deploy
netlify deploy
```

### To Traditional Web Server
1. Upload files via FTP/SFTP
2. Ensure proper permissions (755 for folders, 644 for files)
3. Configure server for static file serving
4. Set up SSL certificate

### Environmental Differences

**Development**
- Source maps enabled
- Unminified files
- Console logging active
- Hot reload enabled (if configured)

**Production**
- Minified CSS/JS
- Optimized images
- Gzip compression
- Cache headers set
- Analytics enabled

## Server Configuration

### Apache (.htaccess)
```apache
# Enable mod_rewrite
<IfModule mod_rewrite.c>
  RewriteEngine On
  RewriteBase /
</IfModule>

# Compress files
<IfModule mod_deflate.c>
  AddOutputFilterByType DEFLATE text/html
  AddOutputFilterByType DEFLATE text/plain
  AddOutputFilterByType DEFLATE text/xml
  AddOutputFilterByType DEFLATE text/css
  AddOutputFilterByType DEFLATE text/javascript
</IfModule>
```

### Nginx Configuration
```nginx
server {
  listen 80;
  server_name edomicsacademy.com www.edomicsacademy.com;
  
  root /var/www/edomics-academy;
  index index.html;
  
  # Gzip compression
  gzip on;
  gzip_types text/plain text/css text/javascript;
  
  # Cache static files
  location ~ \.(jpg|jpeg|png|gif|ico|css|js)$ {
    expires 30d;
    add_header Cache-Control "public, immutable";
  }
}
```

## Security Configuration

### HTTPS/SSL
- Use Let's Encrypt (free SSL)
- Force HTTPS redirect
- Add HSTS header

### Content Security Policy
```html
<meta http-equiv="Content-Security-Policy" 
      content="default-src 'self'; 
               style-src 'self' 'unsafe-inline' https://cdn.tailwindcss.com; 
               script-src 'self' https://cdn.tailwindcss.com">
```

## Monitoring & Analytics

### Google Analytics
Add to `index.html`:
```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Sitemaps & Robots
- Create `robots.txt`
- Create `sitemap.xml`
- Submit to Google Search Console

## Troubleshooting

### Common Issues

**Port Already in Use**
```bash
# Windows
netstat -ano | findstr :8000
taskkill /PID <PID> /F

# Mac/Linux
lsof -i :8000
kill -9 <PID>
```

**CORS Errors**
Add headers to server configuration or use proxy

**Styling Not Loading**
- Clear browser cache (Ctrl+Shift+Delete)
- Verify CSS file path
- Check browser console for 404 errors

**JavaScript Not Working**
- Check console for errors
- Verify script.js path
- Ensure DOM is loaded before script execution

## Maintenance

### Regular Tasks
- Update dependencies: `npm update`
- Check for security vulnerabilities: `npm audit`
- Test on different browsers
- Monitor analytics
- Update content regularly
- Backup database (if applicable)

### Version Control
```bash
# Create feature branch
git checkout -b feature/name

# Commit changes
git add .
git commit -m "Descriptive message"

# Push and create PR
git push origin feature/name
```

---

**Last Updated**: February 22, 2026
