from datetime import datetime
from typing import Literal, Optional
from pydantic import BaseModel, ConfigDict, Field


class ConfirmedBriefItem(BaseModel):
    category: str
    statement: str
    source_quote: str


class DeliverableChecklistItem(BaseModel):
    item: str
    status: Literal["Confirmed", "To be confirmed"]
    source_evidence: Optional[str] = None
    completed: bool = False


class ProjectBriefOut(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: str
    request_id: str
    project_title: str
    project_overview: str
    project_objectives: list[str]
    confirmed_requirements: list[ConfirmedBriefItem]
    key_features: list[str]
    deliverables: list[str]
    deliverables_checklist: list[DeliverableChecklistItem]
    technical_requirements: list[str]
    timeline_and_deadlines: str
    project_constraints: list[str]
    roles_and_responsibilities: list[str]
    pending_clarifications: list[str]
    completion_criteria: list[str]
    ai_suggestions_separate: list[str]
    is_user_edited: bool
    created_at: datetime
    updated_at: datetime


class ProjectBriefUpdate(BaseModel):
    project_title: Optional[str] = Field(None, min_length=1, max_length=255)
    project_overview: Optional[str] = None
    project_objectives: Optional[list[str]] = None
    confirmed_requirements: Optional[list[ConfirmedBriefItem]] = None
    key_features: Optional[list[str]] = None
    deliverables: Optional[list[str]] = None
    deliverables_checklist: Optional[list[DeliverableChecklistItem]] = None
    technical_requirements: Optional[list[str]] = None
    timeline_and_deadlines: Optional[str] = None
    project_constraints: Optional[list[str]] = None
    roles_and_responsibilities: Optional[list[str]] = None
    pending_clarifications: Optional[list[str]] = None
    completion_criteria: Optional[list[str]] = None
    ai_suggestions_separate: Optional[list[str]] = None
