-- 建立 pets 表格
CREATE TABLE IF NOT EXISTS pets (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    breed TEXT NOT NULL,
    age TEXT NOT NULL,
    gender TEXT NOT NULL,
    status TEXT NOT NULL,
    image TEXT NOT NULL,
    description TEXT NOT NULL,
    traits TEXT[] NOT NULL,
    weight TEXT,
    location TEXT NOT NULL,
    "healthReport" JSONB,
    story TEXT,
    "adoptionConditions" TEXT[]
);

-- 建立 applications 表格
CREATE TABLE IF NOT EXISTS applications (
    id TEXT PRIMARY KEY,
    "petName" TEXT NOT NULL,
    "petImage" TEXT NOT NULL,
    status TEXT NOT NULL,
    progress INTEGER NOT NULL,
    "applicantName" TEXT,
    "phone" TEXT,
    "email" TEXT,
    "housing" TEXT,
    "hasOtherPets" BOOLEAN,
    "motivation" TEXT
);

-- 建立 success_stories 表格
CREATE TABLE IF NOT EXISTS success_stories (
    id TEXT PRIMARY KEY,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL,
    image TEXT NOT NULL,
    category TEXT NOT NULL
);
