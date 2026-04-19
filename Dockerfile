FROM python:3.10-slim

WORKDIR /app

# Install system dependencies if required by spacy, PyMuPDF, etc.
RUN apt-get update && apt-get install -y \
    build-essential \
    && rm -rf /var/lib/apt/lists/*

# Copy requirements first for cache layer
COPY backend/requirements.txt ./backend/
RUN pip install --no-cache-dir -r backend/requirements.txt

# Download Spacy model
RUN python -m spacy download en_core_web_sm

# Copy the entire project context (excluding ignored files)
COPY . .

# Expose port
EXPOSE 8000

# Start command
CMD ["uvicorn", "backend.app:app", "--host", "0.0.0.0", "--port", "8000"]
