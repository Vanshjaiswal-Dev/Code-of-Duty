# AutoAlign: Existing Features

AutoAlign is an AI-powered resume optimization platform designed to bypass ATS (Applicant Tracking System) filters and deliver highly professional, truth-preserving tailored resumes in seconds. 

Below is a comprehensive list of the features currently live in the product:

## 1. Smart Resume Parsing
* **Drag-and-Drop Upload:** Seamlessly drop PDF resumes into an interactive, 3D-tilting dropzone.
* **100% Private Processing:** Resumes are processed entirely in memory without being permanently stored in any database.
* **Text Extraction Engine:** Uses `PyMuPDF` to intelligently extract raw text from PDF files while ignoring unreadable formatting artifacts.

## 2. Job Description Analysis
* **Contextual Inputs:** Users can provide the Target Company Name, Job Title, and the full text of the Job Description.
* **Real-time Validation:** Live character counting and validation to ensure the AI receives enough context to generate high-quality optimizations.

## 3. Truth-Preserving AI Tailoring Engine
* **Elite AI Model:** Powered by Gemini 3.1 Pro (via OpenRouter) for highly capable natural language processing.
* **Zero-Hallucination Policy:** The AI is strictly prompt-engineered to **never** invent skills, experiences, or degrees that do not exist in the original resume.
* **Vocabulary Alignment:** Dynamically rewrites bullet points to match the exact vocabulary, verbs, and phrasing used by the employer in the job description.
* **Diverse Action Verbs:** Automatically enforces a high-quality vocabulary by preventing the repetition of verbs (e.g., swapping repeated instances of "Implemented" with "Executed", "Architected", or "Spearheaded").
* **Flawless Grammar:** Enforces perfect punctuation, spelling, and sentence structure across the entire tailored document.

## 4. Advanced ATS Scoring & Keyword Extraction
* **Technical Keyword Matching:** Uses NLP to extract technical nouns, skills, and tools from both the original resume and the job description.
* **Before & After Scoring:** Calculates an exact ATS Match Score (0-100) for the original resume, and recalculates the score for the tailored output, demonstrating the exact "Score Improvement".
* **Missing Skill Identification:** Pinpoints exactly which technical requirements from the JD are missing from the candidate's profile.

## 5. Comprehensive Analysis Report
* **Metrics Dashboard:** A visual breakdown showing the total number of Matched Keywords, Missing Keywords, and the overall Keyword Match Rate.
* **Section Tracking:** Analyzes the resume to ensure all 5 critical ATS sections are present (Summary, Skills, Experience, Projects, Education).
* **Actionable Suggestions:** Provides a generated list of actionable tips (e.g., "Consider adding quantified metrics to your recent role").

## 6. Real-Time Document Preview
* **Side-by-Side Review:** Provides an immediate text-based preview of the newly generated resume.
* **Keyword Highlighting:** Automatically scans the generated resume and highlights matched keywords in orange, allowing users to visually verify ATS alignment instantly.

## 7. ATS-Compliant PDF Generation
* **Single-Page Optimization:** A backend Python PDF engine dynamically calculates font sizing and margins to elegantly fit the tailored content onto a single professional page.
* **LaTeX-Style Formatting:** Outputs a clean, highly professional, minimalist resume layout preferred by top-tier technical recruiters.
* **Intelligent Spacing:** Properly handles hanging indents for bullet points, bolding for technologies, and perfect alignment for dates and locations.

## 8. Premium "5-Star" UI/UX
* **Interactive Neural Background:** Features a highly optimized, custom-built "Cosmic Web" canvas animation. Glowing nodes drift around the screen and dynamically react to the user's mouse via gravity physics, creating a stunning visual experience with near-zero CPU lag.
* **Smooth Scrolling:** Integrated with Lenis for buttery-smooth native scrolling.
* **Micro-interactions:** Framer Motion is utilized throughout the app to provide satisfying, staggered entrance animations, magnetic button hovers, and sleek page transitions.
* **Glassmorphism Aesthetics:** Clean, light-themed frosted glass cards with warm amber and orange brand accents that look incredible for modern SaaS products.

## 9. JD Keyword Heatmap
* **Inline Visual Highlighting:** The full job description text is rendered with color-coded highlights — green badges for keywords your resume matches, red badges for gaps.
* **Coverage Score:** A live percentage shows how much of the JD your tailored resume covers.
* **Legend & Interactivity:** Users can scroll through the JD and visually scan exactly which requirements are met and which are missing.

## 10. Improvement Breakdown Timeline
* **Detailed Transformation Story:** Instead of just showing score numbers, this panel shows exactly what the AI changed — how many bullets were rewritten, how many keywords were injected, how many verbs were upgraded, and how many quantified metrics were added.
* **Animated Progress Bars:** Each improvement category has an animated fill bar showing the ratio of changes made.
* **Word Count Comparison:** Shows the original vs tailored word count side by side.

## 11. Truth Guard Visualizer
* **Zero-Hallucination Proof:** A visual report card that runs 5 real-time checks comparing the original and tailored resumes — detecting fabricated skills, invented companies, fake degrees, phantom certifications, and content removal.
* **Itemized Verdicts:** Each check shows a green checkmark or red warning with specific flagged items.
* **Final Verdict:** A prominent "Safe to Submit" or "Review Recommended" banner at the bottom gives users instant confidence in the AI output.

