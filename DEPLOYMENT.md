# Deployment Instructions

## Power BI Assessment Presentation Website

### Quick Deployment to Netlify

#### Option 1: Drag & Drop (Fastest)

1. **Prepare the files**:
   - Ensure all files are in the `presentation-website/` directory
   - Verify `netlify.toml` is present in the root

2. **Deploy to Netlify**:
   - Visit [netlify.com](https://netlify.com)
   - Sign in or create account
   - Drag the entire `presentation-website` folder to the deployment area
   - Netlify will automatically deploy with the configuration from `netlify.toml`

3. **Configure custom domain** (optional):
   - In Netlify dashboard → Site settings → Domain management
   - Add custom domain like `abc-powerbi-assessment.netlify.app`

#### Option 2: Git Integration (Recommended for updates)

1. **Create Git repository**:
   ```bash
   cd presentation-website
   git init
   git add .
   git commit -m "Initial Power BI assessment presentation"
   ```

2. **Push to GitHub/GitLab**:
   ```bash
   # Create repository on GitHub first, then:
   git remote add origin https://github.com/your-org/abc-powerbi-assessment.git
   git push -u origin main
   ```

3. **Connect to Netlify**:
   - In Netlify dashboard → New site from Git
   - Select your repository
   - Build settings are automatically configured via `netlify.toml`

### Local Development & Testing

#### Prerequisites
- Python 3.x (built-in on macOS/Linux)
- Modern web browser

#### Running Locally
```bash
cd presentation-website
python3 -m http.server 8080
```

Visit `http://localhost:8080` to preview the site.

#### File Structure Validation
```
presentation-website/
├── index.html ✓
├── working-session.html ✓
├── quick-wins.html ✓
├── netlify.toml ✓
├── README.md ✓
└── assets/
    ├── css/
    │   ├── styles.css ✓
    │   └── pages.css ✓
    └── js/
        └── main.js ✓
```

### Production Configuration

#### Security Headers (Configured in netlify.toml)
- ✅ XSS Protection
- ✅ Content Security Policy  
- ✅ Frame Options (Deny)
- ✅ HTTPS Enforcement

#### Performance Optimizations
- ✅ Static asset caching (1 year)
- ✅ HTML caching (1 day)
- ✅ Gzip compression (automatic)
- ✅ CDN distribution (automatic)

#### Clean URLs (Optional)
The following URLs will work without `.html` extension:
- `/working-session` → `/working-session.html`
- `/quick-wins` → `/quick-wins.html`
- `/semantic-model` → `/semantic-model.html` (when created)
- `/dax-optimization` → `/dax-optimization.html` (when created)
- `/ui-ux` → `/ui-ux.html` (when created)
- `/roadmap` → `/roadmap.html` (when created)

### Post-Deployment Checklist

#### Functionality Tests
- [ ] Main navigation works on all pages
- [ ] Code copy buttons function correctly
- [ ] Responsive design works on mobile/tablet
- [ ] All internal links resolve correctly
- [ ] External CDN resources load (Prism.js)

#### Content Verification
- [ ] Assessment overview displays correctly
- [ ] Working session issues are clearly presented
- [ ] Quick wins code samples are formatted properly
- [ ] All statistics and metrics are accurate
- [ ] Contact information is correct

#### Performance Tests
- [ ] Page load time < 3 seconds
- [ ] Interactive elements respond < 200ms
- [ ] Images and assets load properly
- [ ] No JavaScript errors in console

#### Accessibility Tests
- [ ] Keyboard navigation works
- [ ] Screen reader compatibility
- [ ] Color contrast meets WCAG 2.1 AA
- [ ] Skip navigation link functions
- [ ] Focus indicators are visible

### Analytics Integration (Optional)

Add Google Analytics 4 to track engagement:

```html
<!-- Add to <head> section of each HTML file -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_MEASUREMENT_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_MEASUREMENT_ID');
</script>
```

### Maintenance & Updates

#### Content Updates
1. Edit HTML files locally
2. Test with local server
3. Commit changes to Git (if using Git integration)
4. Push to repository (auto-deploys to Netlify)
5. Or drag updated folder to Netlify dashboard

#### Adding New Pages
1. Create new HTML file following existing pattern
2. Add navigation links in `index.html`
3. Add redirect rule in `netlify.toml` (optional)
4. Update README.md and DEPLOYMENT.md

#### Performance Monitoring
- Use Netlify Analytics for basic metrics
- Monitor Core Web Vitals in browser dev tools
- Check for broken links quarterly

### Troubleshooting

#### Common Issues
1. **404 errors**: Check file paths are correct and case-sensitive
2. **CSS not loading**: Verify `assets/css/` directory structure
3. **Code highlighting broken**: Check Prism.js CDN availability
4. **Mobile display issues**: Test responsive design in dev tools

#### Support Resources
- [Netlify Documentation](https://docs.netlify.com/)
- [Web Performance Testing](https://pagespeed.web.dev/)
- [Accessibility Testing](https://webaim.org/resources/contrastchecker/)

---

## Quick Deploy Commands

```bash
# Clone or navigate to website directory
cd presentation-website

# Test locally
python3 -m http.server 8080

# Deploy via Netlify CLI (if installed)
netlify deploy --prod --dir .

# Or create zip for manual upload
zip -r abc-powerbi-assessment.zip . -x "*.DS_Store" "*.git*"
```

---

**Status**: Ready for immediate deployment  
**Testing**: Local server validation completed  
**Security**: Production headers configured  
**Performance**: Optimized for business presentation use  

**🚀 The website is deployment-ready and can be shared with ABC Healthcare stakeholders immediately after deployment.**