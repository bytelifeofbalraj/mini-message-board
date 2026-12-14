# Mini Message Board

> A simple space to share a thought—built with Node.js, Express, EJS, and PostgreSQL.

Messages are stored in PostgreSQL and persist across server restarts.

## ✨ Features

- Browse all messages, newest first
- Post a message through a simple form
- View any message on its own detail page
- Friendly custom 404 page

## 🛠️ Built with

| Technology        | Purpose                       |
| ----------------- | ----------------------------- |
| Node.js · Express | Application server and routes |
| EJS               | Dynamic page templates        |
| PostgreSQL · `pg` | Persistent message storage    |
| `dotenv`          | Environment configuration     |

## 🚀 Get started

### Requirements

- Node.js and npm
- PostgreSQL

### Setup

1. Clone the repository and open its project directory.
2. Install dependencies:

```sh
npm install
```

3. Create a PostgreSQL database named `mini_message_board`.
4. Run the SQL in `schema.sql` to create the `messages` table.
5. Create a `.env` file in the project root:

```env
PORT=3000
DB_HOST=localhost
DB_USER=postgres
DB_PASSWORD=your_password
DB_NAME=mini_message_board
DB_PORT=5432
```

6. Start the development server:

```sh
npm run dev
```

7. Open [http://localhost:3000](http://localhost:3000).

## ⚙️ Environment variables

| Variable      | Purpose                               |
| ------------- | ------------------------------------- |
| `PORT`        | Port the Express server listens on    |
| `DB_HOST`     | PostgreSQL host (usually `localhost`) |
| `DB_USER`     | PostgreSQL username                   |
| `DB_PASSWORD` | PostgreSQL password                   |
| `DB_NAME`     | Database name (`mini_message_board`)  |
| `DB_PORT`     | PostgreSQL port (usually `5432`)      |

## 🗄️ Database schema

Create the `messages` table with:

```sql
CREATE TABLE messages (
  id SERIAL PRIMARY KEY,
  text TEXT NOT NULL,
  username VARCHAR(100) NOT NULL,
  added TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```
