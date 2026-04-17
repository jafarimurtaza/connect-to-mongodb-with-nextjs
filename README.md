# Aftelos MongoDB Learning Template

This is a small **Next.js + MongoDB** template built for learning purposes.

You can use it to learn:

- how to connect to MongoDB
- how to write (insert) documents
- how to retrieve documents from the database

## What this project includes

- DB structure:

<img width="1684" height="813" alt="image" src="https://github.com/user-attachments/assets/a25ced63-a131-454d-ace2-61b9f42aa245" />

<img width="661" height="381" alt="image" src="https://github.com/user-attachments/assets/fe3f2bb7-85f9-4096-8090-32e6319a913c" />


- MongoDB connection helpers in `src/lib`
- API routes for items:
  - `src/app/api/items/route.ts` (list/create)
  - `src/app/api/items/[id]/route.ts` (get by id)

## Environment setup

Create a `.env` file and set your MongoDB connection string:

```env
MONGODB_URI=your_mongodb_connection_string
```

## Run locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).

## Learning flow (recommended)

1. Start from the MongoDB helper files in `src/lib`.
2. Read the API routes in `src/app/api/items`.
3. Use a REST client (or browser) to call endpoints and watch data being saved/retrieved.

## Notes

- This project is intentionally simple.
- It is a template for practice and learning, not a production-ready setup.
