# Edomics Academy Website

A modern, responsive website for Edomics Academy - Life Sciences Education Platform built with HTML, CSS, and JavaScript using Tailwind CSS for styling.

## 📋 Project Structure

```
edomics-academy/
├── index.html              # Main HTML file
├── css/
│   └── styles.css         # Custom CSS styles
├── js/
│   └── script.js          # JavaScript functionality
├── assets/                # Images and static files
├── package.json           # Project metadata and dependencies
├── README.md              # This file
└── .gitignore             # Git ignore rules
```

## 🚀 Quick Start

### Prerequisites
- Node.js (for running local server)
- Modern web browser
- Git (optional)

### Installation

1. Clone or download the repository:
```bash
git clone https://github.com/edomicsacademy/website.git
cd edomics-academy
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The website will open at `http://localhost:8000`

## 💻 Running the Server

### Using npm
```bash
npm start          # Start with auto-open
npm run dev        # Start without auto-open
```

### Using Python
```bash
python -m http.server 8000
```

### Using Node.js directly
```bash
npx http-server . -p 8000
```

## 📁 File Organization

### index.html
Main HTML file containing:
- Navigation bar with mobile menu
- Hero section
- Services section
- Technology section
- Contact section
- Footer

### css/styles.css
Custom styles including:
- Color variables
- Button styles
- Animations
- Responsive utilities
- Tailwind classes override

### js/script.js
JavaScript functions:
- Mobile menu functionality
- Smooth scrolling
- Event listeners
- Form handling utilities

## ✨ Features

- ✅ Fully responsive design (mobile, tablet, desktop)
- ✅ Mobile hamburger menu
- ✅ Smooth scroll navigation
- ✅ Tailwind CSS integration
- ✅ Font Awesome icons
- ✅ Clean, semantic HTML
- ✅ Organized project structure
- ✅ Cross-browser compatible

## 🎨 Customization

### Colors
Edit `css/styles.css` to modify color variables:
```css
:root {
    --primary-color: #2563eb;
    --primary-dark: #1d4ed8;
    /* ... other colors ... */
}
```

### Content
Edit `index.html` to update:
- Company information
- Service descriptions
- Contact details
- Social media links

### Styling
- Modify `css/styles.css` for custom styles
- Use Tailwind CSS classes in HTML
- Add animations and transitions

## 📱 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Development Tools

### Tailwind CSS
Already included via CDN. For production builds, consider installing:
```bash
npm install -D tailwindcss postcss autoprefixer
```

### Font Awesome
Icons library for UI elements - included via CDN

### Google Fonts
Inter font family - imported in CSS

## 📧 Contact Information

- **Admissions**: admissions@edomicsacademy.com
- **Corporate Training**: corporate@edomicsacademy.com
- **Technical Support**: support@edomicsacademy.com

## 📄 License

MIT License - feel free to use this project for personal or commercial purposes.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 🐛 Issues & Support

If you encounter any issues:
1. Check the browser console for errors
2. Ensure all files are in the correct directories
3. Verify that you're using a modern browser
4. Contact technical support

## 🔐 Security

- No sensitive data stored locally
- External CDNs used for libraries
- Input validation for forms
- Clean, maintainable code

## 📝 Changelog

### Version 1.0.0 (Initial Release)
- Created project structure
- Implemented responsive design
- Added mobile menu functionality
- Included external CSS and JS
- Created documentation

## 🚀 Future Enhancements

- [ ] Add backend API integration
- [ ] Implement enrollment form
- [ ] Add blog section
- [ ] Integrate payment gateway
- [ ] Add multi-language support
- [ ] Implement dark mode
- [ ] Add analytics tracking
- [ ] Create admin dashboard

---

**Last Updated**: February 22, 2026

For more information, visit [www.edomicsacademy.com](https://www.edomicsacademy.com)
