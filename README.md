# iMedia Finder

A full-stack web application to search the iTunes Store and display results in an attractive, responsive interface.  
Users can search by media type (music, movies, podcasts, audiobooks, TV shows, software, ebooks, or all) and add items to a session-only favourites list.

---

## Features
- Search iTunes content by keyword and media type
- Display results in responsive cards with artwork, title, artist/author, and links
- Add/remove favourites (not saved after refresh)
- Backend Express server proxies iTunes Search API
- No database or login required

---

## Tech Stack
- **Frontend:** React (Vite) + Bootstrap
- **Backend:** Node.js + Express
- **API:** iTunes Search API (via server proxy)

---

## How to Run

### 1. Install dependencies
From the project root:

```bash
cd server
npm install

cd ../client
npm install

## Submission Notes

- No persistence: Favourites are kept only in session state and reset on refresh, matching the project requirements.  
- Security: The backend uses a simple JWT token system to secure the API route. No login or database is used.  
- UI inspiration: Styling takes inspiration from iTunes, Spotify, and SoundCloud, without copying them directly.  
- Testing: A small Jest + Supertest suite is included to verify the backend search endpoint.  