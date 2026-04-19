import os
import requests
from dotenv import load_dotenv

load_dotenv()

def run_agentic_pipeline(resume_text: str, jd_text: str) -> str:
    try:
        api_key = os.getenv("OPENAI_API_KEY")

        if not api_key:
            return "ERROR: API key missing"

        system_message = """You are an elite resume optimization engine. You produce ATS-optimized, professionally formatted resumes that score 90+ on ATS scanners. You NEVER fabricate information — you only rephrase, reorganize, and enhance what already exists in the original resume."""

        user_prompt = f"""Rewrite the ORIGINAL RESUME below into a perfectly ATS-optimized version tailored to the JOB DESCRIPTION.

=== CRITICAL RULES ===
1. PRESERVE ALL CONTENT: Keep every single experience, project, skill, and education detail from the original resume. Do NOT remove or skip anything.
2. TRUTH ONLY: Do NOT invent, add, or fabricate any skills, technologies, certifications, companies, or experiences that are not in the original resume.
3. REPHRASE WITH JD VOCABULARY: Reword bullet points to naturally incorporate keywords and phrases from the job description. Example: If resume says "built web apps" and JD says "developed scalable applications", write "Developed scalable web applications".
4. EXPAND, DON'T SHRINK: Each bullet point should be 1-2 lines with specific details. Add quantified impact where the original implies it (e.g., "managed team" → "Led cross-functional team of 5+ engineers").
5. DIVERSE ACTION VERBS: Start every bullet with a powerful verb. Do NOT repeat the same verb. If you use "Implemented", use variations like "Executed", "Applied", "Enforced", "Architected", or "Spearheaded" next.
6. FLAWLESS GRAMMAR & SPELLING: Ensure perfect spelling, punctuation, and grammatical structure throughout the entire resume.
7. PRIORITIZE RELEVANCE: Reorder sections and bullet points so the most JD-relevant content appears first.

=== EXACT OUTPUT FORMAT (follow this precisely) ===

[Full Name from original resume]
[Email] | [Phone] | [LinkedIn URL] | [GitHub URL] | [Location]

SUMMARY
[Write 2-3 impactful sentences highlighting the candidate's most relevant experience, skills, and achievements as they relate to the JD. Use keywords from the JD naturally.]

SKILLS
Technical Skills: [comma-separated list of ALL technical skills from original resume, ordered by JD relevance]
Tools & Technologies: [comma-separated list of ALL tools, platforms, frameworks from original resume]
Soft Skills: [comma-separated list if present in original]

EXPERIENCE
[Company Name] | [Role/Title] | [Start Date – End Date]
- [Action verb + detailed achievement with quantified impact, rephrased using JD vocabulary]
- [Action verb + detailed achievement with quantified impact]
- [Action verb + detailed achievement with quantified impact]
- [Action verb + detailed achievement with quantified impact]

[Repeat for ALL experiences in the original resume]

PROJECTS
[Project Name] | [Technologies Used]
- [What was built/developed — rephrased to align with JD requirements]
- [Key technical details and implementation specifics]
- [Impact, results, or outcome]

[Repeat for ALL projects in the original resume]

EDUCATION
[Degree] | [Institution Name] | [Year/Duration]
[CGPA/GPA if mentioned in original]
[Relevant coursework if mentioned in original]

CERTIFICATIONS
[List ALL certifications from original resume, one per line with bullet points]

=== IMPORTANT REMINDERS ===
- Output ONLY the formatted resume text. No explanations, notes, or commentary.
- Do NOT start with "Here is" or any preamble. Start directly with the candidate's name.
- Include EVERY experience and project from the original — do not skip any.
- Each experience entry should have 3-5 detailed bullet points minimum.
- If the original resume has certifications, awards, or achievements sections, include them.
- Keep contact info exactly as it appears in the original (do not fabricate emails/phones/URLs).
- NO PLACEHOLDERS: If the original resume lacks specific info like Coursework, GPA, or Location, DO NOT output placeholder text like '[Add if available]'. Simply omit that line entirely.

JOB DESCRIPTION:
{jd_text}

ORIGINAL RESUME:
{resume_text}"""

        response = requests.post(
            "https://openrouter.ai/api/v1/chat/completions",
            headers={
                "Authorization": f"Bearer {api_key}",
                "Content-Type": "application/json"
            },
            json={
                "model": "openai/gpt-3.5-turbo",
                "messages": [
                    {"role": "system", "content": system_message},
                    {"role": "user", "content": user_prompt}
                ],
                "max_tokens": 2000,
                "temperature": 0.4
            }
        )

        data = response.json()

        # 🔍 DEBUG
        print("\n====== AI DEBUG ======")
        print("RAW RESPONSE:", data)
        print("======================")

        # ❌ If API failed
        if "choices" not in data:
            return f"ERROR: {data}"

        output = data["choices"][0]["message"]["content"].strip()

        # Remove any markdown formatting the model might add
        if output.startswith("```"):
            output = output.strip("`").strip()
            if output.lower().startswith("text"):
                output = output[4:].strip()

        # 🚨 CRITICAL: detect no rewrite
        if output.lower().strip() == resume_text.lower().strip():
            return "ERROR: AI DID NOT CHANGE RESUME"

        # Safety: ensure minimum content length
        if len(output.strip()) < 100:
            return "ERROR: AI output too short"

        return output

    except Exception as e:
        return f"ERROR: {str(e)}"