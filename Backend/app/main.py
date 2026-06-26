from fastapi import FastAPI

from app.api.routes import router

app = FastAPI(title="Noticias ITSM")
app.include_router(router)
