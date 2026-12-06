import uuid
from datetime import datetime, timezone
from sqlalchemy import JSON, Boolean, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship
from app.database.session import Base


def utcnow() -> datetime:
    return datetime.now(timezone.utc)


def generate_id() -> str:
    return str(uuid.uuid4())


class ProjectRequest(Base):
    __tablename__ = "project_requests"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_id)
    title: Mapped[str] = mapped_column(String(200), nullable=False)
    client_label: Mapped[str | None] = mapped_column(String(120), nullable=True)
    raw_request_text: Mapped[str] = mapped_column(Text, nullable=False)
    status: Mapped[str] = mapped_column(String(32), default="pending_analysis", nullable=False)
    ai_provider_used: Mapped[str | None] = mapped_column(String(64), nullable=True)
    analysis_summary: Mapped[str | None] = mapped_column(Text, nullable=True)
    raw_ai_payload: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False
    )

    requirements: Mapped[list["ExtractedRequirement"]] = relationship(
        back_populates="project_request", cascade="all, delete-orphan"
    )
    questions: Mapped[list["ClarificationQuestion"]] = relationship(
        back_populates="project_request", cascade="all, delete-orphan"
    )
    readiness_score: Mapped["ReadinessScore | None"] = relationship(
        back_populates="project_request", uselist=False, cascade="all, delete-orphan"
    )
    conflicts: Mapped[list["ConflictRecord"]] = relationship(
        back_populates="project_request", cascade="all, delete-orphan"
    )
    project_brief: Mapped["ProjectBrief | None"] = relationship(
        back_populates="project_request", uselist=False, cascade="all, delete-orphan"
    )
    scope_baseline: Mapped["ProjectScopeBaseline | None"] = relationship(
        back_populates="project_request", uselist=False, cascade="all, delete-orphan"
    )


class ExtractedRequirement(Base):
    __tablename__ = "extracted_requirements"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_id)
    request_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("project_requests.id", ondelete="CASCADE"), index=True, nullable=False
    )
    category: Mapped[str] = mapped_column(String(64), nullable=False)
    statement: Mapped[str] = mapped_column(Text, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)

    project_request: Mapped["ProjectRequest"] = relationship(back_populates="requirements")
    classification: Mapped["RequirementClassification | None"] = relationship(
        back_populates="requirement", uselist=False, cascade="all, delete-orphan"
    )


class RequirementClassification(Base):
    __tablename__ = "requirement_classifications"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_id)
    requirement_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("extracted_requirements.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    status: Mapped[str] = mapped_column(String(24), nullable=False)
    source_quote: Mapped[str | None] = mapped_column(Text, nullable=True)
    reason: Mapped[str] = mapped_column(Text, nullable=False)
    vague_terms: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)

    requirement: Mapped["ExtractedRequirement"] = relationship(back_populates="classification")


class ClarificationQuestion(Base):
    __tablename__ = "clarification_questions"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_id)
    request_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("project_requests.id", ondelete="CASCADE"), index=True, nullable=False
    )
    priority: Mapped[int] = mapped_column(Integer, default=1, nullable=False)
    category: Mapped[str] = mapped_column(String(64), nullable=False)
    question: Mapped[str] = mapped_column(Text, nullable=False)
    rationale: Mapped[str] = mapped_column(Text, nullable=False)
    related_quote: Mapped[str | None] = mapped_column(Text, nullable=True)
    is_resolved: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)

    project_request: Mapped["ProjectRequest"] = relationship(back_populates="questions")


class ReadinessScore(Base):
    __tablename__ = "readiness_scores"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_id)
    request_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("project_requests.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    score: Mapped[int] = mapped_column(Integer, nullable=False)
    category: Mapped[str] = mapped_column(String(48), nullable=False)
    explanation: Mapped[str] = mapped_column(Text, nullable=False)
    dimension_breakdown: Mapped[dict] = mapped_column(JSON, nullable=False)
    missing_factors: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    calculated_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)

    project_request: Mapped["ProjectRequest"] = relationship(back_populates="readiness_score")


class ConflictRecord(Base):
    __tablename__ = "conflict_records"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_id)
    request_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("project_requests.id", ondelete="CASCADE"), index=True, nullable=False
    )
    statement_a: Mapped[str] = mapped_column(Text, nullable=False)
    statement_b: Mapped[str] = mapped_column(Text, nullable=False)
    explanation: Mapped[str] = mapped_column(Text, nullable=False)
    source_evidence: Mapped[str] = mapped_column(Text, nullable=False)
    suggested_question: Mapped[str] = mapped_column(Text, nullable=False)

    project_request: Mapped["ProjectRequest"] = relationship(back_populates="conflicts")


class ProjectScopeBaseline(Base):
    __tablename__ = "project_scope_baselines"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_id)
    request_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("project_requests.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    baseline_text: Mapped[str] = mapped_column(Text, nullable=False)
    approved_items: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    last_comparison_result: Mapped[dict | None] = mapped_column(JSON, nullable=True)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False
    )

    project_request: Mapped["ProjectRequest"] = relationship(back_populates="scope_baseline")


class ProjectBrief(Base):
    __tablename__ = "project_briefs"

    id: Mapped[str] = mapped_column(String(36), primary_key=True, default=generate_id)
    request_id: Mapped[str] = mapped_column(
        String(36), ForeignKey("project_requests.id", ondelete="CASCADE"), unique=True, nullable=False
    )
    project_title: Mapped[str] = mapped_column(String(255), nullable=False)
    project_overview: Mapped[str] = mapped_column(Text, nullable=False)
    project_objectives: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    confirmed_requirements: Mapped[list[dict]] = mapped_column(JSON, default=list, nullable=False)
    key_features: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    deliverables: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    deliverables_checklist: Mapped[list[dict]] = mapped_column(JSON, default=list, nullable=False)
    technical_requirements: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    timeline_and_deadlines: Mapped[str] = mapped_column(Text, nullable=False)
    project_constraints: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    roles_and_responsibilities: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    pending_clarifications: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    completion_criteria: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    ai_suggestions_separate: Mapped[list[str]] = mapped_column(JSON, default=list, nullable=False)
    is_user_edited: Mapped[bool] = mapped_column(Boolean, default=False, nullable=False)
    created_at: Mapped[datetime] = mapped_column(DateTime(timezone=True), default=utcnow, nullable=False)
    updated_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True), default=utcnow, onupdate=utcnow, nullable=False
    )

    project_request: Mapped["ProjectRequest"] = relationship(back_populates="project_brief")
