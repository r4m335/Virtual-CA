from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from routers import api

app = FastAPI(title="Virtual CA API")

app.include_router(api.router, prefix="/api")

# Allow CORS for Next.js frontend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # Restrict this in production!
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Virtual CA API is running"}
