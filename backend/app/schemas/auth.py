
from pydantic import BaseModel, Field, ConfigDict


class GoogleLoginRequest(BaseModel):
    id_token: str = Field(min_length=1)


class UserResponse(BaseModel):
    id: int
    name: str
    email: str

    model_config = ConfigDict(from_attributes=True)


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse
