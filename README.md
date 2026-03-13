# Photo Gallery Web App

This project is a React-based photo gallery built as part of the **Celebrare Frontend Internship Assignment**.

The application fetches images from a public API and displays them in a responsive gallery with search and favourite functionality.

## Features

* Fetch photos from the Picsum Photos API
* Display images in a responsive grid layout
* Search photos by author name
* Mark photos as favourites using a heart icon
* Persist favourite photos using localStorage
* Loading spinner while images are being fetched
* Error message if the API fails

## Technologies Used

* React
* Vite
* Tailwind CSS
* JavaScript (ES6+)

## React Concepts Used

* **Custom Hook** – `useFetchPhotos` for handling API calls
* **useReducer** – managing favourite photos
* **useMemo** – optimizing filtered photo list
* **useCallback** – memoizing search handler
* **localStorage** – storing favourites across refresh

## API Used

Picsum Photos API
https://picsum.photos/v2/list?limit=30

## Project Structure

```
src
 ├ components
 │   ├ Gallery.jsx
 │   ├ PhotoCard.jsx
 │   └ SearchBar.jsx
 │
 ├ hooks
 │   └ useFetchPhotos.js
 │
 ├ reducers
 │   └ favouritesReducer.js
 │
 ├ App.jsx
 └ main.jsx
```

## How to Run the Project

1. Clone the repository
2. Install dependencies

```
npm install
```

3. Start the development server

```
npm run dev
```

4. Open in browser

```
http://localhost:5173
```

## Author

Created by **Dheeksha Sokalla** as part of the Celebrare Internship assignment.
