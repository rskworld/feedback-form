# RSK World Feedback Form

A modern, responsive feedback collection system that allows users to submit ratings and comments, with features for viewing, searching, and managing feedback.

![RSK World Feedback Form](screenshot.png)

## Features

- ★ 5-star rating system
- Comment submission
- Local storage for persistent feedback
- Search and filter functionality
- Responsive design for all devices
- Edit and delete feedback entries
- Contact information modal

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- Local Storage API
- Font Awesome Icons

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Safari, Edge)
- (Optional) Local web server (for development)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/rskworld/feedback-form.git
   ```

2. Navigate to the project directory:
   ```bash
   cd feedback-form
   ```

3. Open `index.html` in your web browser.

## Usage

1. **Submit Feedback**
   - Select a star rating (1-5)
   - Enter your comments
   - Click "Submit Feedback"

2. **View Feedback**
   - All submitted feedback appears below the form
   - Use the search box to find specific comments
   - Filter feedback by rating using the dropdown

3. **Manage Feedback**
   - Click ✎ to edit an entry
   - Click 🗑 to delete an entry

## File Structure

```
feedback-form/
├── index.html          # Main HTML file
├── style.css           # Stylesheet
├── script.js           # JavaScript functionality
├── logo.svg            # RSK World logo
└── README.md           # This file
```

## Customization

### Changing Colors

Edit the color variables in `style.css` to match your brand colors:

```css
:root {
  --primary-color: #4CAF50;
  --hover-color: #45a049;
  --text-color: #333;
  --background-color: #f5f5f5;
}
```

### Updating Contact Information

Edit the contact information in `index.html`:

```html
<div class="modal-content">
    <h2>Support & Contact</h2>
    <p>Email: help@rskworld.in</p>
    <p>Phone: +91 9330539277</p>
    <p>Website: <a href="https://rskworld.in">RSKWORLD.in</a></p>
</div>
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS, Android)

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Contact

For support or questions, please contact:
- Email: help@rskworld.in
- Website: [RSKWORLD.in](https://rskworld.in)
- Phone: +91 9330539277

---

<div align="center">
  Made with ❤️ by RSK World
</div>
