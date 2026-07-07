# Webapp review 

Un’app per lasciare e consultare recensioni di film

## Database

Name: `movies_db`

**Tables:**

- `movies` - contiene i film in catalogo con i campi fondamentali (title, director, genre, release_year...)
- `reviews` - contiene le recensioni lasciate dagli utenti e il riferimento al film e il voto

Table `movies_db`:

- id INT PRIMARY KEY AUTO_INCREMENT UNIQUE NOT NULL
- title VARCHAR(255) NOT NULL
- image VARCHAR(255) NULL
- director VARCHAR(255) NOT NULL
- release_year SMALLINT NULL
- abstract TEXT NULL
- created_at DATETIME DEFAULT CURRENT_TIMESTAMP
- updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

Table: `reviews`:

- id INT PRIMARY KEY AUTO_INCREMENT UNIQUE NOT NULL
- movie_id INT NOT NULL
- name VARCHAR(255) NULL DEFAULT 'Anonymous'
- text TEXT NOT NULL
- vote TINYINT NOT NULL
- created_at DATETIME DEFAULT CURRENT_TIMESTAMP
- updated_at DATETIME DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP

## ER Diagram

```mermaid
erDiagram
    movies {
        INT id PK
        VARCHAR title
        VARCHAR image
        VARCHAR director
        SMALLINT release_year
        TEXT abstract
        DATETIME created_at
        DATETIME updated_at
    }
    reviews {
        INT id PK
        INT movie_id FK
        VARCHAR name
        TEXT text
        TINYINT vote
        DATETIME created_at
        DATETIME updated_at
    }
    movies ||--o{ reviews: has
```

## Backend SERVER REST API (express.js)

**dependencies:**

- express
- mysql2
- cors

### API Endpoints

- `GET /api/v1/movies` - Get all movies
- `GET /api/v1/movies/:id` - Get a single movies by ID 
- `POST /api/v1/movies/:id/reviews` - Add a review for a movies

**payload reviews:**

```json
{
  "name": "John Doe",
  "text": "Great book!",
  "vote": 5
}
```

### Setup Server Express

Bootstrap the project repository and install dependencies:

```bash

npm init -y
npm install express mysql2 cors

```

Create the .env and gitignore file:

```bash
touch .env
echo ".env" >> .gitignore
```