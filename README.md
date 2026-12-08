# 🎬 Film Finder

Film Finder is a modern web application that lets you discover random movies by genre, view cast and release details, and interact with movies by liking or disliking them. The app features a persistent like/dislike system, a responsive design, and a dark/light mode toggle with animated icons.

## Features

- **Discover Movies:** Get a random movie from your selected genre using the TMDB API.
- **Movie Details:** View movie poster, title, overview, release date (formatted), and main cast.
- **Like/Dislike:** Like or dislike movies, with your choices and like counts saved in your browser.
- **Persistent Storage:** All likes, dislikes, and counts are stored in `localStorage` for a consistent experience.
- **Dark/Light Mode:** Toggle between dark and light themes with a stylish sun/moon icon button.
- **Responsive Design:** Works well on desktop and mobile devices.
- **Animated UI:** Movie posters animate on load and on hover for a modern feel.

## Setup

The browser never sees the TMDB API key. All TMDB requests go through the serverless function in `api/tmdb.js`, which adds the key from the `TMDB_API_KEY` environment variable.

1. Get a [TMDB API key](https://www.themoviedb.org/settings/api).
2. **Deploying on Vercel:** add `TMDB_API_KEY` under Project Settings > Environment Variables. `vercel.json` serves the repo root (where `index.html` lives) instead of Vercel's default `public` directory.
3. **Running locally:** copy `.env.example` to `.env`, set `TMDB_API_KEY`, and run `npx vercel dev`.

## Demo

**Desktop**
![Desktop Screenshot](</public/screenshots/127.0.0.1_8080_(Readme).png>)
![Desktop Screenshot](</public/screenshots/127.0.0.1_8080_(web showcase) (1).png>)

**IPad**
![Mobile Screenshot](</public/screenshots/127.0.0.1_8080_(iPad%20Air).png>)

**Mobile**
![Mobile Screenshot](</public/screenshots/127.0.0.1_8080_(iPhone%2012%20Pro)%20(1).png>)

## Getting Started

### Prerequisites

- Modern web browser (Chrome, Firefox, Edge, Safari)
- [TMDB API Key](https://www.themoviedb.org/documentation/api), set as the `TMDB_API_KEY` environment variable

### Installation

1. **Clone the repository:**

   ```bash
   git clone https://github.com/yourusername/film-finder.git
   cd film-finder
   ```

2. **Run the project:**
   - Set `TMDB_API_KEY` in `.env` (see Setup) and run `npx vercel dev`, then open the URL it prints.

### Usage

1. Select a genre from the dropdown.
2. Click **Let's Play!** to get a random movie.
3. View the movie details, cast, and release date.
4. Like or dislike the movie using the thumbs up/down buttons.
5. Toggle between dark and light mode using the sun/moon button at the top left.

### Customization

- **API Key:** Set your own key in the `TMDB_API_KEY` environment variable; never put it in client-side code.
- **Styling:** Edit `public/style.css` to further customize the look and feel.

## Technologies Used

- HTML5, CSS3 (with CSS variables and transitions)
- JavaScript (ES6+)
- [TMDB API](https://www.themoviedb.org/documentation/api)
- [Font Awesome](https://fontawesome.com/) for icons

## Folder Structure

```
/api
  ├── tmdb.js
/public
  ├── helpers.js
  ├── script.js
  ├── style.css
index.html
```

## Credits

- Movie data and images provided by [TMDB](https://www.themoviedb.org/).
- Icons by [Font Awesome](https://fontawesome.com/).

## License

This project is for educational purposes.  
Feel free to fork and modify!

## License

&copy; 2025 Oceaniccoder. All rights reserved.

This project is for personal and educational use.  
Feel free to fork and adapt with credit!

---

_Built with ❤️ by Illona Addae_
