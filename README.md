# Programming Quiz API (v0)

Backend quiz project with a multi-file CLI, a FastAPI HTTP layer, and PostgreSQL persistence through SQLAlchemy. It includes a REACT frontend (hosted on Vercel) + API and Postgres backend (hosted on Render).

**Status:** v0 is working live Render API + Postgres, Vercel fronted. Next : v1 = playable quiz UX, then auth/users (Cursor will be used for frontend development).

## What it does

Players take a Python quiz by difficulty/category. Results can be recorded two ways:

- CLI (`python main.py`) — stores history in JSON files
- HTTP API (`app/main.py`) — stores results in PostgreSQL

`GET /questions` returns questions without answers so clients can show prompts without getting the answer key.

## Stack

- Python 3
- FastAPI + Uvicorn
- SQLAlchemy + PostgreSQL (psycopg2)
- pytest (quiz logic + API tests)
- CLI modules: `main.py`, `menu.py`, `quiz.py`, `review.py`
- Docker Compose for containerization (API + Postgres)
- React + Vite frontend ("frontend/")
- Vercel + Render for hosting
   - Frontend : https://programming-quiz-api.vercel.app
   - Backend : https://programming-quiz-api-6lv5.onrender.com

## API endpoints (v0)

| Method | Path | What it does |
|--------|------|--------------|
| GET | `/health` | Health check |
| GET | `/questions` | Questions for clients (no answers) |
| POST | `/results` | Validate input, build result, save to Postgres |
| GET | `/results` | List all results |
| GET | `/results/{name}` | Results filtered by name |

Docs when the server is running: 
(local) http://127.0.0.1:8000/docs
(remote) https://programming-quiz-api.vercel.app/docs

## Features

- Multi-file CLI quiz
- JSON question bank
- FastAPI layer with the endpoints above
- SQLAlchemy + PostgreSQL for API result storage
- pytest coverage for core quiz logic and API behavior (health, answer hiding, create, validation, get-by-name)
- Docker compose for one-command API + Postgres
- React UI that fetches questions, posts results, lists results

## Setup

1. Clone the repo
2. Create a virtualenv: `python3 -m venv .venv`
3. Activate: `source .venv/bin/activate`
4. Install deps: `pip install -r requirements.txt`
5. Start PostgreSQL locally and create a database
6. Copy '.env.example' to '.env' and update the DATABASE_URL to your local Postgres connection string
7. Start the API: `uvicorn app.main:app --reload`
8. Open docs: http://127.0.0.1:8000/docs
9. Optional CLI: `python main.py`
10. Run tests: `pytest -v`

Note: API tests use the same database URL, so pytest can insert sample rows into your local `results` table.

## Run with Docker

Requires Docker Desktop for running.

1. From the project root: 'docker compose up --build'
2. Open docs: http://127.0.0.1:8080/docs
3. Stop : Ctrl+C or 'docker compose down'

Compose will start our API and Postgres in containers. The Database URL inside Compose will point at host db (not localhost).

On startup the API runs 'init_db()' so the results table exists which we already defined. 

## Run the frontend
API should be up first (Docker on Port **8080** - that's what the UI calls)

1. 'cd frontend'
2.'npm install'
3. 'npm run dev'
4. Open the URL Vite prints

The UI loads health, questions, and results, and can POST a new result.

CORS in '/app/main.py' allows 'http://127.0.0.1:5173' and 'http://localhost:5173'. Update 'allow_origins' when you deploy or change ports.
## Project structure

- `app/main.py` — FastAPI routes
- `app/database.py` — SQLAlchemy engine, Result model, save/load
- `quiz.py` — shared quiz logic
- `main.py`, `menu.py`, `review.py` — CLI
- `questions.json` — question bank
- `tests/` — pytest (`test_api.py`, `test_quiz.py`)
- 'Dockerfile' - API image
- 'docker-compose.yml' - start the containerization for API + Postgres
- '.dockerignore' - keep the image build clean

## v0 (done)

- [x] Multi-file CLI
- [x] FastAPI endpoints
- [x] SQLAlchemy + PostgreSQL for API results
- [x] pytest for quiz logic and API behavior
- [x] Env-based database URL
- [X] Docker Compose (app + Postgres)
- [X] React frontend against the API (local plumbing UI)
- [X] Deploy API + frontend (Vercel) and update CORS for production


## v1 (planned)

- [ ] Playable quiz UI/UX (pick difficulty/catagory, answer questions, see score)
- [ ] Cleaner results flow tied to a finished quiz attempt
- [ ] Users / passwords (auth) and tighter access to results
- [ ] (Later) Point CLI at the same DB or API; isolate tests from the personal/dev database

## Design notes

- `POST /results` rejects `total_questions == 0` with HTTP 400
- `GET /questions` hides answers on purpose
- API uses `quiz.build_result` so result shape stays consistent
- Docker is now able to build and run the API and Postgres in containers. ('docker compose up --build')