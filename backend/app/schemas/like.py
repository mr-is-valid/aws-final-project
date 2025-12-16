from pydantic import BaseModel

class LikeResponse(BaseModel):
    id: int
    liker_id: int
    liked_id: int
    is_match: bool = False
