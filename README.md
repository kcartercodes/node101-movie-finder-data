# Movie Finder Data

A simple Express server that fetches movie data from the OMDb API and caches repeated requests in memory.

## Overview

This project is a backend API built with Node.js and Express. It allows users to search for movies by IMDb ID or title and returns movie data from the OMDb API.

The main focus of this project was to practice:

- Building an Express server
- Using middleware (morgan)
- Making API requests with axios
- Handling query parameters
- Implementing caching

## How It Works

When a request is made:

1. The server checks if the movie data is already in a local cache
2. If it is, it returns the cached data
3. If not, it makes a request to the OMDb API
4. The response is stored in cache
5. The data is returned to the user

## Endpoints

### Search by IMDb ID

GET /?i=tt3896198

### Search by Title

GET /?t=baby%20driver

## Technologies Used

- Node.js
- Express
- Morgan
- Axios
- Dotenv

## Installation

1. Clone the repository
   git clone https://github.com/your-username/node101-movie-finder-data.git

2. Install dependencies
   npm install

3. Create a `.env` file in the root directory
   OMDB_API_KEY=your_api_key_here
   PORT=3000

4. Run tests
   npm test

5. Start the server
   npm start

## Notes

- Movie data is cached in memory, so restarting the server will reset the cache
- The `.env` file is ignored and should not be pushed to GitHub

## What I Learned

This project helped me understand how Express servers work, how to handle requests and responses, and how to improve performance by caching API responses instead of making repeated external calls.
