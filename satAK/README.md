# Satori Akademie Website

## Overview
Modern, responsive website for Satori Akademie featuring carousel-based navigation, interactive quiz system, and comprehensive educational content about resilience training and holistic wellness.

## Architecture
- **Landing Page**: Main website with 5 Säulen carousel, Satori Protokoll carousels, and Journey navigation
- **Resilienz Check**: Standalone assessment page with target selection and interactive quizzes
- **Journey Section**: Self-contained webpage for language travel programs
- **Responsive Design**: Mobile-first approach with touch-friendly interactions
- **Green Theme**: Nature-inspired color scheme with dark/light green gradients

## Key Features
- ✅ **Carousel Systems**: Enhanced carousel navigation for 5 Säulen and 4 Protokoll sections
- ✅ **Interactive Quizzes**: Comprehensive assessment system for 5 target groups
- ✅ **Responsive Navigation**: Hamburger menu with smooth scrolling and Journey integration
- ✅ **Educational Content**: Detailed information about resilience training methods
- ✅ **Journey Section**: Self-contained language travel program webpage
- ✅ **Contact Integration**: Secure form handling with FormSubmit
- ✅ **Performance Optimized**: Minified CSS and efficient JavaScript

## Quick Start
```bash
npm install
npm start
```
Open http://localhost:3000

## Alternative Start Methods
- **Windows**: Double-click `start-server.bat`
- **Live Server**: Right-click `index.html` → "Open with Live Server"

## File Structure
```
├── index.html              # Main landing page
├── resilienz-check.html     # Assessment page
├── css/
│   ├── styles.css          # Bootstrap base styles
│   ├── custom.min.css      # Minified custom styles
│   ├── additional.css      # Carousel and component styles
│   └── resilienz-check.css # Quiz-specific styles
├── js/
│   ├── scripts.js          # Bootstrap JavaScript
│   ├── app.js              # Main site functionality
│   └── resilienz-check.js  # Quiz system logic
├── assets/img/             # Optimized images
├── server.js               # Node.js development server
└── package.json            # Dependencies
```

## Content Sections

### Landing Page (index.html)
1. **Hero Section**: Core philosophy and call-to-action
2. **5 Säulen Carousel**: Interactive navigation through 5 pillars
3. **Satori Protokoll**: 4 separate carousels for protocol categories
4. **Contact Form**: Integrated contact system
5. **Journey Navigation**: Link to language travel programs

### Resilienz Check (resilienz-check.html)
1. **Target Selection**: Carousel for 5 user groups
2. **Interactive Quizzes**: Customized assessments per target group
3. **Results System**: Dynamic evaluation and recommendations

## Carousel Systems

### 5 Säulen Carousel
- **Atmung** (Breathing): Stress regulation techniques
- **Schlaf** (Sleep): Circadian rhythm optimization
- **Ernährung** (Nutrition): Soil-to-table approach
- **Bewegung** (Movement): Physical wellness benefits
- **Geist** (Mind): Mental strength development

### Protokoll Carousels (4 separate systems)
1. **Das Fundament**: 5 foundational elements
2. **Das Betriebssystem**: 5 mental principles
3. **Der Weg der Kultivierung**: 10 development steps
4. **Die Schmiedefeuer**: 4 practice fields

## Target Groups
- **1zu1**: Individual resilience coaching
- **Eltern**: Parent and child programs
- **Schulen**: Educational institution solutions
- **Unternehmen**: Corporate resilience training
- **Blaulicht**: Emergency services support

## Responsive Design
- **Desktop**: >768px - Full navigation and carousel controls
- **Tablet**: ≤768px - Hamburger menu, touch-friendly carousels
- **Mobile**: ≤480px - Optimized for small screens

## Technologies
- **Frontend**: HTML5, CSS3, Vanilla JavaScript
- **Styling**: Custom CSS with green gradient theme
- **Icons**: Font Awesome 6.4.0
- **Development**: Node.js/Express server
- **Forms**: FormSubmit integration

## Performance Features
- Minified CSS files
- Optimized image loading
- Efficient carousel animations
- Clean, semantic HTML structure
- Mobile-first responsive design

## Browser Support
Modern browsers (Chrome, Firefox, Safari, Edge)

## Development Notes
- All carousels use consistent navigation patterns
- Green color scheme: `#2d5a27` (dark) to `#4a7c59` (light)
- Touch-friendly interactions for mobile devices
- Smooth animations with CSS transitions
- Accessible navigation with keyboard support