# DeepThought Frontend Assignment – Single Task View

## Overview
This project is a frontend implementation of a single DTthon task page.  
The application renders all assets of one task dynamically using data provided in JSON format.

The goal of this assignment is to demonstrate:
- Understanding of dynamic webpages
- Avoidance of hardcoded values
- Use of reusable components
- Rendering data-driven UI based on hierarchy (Task → Assets)

---

## Features
- Single Task page rendering
- Dynamic asset rendering using JSON data
- Reusable `AssetContainer` component
- Conditional rendering based on asset type
  - Video assets are rendered using an iframe
  - Article/Input assets are rendered as placeholders
- Clean and readable component structure

---

## Tech Stack
- React.js
- JavaScript (ES6)
- Tailwind CSS
- Local JSON for data source

---

## Project Structure
```
src/
├─ components/
│ └─ AssetContainer.jsx
├─ data/
│ └─ data.json
├─ App.jsx
└─ main.jsx
```
---

## How It Works
- The application reads task data from a local JSON file.
- Only one task is rendered as per assignment instructions.
- Assets inside the task are looped using `map()` and rendered using a reusable component.
- No values are hardcoded; all UI content comes from JSON.

---

## How to Run
1. Clone the repository
 ```
   https://github.com/bhavishy03/Deepthought-assisement
```
2. Install dependencies  
   ```bash
   npm install
   ```
3. Start the development server
```
   npm run dev
```
