from pydantic import BaseModel, Field
from typing import List, Optional

class HealthReport(BaseModel):
    vaccination: str
    sterilization: str
    deworming: str
    microchip: str

class PetBase(BaseModel):
    name: str
    breed: str
    age: str
    gender: str
    status: str
    image: str
    description: str
    traits: List[str]
    weight: Optional[str] = None
    location: str
    healthReport: Optional[HealthReport] = None
    story: Optional[str] = None
    adoptionConditions: Optional[List[str]] = None

class Pet(PetBase):
    id: str

class ApplicationBase(BaseModel):
    petName: str
    petImage: str
    status: str
    progress: int
    applicantName: Optional[str] = None
    phone: Optional[str] = None
    email: Optional[str] = None
    housing: Optional[str] = None
    hasOtherPets: Optional[bool] = None
    motivation: Optional[str] = None

class Application(ApplicationBase):
    id: str

class SuccessStoryBase(BaseModel):
    title: str
    excerpt: str
    image: str
    category: str

class SuccessStory(SuccessStoryBase):
    id: str
