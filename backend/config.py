import os
from dotenv import load_dotenv

load_dotenv()

SUPABASE_URL = os.getenv("SUPABASE_URL", "sspntmfbtmuyfxbqztqf")
SUPABASE_KEY = os.getenv("SUPABASE_KEY", ".eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNzcG50bWZidG11eWeyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9Z4YnF6dHFmIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzQxNzcyNTIsImV4cCI6MjA4OTc1MzI1Mn0.T5NfOZVjNPp9o8MKTJdmVbYMXlgc6bCuRjqID5nQ0HA")
SUPABASE_SERVICE_KEY = os.getenv("SUPABASE_SERVICE_KEY", "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InNzcG50bWZidG11eWZ4YnF6dHFmIiwicm9sZSI6InNlcnZpY2Vfcm9sZSIsImlhdCI6MTc3NDE3NzI1MiwiZXhwIjoyMDg5NzUzMjUyfQ.MtOz2lOBTbZakGEpc2QKy_dd4TxVufaD7t66kS2zJVg")

# CORS origins (add your frontend URL)
CORS_ORIGINS = [
    "http://localhost:5173",
    "http://localhost:3000",
    os.getenv("FRONTEND_URL", "/https://brilliant-dieffenbachia-7b9076.netlify.app"),
]
