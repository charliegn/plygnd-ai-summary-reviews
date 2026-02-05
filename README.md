# AI Review Summarization System

A full-stack TypeScript application that fetches product reviews from a MySQL database and generates AI-powered summaries using locally-run Ollama models. Built with Bun runtime, React, and Express.js.

## Features

- 📊 **Fetch and Display Product Reviews** - Query reviews from MySQL database
- 🤖 **AI-Powered Summarization** - Generate intelligent summaries using Ollama's tinyllama model
- ⚡ **Smart Caching** - 7-day summary cache to optimize performance and reduce computation
- 🎯 **Full-Stack TypeScript** - Type-safe development across frontend and backend
- 🚀 **Local AI Inference** - No API costs, runs completely offline with Ollama

## Prerequisites

Before running this application, ensure you have the following installed:

1. **Bun** (v1.3.3 or later) - [Installation Guide](https://bun.sh)
2. **MySQL/MariaDB** - Database server
3. **Ollama** - [Download Ollama](https://ollama.ai)
    - After installing, pull the required model: `ollama run tinyllama`
4. **Node.js/npm** (optional, Bun provides compatibility)

## Project Structure

```
plygnd-ai-summary-reviews/
├── packages/
│   ├── client/          # React frontend (Vite + Tailwind CSS)
│   │   ├── src/
│   │   ├── package.json
│   │   └── vite.config.ts
│   └── server/          # Express backend (Prisma ORM)
│       ├── prisma/
│       ├── index.ts
│       └── package.json
├── package.json         # Root workspace configuration
└── README.md
```

## Installation & Setup

### 1. Clone & Install Dependencies

```bash
# Clone the repository
git clone <repository-url>
cd plygnd-ai-summary-reviews

# Install all dependencies (root and workspaces)
bun install
```

### 2. Database Setup

#### Create MySQL Database

```bash
# Connect to MySQL
mysql -u root -p

# Create the database
CREATE DATABASE review_db;
EXIT;
```

#### Configure Environment Variables

```bash
cd packages/server

# Create environment file
cp .env.example .env
```

Edit `packages/server/.env` and set your database connection:

```env
DATABASE_URL="mysql://username:password@localhost:3306/review_db"
```

Replace:

- `username` with your MySQL username
- `password` with your MySQL password
- `review_db` with your database name (if different)

#### Run Database Migrations

```bash
# Generate Prisma client
bunx prisma generate

# Run migrations to create tables
bunx prisma migrate deploy
```

#### Load Sample Data

Bootstrap the database with 5 sample products and 25 reviews:

```bash
mysql -u root -p review_db < prisma/bootstrap/products-review.bootstrap.sql
```

### 3. Ollama Setup

```bash
# Install Ollama (if not already installed)
# Visit https://ollama.ai for platform-specific installation

# Pull and run the tinyllama model
ollama run tinyllama

# Keep Ollama running in the background for the application to use
```

## Running the Application

### Development Mode (Recommended)

Run the frontend and backend in separate terminals:

```bash
# Terminal 1 - Start the backend server
cd packages/server
bun run dev
# Server runs on http://localhost:3000
```

```bash
# Terminal 2 - Start the frontend
cd packages/client
bun run dev
# Client runs on http://localhost:3001
```

### Production Build

```bash
# Build the client for production
cd packages/client
bun run build

# Start the server
cd ../server
bun run start
```

## Usage

1. Open your browser to `http://localhost:3001`
2. The app loads reviews for a sample product (Product ID: 4)
3. Click the **"Summarize"** button to generate an AI summary
4. The summary is generated using Ollama's tinyllama model
5. Generated summaries are cached for 7 days for improved performance

## API Endpoints

### GET `/api/products/:id/reviews`

Fetches all reviews and any cached summary for a specific product.

**Response:**

```json
{
    "summary": "string | null",
    "reviews": [
        {
            "id": 1,
            "author": "John Doe",
            "rating": 5,
            "content": "Great product!",
            "createdAt": "2025-01-15T10:30:00Z"
        }
    ]
}
```

### POST `/api/products/:id/reviews/summarize`

Generates an AI-powered summary of all reviews for a product using Ollama's tinyllama model. The summary is cached for 7 days.

**Response:**

```json
{
    "summary": "Overall, customers love this product..."
}
```

## Technology Stack

### Frontend

- **React** 19.2 - UI library
- **Vite** 7.2 - Build tool and dev server
- **Tailwind CSS** 4.1 - Utility-first CSS framework
- **TanStack Query** (React Query) - Data fetching and caching
- **Axios** - HTTP client
- **TypeScript** 5.x - Type safety

### Backend

- **Bun** - JavaScript runtime
- **Express.js** 5.1 - Web framework
- **Prisma ORM** 6.13 - Database toolkit
- **TypeScript** 5.x - Type safety

### Database

- **MySQL/MariaDB** - Relational database
- **Prisma Migrations** - Schema management

### AI/ML

- **Ollama** - Local LLM inference
- **tinyllama** - Lightweight language model
- **Local Inference** - No API costs, runs offline

### Dev Tools

- **ESLint & Prettier** - Code quality and formatting
- **Husky** - Git hooks
- **lint-staged** - Pre-commit linting

## Database Schema

### products

Stores product information.

| Column      | Type     | Description           |
| ----------- | -------- | --------------------- |
| id          | Int      | Primary key           |
| name        | String   | Product name          |
| description | String   | Product description   |
| price       | Float    | Product price         |
| createdAt   | DateTime | Creation timestamp    |
| updatedAt   | DateTime | Last update timestamp |

**Relations:**

- One-to-Many with `reviews`
- One-to-One with `summaries`

### reviews

Stores customer reviews for products.

| Column    | Type     | Description             |
| --------- | -------- | ----------------------- |
| id        | Int      | Primary key             |
| author    | String   | Review author name      |
| productId | Int      | Foreign key to products |
| rating    | Int      | Rating (1-5)            |
| content   | String   | Review text content     |
| createdAt | DateTime | Creation timestamp      |

**Relations:**

- Many-to-One with `products`

### summaries

Caches AI-generated review summaries with a 7-day TTL.

| Column      | Type     | Description             |
| ----------- | -------- | ----------------------- |
| id          | Int      | Primary key             |
| productId   | Int      | Foreign key to products |
| content     | String   | AI-generated summary    |
| generatedAt | DateTime | Summary generation time |
| expiresAt   | DateTime | Cache expiration time   |

**Relations:**

- One-to-One with `products`

## Development Scripts

### Root Level

```bash
bun install          # Install all workspace dependencies
bun run format       # Format code with Prettier
```

### Server (packages/server)

```bash
bun run dev         # Start development server with hot reload
bun run start       # Start production server
bunx prisma studio  # Open Prisma Studio (database GUI)
bunx prisma generate # Generate Prisma client
bunx prisma migrate deploy # Run database migrations
```

### Client (packages/client)

```bash
bun run dev         # Start Vite development server
bun run build       # Build for production
bun run lint        # Lint code with ESLint
bun run preview     # Preview production build locally
```

## Troubleshooting

### Issue: "Ollama connection failed"

**Solution:** Ensure Ollama is running in the background.

```bash
ollama run tinyllama
```

### Issue: "Database connection error"

**Solutions:**

- Check `DATABASE_URL` in `packages/server/.env`
- Verify MySQL/MariaDB is running: `mysql -u root -p`
- Ensure the database exists: `SHOW DATABASES;`

### Issue: "tinyllama model not found"

**Solution:** Pull the model first:

```bash
ollama pull tinyllama
```

### Issue: "Port already in use"

**Solution:** Kill the process using the port or change the port configuration:

- **Client:** Modify `packages/client/vite.config.ts`
- **Server:** Modify the port in `packages/server/index.ts`

To find and kill a process:

```bash
# Find process on port 3000
lsof -i :3000

# Kill the process
kill -9 <PID>
```

## License

This project is licensed under a custom **View Source License**.

**TL;DR:** You may view and reference this code for educational and portfolio review purposes only. Copying, modification, distribution, or any commercial/production use is strictly prohibited without explicit written permission.

See the [LICENSE](LICENSE) file for full details.

## Contributing

This is a portfolio project. Contributions, pull requests, and issues are not accepted.

---

**Built with [Bun](https://bun.sh)** - A fast all-in-one JavaScript runtime.
