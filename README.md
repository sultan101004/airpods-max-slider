# AirPods Max Style Hero Slider

A modern, responsive product showcase slider inspired by Apple's AirPods Max design. Features smooth transitions, animated backgrounds, and a classic touch with elegant typography.

## Features

- **Responsive Design**: Works seamlessly across desktop, tablet, and mobile devices
- **Smooth Animations**: Crossfading backgrounds and subtle image transitions
- **Interactive Controls**: Navigation dots, previous/next buttons, and keyboard support
- **Auto-play**: Automatic slide progression with pause on interaction
- **Accessibility**: ARIA labels, keyboard navigation, and reduced motion support
- **Classic Typography**: Playfair Display for headings, Inter for body text

## Technologies Used

- HTML5
- CSS3 (Custom Properties, Grid, Flexbox)
- Vanilla JavaScript
- Google Fonts (Inter, Playfair Display)

## Setup

1. Clone the repository:
   ```bash
   git clone <your-repo-url>
   cd Project1
   ```

2. Open `index.html` in your browser or serve with a local server:
   ```bash
   # Using Python
   python -m http.server 8000
   
   # Using Node.js
   npx serve .
   ```

## Customization

### Adding New Slides

Edit `main.js` and update the `productSlides` array:

```javascript
const productSlides = [
    { 
        key: 'your-slide', 
        bg1: '#your-color-1', 
        bg2: '#your-color-2', 
        img: 'assets/images/your-image.png', 
        alt: 'Your image description', 
        focal: { x: 50, y: 50 }, 
        scale: 0.9 
    }
];
```

### Styling

- Colors: Update CSS custom properties in `:root`
- Typography: Modify font imports in `index.html`
- Animations: Adjust transition durations in `style.css`

## Browser Support

- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

## License

MIT License - feel free to use this project for personal or commercial purposes.
