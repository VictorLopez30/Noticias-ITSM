from dataclasses import dataclass
from datetime import datetime


@dataclass(frozen=True)
class News:
    id: int | None
    title: str
    body: str
    author: str
    published_at: datetime | None = None
