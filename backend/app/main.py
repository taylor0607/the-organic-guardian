from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from typing import List
import os

from .schemas import Pet, Application, SuccessStory
from .database import supabase

app = FastAPI(title="The Organic Guardian API")

# 配置 CORS，允許前端請求
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:5173", "*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Welcome to The Organic Guardian API"}

@app.get("/api/pets", response_model=List[Pet])
def get_pets():
    if supabase is None:
        # Fallback to empty or mock if Supabase is not configured
        return []
        
    try:
        response = supabase.table("pets").select("*").execute()
        return response.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/pets/{pet_id}", response_model=Pet)
def get_pet(pet_id: str):
    if supabase is None:
        raise HTTPException(status_code=500, detail="Database not configured")
        
    try:
        response = supabase.table("pets").select("*").eq("id", pet_id).execute()
        if not response.data:
            raise HTTPException(status_code=404, detail="Pet not found")
        return response.data[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/applications", response_model=List[Application])
def get_applications():
    if supabase is None:
        return []
        
    try:
        response = supabase.table("applications").select("*").execute()
        return response.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/success-stories", response_model=List[SuccessStory])
def get_success_stories():
    if supabase is None:
        return []
        
    try:
        response = supabase.table("success_stories").select("*").execute()
        return response.data
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

import uuid
from .schemas import ApplicationBase

@app.post("/api/applications", response_model=Application)
def create_application(app_in: ApplicationBase):
    if supabase is None:
        raise HTTPException(status_code=500, detail="Database not configured")
    
    app_data = app_in.dict()
    app_data["id"] = "app-" + str(uuid.uuid4())[:8]
    
    try:
        response = supabase.table("applications").insert(app_data).execute()
        if not response.data:
            raise HTTPException(status_code=500, detail="Failed to create application")
        return response.data[0]
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

