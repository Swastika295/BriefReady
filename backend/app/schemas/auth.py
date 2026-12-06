from datetime import datetime
from pydantic import BaseModel, Field


class LoginRequest(BaseModel):
    username: str = Field(..., min_length=3, max_length=64, examples=["briefready_demo"])
    password: str = Field(..., min_length=6, max_length=128, examples=["BriefReady@123"])


class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    expires_at: datetime
    username: str


class UserSessionResponse(BaseModel):
    username: str
    role: str
    authenticated: bool = True


class MessageResponse(BaseModel):
    message: str
