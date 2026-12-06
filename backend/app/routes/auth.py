from fastapi import APIRouter, Depends, HTTPException, status
from fastapi.security import HTTPAuthorizationCredentials

from app.core.config import Settings, get_settings
from app.core.rate_limit import enforce_login_rate_limit
from app.core.security import (
    authenticate_demo_user,
    bearer_scheme,
    create_access_token,
    get_current_user,
    revocation_store,
)
from app.schemas.auth import LoginRequest, MessageResponse, TokenResponse, UserSessionResponse

router = APIRouter(prefix="/auth", tags=["Authentication"])


@router.post("/login", response_model=TokenResponse, dependencies=[Depends(enforce_login_rate_limit)])
def login(payload: LoginRequest, settings: Settings = Depends(get_settings)) -> TokenResponse:
    if not authenticate_demo_user(payload.username, payload.password, settings):
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail="Invalid username or password.",
            headers={"WWW-Authenticate": "Bearer"},
        )
    token, expires_at = create_access_token(subject=payload.username, settings=settings)
    return TokenResponse(
        access_token=token,
        expires_at=expires_at,
        username=payload.username,
    )


@router.get("/me", response_model=UserSessionResponse)
def get_me(current_user: dict = Depends(get_current_user)) -> UserSessionResponse:
    return UserSessionResponse(
        username=current_user["username"],
        role=current_user["role"],
        authenticated=True,
    )


@router.post("/logout", response_model=MessageResponse)
def logout(
    current_user: dict = Depends(get_current_user),
    _credentials: HTTPAuthorizationCredentials | None = Depends(bearer_scheme),
) -> MessageResponse:
    revocation_store.revoke(jti=current_user["jti"], exp_timestamp=float(current_user["exp"]))
    return MessageResponse(message="Logged out successfully.")
