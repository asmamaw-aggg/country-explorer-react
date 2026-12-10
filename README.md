# Country Explorer (React)

**Live demo:** https://country-explorer-react-alpha.vercel.app

A responsive React app for browsing countries. Search by name, filter by region, and save favorites that persist between visits.

![Country Explorer screenshot](screenshot.png)

## Features

- Browse about 250 countries in a responsive grid
- Search by name, filter by region, show favorites only
- Favorites saved in `localStorage`
- Loading, error, and empty states

## Built with

- React 19 and Vite
- Custom hooks (`useCountries`, `useFavorites`) to separate logic from UI
- CSS Grid and Flexbox

## Project structure

```
src/
  hooks/        data fetching and favorites logic
  components/   Controls, CountryList, CountryCard
  App.jsx       state and filtering
```

## Run locally

```bash
git clone https://github.com/asmamaw-aggg/country-explorer-react.git
cd country-explorer-react
npm install
npm run dev
```

## Data source

Country data comes from the open [mledoze/countries](https://github.com/mledoze/countries) dataset.

## Notes

This is a React rebuild of my [vanilla JavaScript version](https://github.com/asmamaw-aggg/country-explorer), made to compare manual DOM updates with React's state-driven rendering.