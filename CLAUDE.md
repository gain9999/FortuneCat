# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Development Commands

**Start Development Server:**
```bash
python3 -m http.server 8080
# or for production on port 80:
sudo python3 -m http.server 80
```

**Kill processes on port 80:**
```bash
sudo fuser -k 80/tcp
```

## Application Architecture

This is a client-side fortune teller web application that generates personalized predictions and allows users to save them as Instagram Story-ready images.

### Core Components

**HTML Structure (index.html):**
- Single-page application with two main views: questionnaire and result
- Uses form with 5 inputs: color, number (1-9), element, time, mood
- Includes html2canvas library for image generation

**Fortune Generation Algorithm (script.js):**
- `fortunes` object contains 101 unique messages across 6 categories: love (17), career (17), wealth (17), health (17), adventure (17), wisdom (16)
- `generateFortune()` uses weighted category selection based on user inputs:
  - Element choice maps to 3 categories via `fortuneElements`
  - Mood adds category preferences via `moodModifiers` 
  - Color provides energy-based boosts via `colorEnergy`
  - Lucky number selects specific fortune within chosen category
- Categories are weighted by frequency, most frequent category wins

**Image Export System:**
- `saveAsImage()` captures fortune result as Instagram Story format (414x736px, 9:16 aspect ratio)
- Uses `.capture-mode` CSS class to optimize styling for image capture
- Cross-platform: Web Share API on mobile, download fallback on desktop
- 3x scaling for high-resolution output

### Key Technical Details

**Fortune Selection Logic:**
1. Collect all category preferences from user inputs
2. Count frequency of each category across all inputs  
3. Select most frequent category (or 'love' as fallback)
4. Use lucky number modulo to pick specific fortune from category array

**Image Capture Flow:**
1. Add `.capture-mode` class to result card (hides buttons, optimizes layout)
2. Wait 100ms for style application
3. Capture with html2canvas at Instagram Story dimensions
4. Remove styling class
5. Convert to blob and trigger download/share

**Responsive Design:**
- Mobile-first approach with Instagram Story optimization
- Gradient backgrounds and animations for visual appeal
- Special capture mode with larger fonts and proper aspect ratio

## File Structure

- `index.html` - Single page application structure and questionnaire form
- `style.css` - Responsive styling with Instagram Story capture optimizations  
- `script.js` - Fortune generation logic, image capture, and UI interactions