from sqlalchemy.orm import Session
from app.models.entities import ProjectBrief, ProjectRequest
from app.schemas.brief import ProjectBriefUpdate

TBC = "To be confirmed"


def generate_or_refresh_brief(db: Session, project_req: ProjectRequest) -> ProjectBrief:
    confirmed_by_cat: dict[str, list[tuple[str, str]]] = {}
    confirmed_records: list[dict] = []

    for req in project_req.requirements:
        cls = req.classification
        if cls and cls.status == "Confirmed" and cls.source_quote:
            confirmed_by_cat.setdefault(req.category, []).append((req.statement, cls.source_quote))
            confirmed_records.append(
                {
                    "category": req.category,
                    "statement": req.statement,
                    "source_quote": cls.source_quote,
                }
            )

    def statements_for(category: str) -> list[str]:
        items = [stmt for stmt, _ in confirmed_by_cat.get(category, [])]
        return items if items else [TBC]

    raw_ai = project_req.raw_ai_payload or {}
    overview_text = raw_ai.get("overview_confirmed_only") or (
        project_req.analysis_summary if confirmed_records else TBC
    )
    ai_suggestions = list(raw_ai.get("optional_ai_suggestions") or [])

    timeline_items = [stmt for stmt, _ in confirmed_by_cat.get("Timeline", [])]
    timeline_str = "; ".join(timeline_items) if timeline_items else TBC

    deliverables_list = statements_for("Deliverable")
    checklist: list[dict] = []
    for req in project_req.requirements:
        if req.category in ("Deliverable", "Feature") and req.classification:
            if req.classification.status == "Confirmed" and req.classification.source_quote:
                checklist.append(
                    {
                        "item": req.statement,
                        "status": "Confirmed",
                        "source_evidence": req.classification.source_quote,
                        "completed": False,
                    }
                )
            elif req.classification.status == "Unclear":
                checklist.append(
                    {
                        "item": f"{req.statement} ({TBC})",
                        "status": "To be confirmed",
                        "source_evidence": req.classification.source_quote,
                        "completed": False,
                    }
                )

    if not checklist:
        checklist.append(
            {
                "item": f"Project deliverables ({TBC})",
                "status": "To be confirmed",
                "source_evidence": None,
                "completed": False,
            }
        )

    pending_questions = [q.question for q in project_req.questions if not q.is_resolved]
    if not pending_questions:
        pending_questions = ["None — all critical items confirmed."]

    brief = project_req.project_brief
    if brief is None:
        brief = ProjectBrief(request_id=project_req.id)
        db.add(brief)

    brief.project_title = project_req.title
    brief.project_overview = overview_text
    brief.project_objectives = statements_for("Objective")
    brief.confirmed_requirements = confirmed_records
    brief.key_features = statements_for("Feature")
    brief.deliverables = deliverables_list
    brief.deliverables_checklist = checklist
    brief.technical_requirements = statements_for("Technical")
    brief.timeline_and_deadlines = timeline_str
    brief.project_constraints = statements_for("Constraint")
    brief.roles_and_responsibilities = statements_for("Responsibility")
    brief.pending_clarifications = pending_questions
    brief.completion_criteria = statements_for("CompletionCriteria")
    brief.ai_suggestions_separate = ai_suggestions
    brief.is_user_edited = False

    db.commit()
    db.refresh(brief)
    return brief


def update_existing_brief(db: Session, brief: ProjectBrief, payload: ProjectBriefUpdate) -> ProjectBrief:
    update_data = payload.model_dump(exclude_unset=True)
    for field, value in update_data.items():
        setattr(brief, field, value)
    brief.is_user_edited = True
    db.commit()
    db.refresh(brief)
    return brief
