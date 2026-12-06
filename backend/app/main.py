import os
from fastapi import FastAPI, HTTPException, Response, Cookie
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import Optional
from datetime import datetime

app = FastAPI(title="BriefReady API")

FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")
IS_PROD = FRONTEND_URL.startswith("https://")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[FRONTEND_URL, "http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

SESSION_TOKEN = "demo-session-token-briefready"
PROJECTS_DB = {}
NEXT_ID = 1

class LoginPayload(BaseModel):
    username: str
    password: str

class RequestPayload(BaseModel):
    title: Optional[str] = None
    raw_text: Optional[str] = None
    request_text: Optional[str] = None
    content: Optional[str] = None

@app.get("/")
def health_check():
    return {"status": "ok", "service": "BriefReady API"}

@app.post("/api/auth/login")
def login(payload: LoginPayload, response: Response):
    if payload.username == "briefready_demo" and payload.password == "BriefReady@123":
        response.set_cookie(
            key="briefready_session",
            value=SESSION_TOKEN,
            httponly=True,
            samesite="none" if IS_PROD else "lax",
            secure=IS_PROD,
        )
        return {"user": {"username": "briefready_demo"}, "access_token": SESSION_TOKEN}
    raise HTTPException(status_code=401, detail="Invalid credentials")

@app.get("/api/auth/me")
def get_me(briefready_session: Optional[str] = Cookie(default=None)):
    if briefready_session != SESSION_TOKEN:
        raise HTTPException(status_code=401, detail="Not authenticated")
    return {"username": "briefready_demo"}

@app.post("/api/auth/logout")
def logout(response: Response):
    response.delete_cookie("briefready_session")
    return {"message": "Logged out"}

@app.get("/api/requests")
def list_requests():
    return list(PROJECTS_DB.values())

@app.post("/api/requests")
def create_request(payload: RequestPayload):
    global NEXT_ID
    text = payload.raw_text or payload.request_text or payload.content or ""
    req_id = NEXT_ID
    NEXT_ID += 1
    item = {
        "id": req_id,
        "title": payload.title or f"Project Request #{req_id}",
        "raw_text": text,
        "status": "submitted",
        "readiness_score": None,
        "created_at": datetime.utcnow().isoformat(),
        "updated_at": datetime.utcnow().isoformat(),
    }
    PROJECTS_DB[req_id] = item
    return item

@app.get("/api/requests/{request_id}")
def get_request(request_id: int):
    if request_id not in PROJECTS_DB:
        raise HTTPException(status_code=404, detail="Request not found")
    return PROJECTS_DB[request_id]

@app.delete("/api/requests/{request_id}")
def delete_request(request_id: int):
    PROJECTS_DB.pop(request_id, None)
    return {"deleted": True}

@app.post("/api/requests/{request_id}/analyze")
def analyze_request(request_id: int):
    if request_id not in PROJECTS_DB:
        raise HTTPException(status_code=404, detail="Request not found")
    proj = PROJECTS_DB[request_id]
    proj["status"] = "analysed"
    proj["readiness_score"] = 58
    proj["analysis"] = {
        "readiness_score": 58,
        "readiness_category": "Needs Clarification",
        "readiness_explanation": "Core intent is present, but timeline, technical stack, and acceptance criteria remain unspecified.",
        "confirmed_requirements": [
            {
                "requirement": "Core project request captured",
                "evidence": proj["raw_text"][:140],
                "explanation": "Directly stated in the submitted client notes.",
            }
        ],
        "unclear_requirements": [
            {
                "requirement": "Exact feature scope and user roles",
                "evidence": proj["raw_text"][:100],
                "reason": "Requires concrete user flows and permissions before estimation.",
            }
        ],
        "missing_information": [
            {
                "item": "Target launch deadline and budget constraints",
                "importance": "Determines delivery milestones and architectural trade-offs.",
                "suggested_clarification": "What is your target launch date and fixed budget range?",
            }
        ],
        "vague_terms": [
            {"term": "Modern / Fast / User-friendly", "explanation": "Subjective terms require measurable performance or UI benchmarks."}
        ],
        "conflicts": [],
        "clarification_questions": [
            "What is the target launch date for the first release?",
            "Which third-party integrations or payment providers are required?",
            "Who will provide final sign-off on deliverables?",
        ],
    }
    return proj["analysis"]

@app.get("/api/requests/{request_id}/analysis")
def get_analysis(request_id: int):
    if request_id not in PROJECTS_DB or "analysis" not in PROJECTS_DB[request_id]:
        raise HTTPException(status_code=404, detail="Analysis not found")
    return PROJECTS_DB[request_id]["analysis"]

@app.post("/api/requests/{request_id}/generate-brief")
def generate_brief(request_id: int):
    if request_id not in PROJECTS_DB:
        raise HTTPException(status_code=404, detail="Request not found")
    proj = PROJECTS_DB[request_id]
    proj["status"] = "brief_generated"
    proj["has_brief"] = True
    proj["brief"] = {
        "project_title": proj["title"],
        "project_overview": proj["raw_text"],
        "project_objectives": "To be confirmed",
        "confirmed_requirements": proj["raw_text"],
        "key_features": "To be confirmed",
        "deliverables": "To be confirmed",
        "technical_requirements": "To be confirmed",
        "timeline_and_deadlines": "To be confirmed",
        "project_constraints": "To be confirmed",
        "roles_and_responsibilities": "To be confirmed",
        "pending_clarifications": "1. Target launch date\n2. Required third-party integrations\n3. Final sign-off stakeholder",
        "completion_criteria": "To be confirmed",
    }
    return proj["brief"]

@app.get("/api/requests/{request_id}/brief")
def get_brief(request_id: int):
    if request_id not in PROJECTS_DB or "brief" not in PROJECTS_DB[request_id]:
        raise HTTPException(status_code=404, detail="Brief not found")
    return PROJECTS_DB[request_id]["brief"]

@app.put("/api/requests/{request_id}/brief")
def update_brief(request_id: int, payload: dict):
    if request_id not in PROJECTS_DB:
        raise HTTPException(status_code=404, detail="Request not found")
    PROJECTS_DB[request_id]["brief"] = payload
    PROJECTS_DB[request_id]["updated_at"] = datetime.utcnow().isoformat()
    return payload
