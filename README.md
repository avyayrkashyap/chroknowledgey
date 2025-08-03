# Chronologame - Historical Events Website

A beautiful, interactive website that loads historical events on button click using the Historical Events API. Built with Vue.js for draggable cards and modern CSS for a stunning user experience.

## Features

- **Load Historical Events**: Click the button to fetch real historical events from the Historical Events API
- **Draggable Cards**: Drag and drop event cards to reorder them
- **Filtering**: Filter events by year and month
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **Modern UI**: Beautiful gradient backgrounds, glassmorphism effects, and smooth animations
- **Fallback Data**: Includes sample historical events if the API is unavailable

## Files Structure

```
Chronologame/
├── index.html      # Main HTML file
├── styles.css      # CSS styling
├── script.js       # Vue.js application logic
└── README.md       # This file
```

## How to Use

1. **Open the Website**: Simply open `index.html` in your web browser
2. **Load Events**: Click the "Load Historical Events" button to fetch events from the API
3. **Filter Events**: Use the year and month dropdowns to filter events
4. **Drag and Drop**: Click and drag event cards to reorder them
5. **Responsive**: The website adapts to different screen sizes automatically

## API Integration

The website uses the [Historical Events API](https://history.muffinlabs.com/) to fetch real historical events. The API provides events that occurred on specific dates throughout history.

### API Endpoint
- **URL**: `https://history.muffinlabs.com/date`
- **Method**: GET
- **Response**: JSON with historical events for the current date

### Fallback Data
If the API is unavailable or returns no data, the website will display sample historical events including:
- Declaration of Independence (1776)
- First Moon Landing (1969)
- Fall of the Berlin Wall (1989)
- World Wide Web Invention (1989)
- Women's Suffrage in the US (1920)
- First Transatlantic Flight (1927)

## Technologies Used

- **Vue.js 3**: For reactive data binding and component management
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients, animations, and responsive design
- **JavaScript ES6+**: Modern JavaScript features
- **Historical Events API**: For real historical data

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Features in Detail

### Drag and Drop
- Cards can be dragged and dropped to reorder
- Visual feedback during dragging
- Smooth animations

### Filtering
- Filter by specific years
- Filter by specific months
- Combined filtering (year + month)
- Dynamic filter options based on loaded events

### Responsive Design
- Mobile-first approach
- Flexible grid layout
- Optimized for all screen sizes
- Touch-friendly interactions

### Visual Design
- Gradient backgrounds
- Glassmorphism effects
- Smooth transitions
- Modern typography
- Beautiful color scheme

## Customization

You can easily customize the website by:

1. **Changing Colors**: Modify the CSS variables in `styles.css`
2. **Adding More Events**: Edit the `getSampleHistoricalEvents()` function in `script.js`
3. **Modifying Layout**: Adjust the grid layout in `styles.css`
4. **Adding Features**: Extend the Vue.js application in `script.js`

## Troubleshooting

### API Issues
If you encounter API-related errors:
- The website will automatically fall back to sample data
- Check your internet connection
- The API might be temporarily unavailable

### Browser Issues
- Ensure JavaScript is enabled
- Use a modern browser for best experience
- Clear browser cache if needed

## License

This project is open source and available under the MIT License.

## Contributing

Feel free to contribute to this project by:
- Reporting bugs
- Suggesting new features
- Submitting pull requests
- Improving documentation

---

Enjoy exploring historical events with Chronologame! 🕰️ 