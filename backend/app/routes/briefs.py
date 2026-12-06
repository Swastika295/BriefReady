from fastapi import APIRouter, Depends, HTTPException, status
from sqlalchemy.orm import Session

from app.core.security import get_current_user
from app.database.session import get_db
from app.routes.requests import get_request_or_404
from app.schemas.brief import ProjectBriefOut, ProjectBriefUpdate
from app.services.ai_service import AIService, get_ai_service
from app.services.analysis_service import run_project_analysis
from app.services.brief_service import generate_or_refresh_brief, update_existing_brief

router = APIRouter(prefix="/requests/{request_id}", tags=["Project Briefs"], dependencies=[Depends(get_current_user)])


@router.post("/generate-brief", response_model=ProjectBriefOut, status_code=status.HTTP_201_CREATED)
def generate_brief(
    request_id: str,
    db: Session = Depends(get_db),
    ai_service: AIService = Depends(get_ai_service),
) -> ProjectBriefOut:
    project_req = get_request_or_404(db, request_id)
    if project_req.status != "analyzed":
        run_project_analysis(db=db, project_req=project_req, ai_service=ai_service, force_refresh=False)
        db.refresh(project_req)
    brief = generate_or_refresh_brief(db=db, project_req=project_req)
    return ProjectBriefOut.model_validate(brief)


@router.get("/brief", response_model=ProjectBriefOut)
def get_brief(request_id: str, db: Session = Depends(get_db)) -> ProjectBriefOut:
    project_req = get_request_or_404(db, request_id)
    if project_req.project_brief is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project brief has not been generated yet.",
        )
    return ProjectBriefOut.model_validate(project_req.project_brief)


@router.put("/brief", response_model=ProjectBriefOut)
def update_brief(
    request_id: str,
    payload: ProjectBriefUpdate,
    db: Session = Depends(get_db),
) -> ProjectBriefOut:
    project_req = get_request_or_404(db, request_id)
    if project_req.project_brief is None:
        raise HTTPException(
            status_code=status.HTTP_404_NOT_FOUND,
            detail="Project brief has not been generated yet.",
        )
    updated = update_existing_brief(db=db, brief=project_req.project_brief, payload=payload)
    return ProjectBriefOut.model_validate(updated)
