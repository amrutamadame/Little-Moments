# Little-Moments
Classic Memory Game, where a player needs to flip all the cards in a grid until they find all the matching pairs.

## Run it locally

You need [Node.js](https://nodejs.org).

```
cd Backend
npm install
npm run db:setup
npm start
```

Then open http://localhost:3000. The game needs the server running, so opening the HTML files directly will not load the cards.

- `npm run db:setup` creates `Database/little-moments.db` from `schema.sql` and `pattern.sql`. It is safe to run again.
- `GET /api/cards` returns all cards from the database.
