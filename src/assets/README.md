# Assets Directory

## Profile Photo Placement

To display your personal photo in the portfolio:

1. Add your photo file named `my-photo.jpg` to this directory (`src/assets/`)
2. The photo should be:
   - High quality (at least 500x500 pixels)
   - Square aspect ratio for best results
   - Professional headshot or portrait style
   - File format: JPG, JPEG, or PNG

## Current Setup

The portfolio is currently using placeholder images from Pexels. Once you add your `my-photo.jpg` file, the components will automatically use your personal photo instead of the placeholder.

## File Structure
```
src/assets/
├── my-photo.jpg  (← Place your photo here)
└── README.md     (← This file)
```

## Note

The components are designed to gracefully fallback to placeholder images if your photo is not found, ensuring the site always displays properly during development.