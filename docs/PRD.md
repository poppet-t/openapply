# JobTailor AI – Product Requirements Document (PRD)

## Overview and Vision
JobTailor AI is an **AI‑powered job‑search assistant** that tailors job applications to individual job postings. The product should be built **LinkedIn‑first**: LinkedIn is the primary source for job discovery, job ingestion, profile import, recruiter context, and first-pass application workflow. Other job boards and company career pages should be added later as secondary sources. The platform is designed to help job seekers quickly identify legitimate openings, optimize their résumés for each role, autofill applications, stay on top of new opportunities, and track the status of multiple applications. It leverages natural-language processing (NLP), matching models, and browser automation to remove much of the manual burden of job hunting while improving the quality and timing of applications. The vision is to provide an end-to-end tool that increases the likelihood of landing interviews, reduces wasted effort on ghost jobs, and gives users a competitive edge by applying early with targeted applications.

## Product Strategy: LinkedIn First
The first version of the product should treat LinkedIn as the main operating surface. That means:

* **Primary job ingestion:** Users save, import, and monitor LinkedIn job posts first.
* **Primary profile source:** Users can import their LinkedIn profile, work history, education, skills, and public activity to bootstrap onboarding.
* **Primary application workflow:** The initial autofill and quick-apply experience should focus on LinkedIn Easy Apply-style flows and browser-assisted form filling on LinkedIn before expanding to other sites.
* **Primary tracking layer:** Applications discovered or submitted from LinkedIn should automatically populate the tracker.
* **Secondary expansion path:** Indeed, company career pages, and other boards come after the LinkedIn workflow is stable.

## How to Use the Original Figma UI/UX
Use the existing Figma as the **source of truth for interface structure, visual language, and interaction patterns**, not just as a visual reference. The cleanest way to operationalize it is to convert the design into an implementation system.

### 1. Treat Figma as the design contract
Map every major frame in the file to a product surface:

* Landing page
* Onboarding flow
* Job feed / matched jobs list
* Job detail drawer or page
* CV optimization workspace
* Application tracker / pipeline board
* Settings / alerts / integrations

For each screen, define:

* purpose,
* primary CTA,
* required data,
* empty state,
* loading state,
* error state,
* mobile behavior.

### 2. Extract a design system before coding
From the Figma file, create implementation tokens for:

* colors,
* typography,
* spacing,
* border radius,
* shadows,
* button variants,
* input styles,
* card styles,
* badge styles,
* icon usage.

These should become reusable frontend tokens and components rather than one-off styles copied screen by screen.

### 3. Convert repeated UI blocks into components
Identify repeated patterns in the mockup and implement them once:

* navbar,
* hero section,
* pricing cards,
* feature cards,
* testimonials,
* dashboard cards,
* job list rows,
* score badges,
* ghost-job warning labels,
* application status chips.

### 4. Preserve the UX logic, not only the visuals
The original Figma likely implies a user journey. Keep that flow intact:

* discover product value,
* sign up,
* import LinkedIn profile or resume,
* view matched jobs,
* inspect score and ghost-job risk,
* optimize CV,
* apply,
* track outcome.

### 5. Add product-specific states the marketing mockup may not show
If the shared Figma is a landing page, extend its style into the product dashboard. Use the same visual language for:

* empty job tracker,
* no LinkedIn connection yet,
* no strong matches,
* CV optimization suggestions,
* blocked autofill on unsupported sites,
* ghost-job confidence warnings.

### 6. Build from Figma in two layers
**Layer 1: marketing site**
Use the original Figma almost directly for the landing page.

**Layer 2: application product**
Design the signed-in product to feel like a natural continuation of the landing page by reusing the same tokens, spacing, typography, button language, and illustration style.

### 7. Recommended implementation workflow
1. Audit the Figma and list all screens and reusable components.
2. Extract design tokens into a theme file.
3. Build a component library.
4. Recreate the landing page exactly.
5. Extend the same system into the dashboard and job workflow.
6. Validate spacing, font sizes, and interactions against Figma before shipping.

## Goals and Success Metrics

| Goal | Metric |
|---|---|
| **Improve application efficiency** | Reduce the average time a user spends per application by at least **50 %** by automating form‑filling and résumé tailoring. |
| **Increase interview conversion** | Users achieve **30 % higher interview rates** by applying to roles where their profiles show a strong match score. |
| **Detect and avoid ghost jobs** | Flag at least **80 % of inactive or suspicious job postings**, helping users avoid wasted effort and focus on genuine opportunities. |
| **User satisfaction** | Achieve a **Net Promoter Score (NPS) ≥ 50** and maintain >90 % user retention on the monthly plan. |
| **Notification responsiveness** | Send matched job alerts within **15 minutes** of new postings; measure the share of applications submitted within the first 24 hours. |

## Problem Statement

Job seekers often spend hours filling out online applications and tailoring their résumés, only to never hear back.  Research shows that many job listings are not genuine openings: an analysis of U.S. Bureau of Labor Statistics data found that employers reported **7.4 million job openings in June 2025 but made only 5.2 million hires**, meaning almost **one‑third of postings were never filled**【178886389542627†L84-L89】.  These **“ghost jobs”** are postings for roles employers don’t intend to fill immediately【178886389542627†L84-L89】, often used to gauge the talent market or build candidate pipelines【178886389542627†L111-L118】.  They contribute to application burnout and skewed market data【178886389542627†L50-L59】.  Meanwhile, AI‑powered tools have emerged to optimize résumés, tailor applications and streamline the job search.  They provide time‑saving benefits, personalized job matching and improved applicant‑tracking‑system (ATS) compatibility【252176069554700†L83-L92】【252176069554700†L164-L172】, yet there is no unified platform that combines these features with ghost‑job detection and one‑click application.

## Target Users

* **Early‑career professionals and recent graduates** seeking their first roles.
* **Experienced professionals** exploring new opportunities or pivoting careers.
* **Career changers or laid‑off employees** needing to apply to many jobs quickly.
* **Freelancers and contractors** who frequently search for project‑based work.

Users are assumed to have digital literacy, access to the internet and permission to install browser extensions.  They may be located across multiple time zones, though this document uses the user’s timezone (Asia/Singapore) for dates and development planning.

## Assumptions and Dependencies

* Browser automation, extension hooks, or approved integrations are available to pull job data from LinkedIn first, then later from Indeed and company career pages.
* Users will upload or import their résumés and should also be able to import their LinkedIn profiles for onboarding, profile enrichment, and application autofill.
* The system complies with data‑privacy regulations (GDPR, PDPA in Singapore) and secures personal information at rest and in transit.
* Partnerships or terms of service with job boards allow automated form‑filling; otherwise, user confirmation is required before submission.
* The design will be based on the provided Figma mock‑ups (not reproduced here), ensuring brand consistency and responsive layout.

## Feature Requirements

### 1 – Ghost Job Detection

**Description:** The system will analyze job postings to flag those likely to be “ghost jobs.”  Ghost jobs are postings for roles employers don’t intend to fill immediately; they exist to gauge the talent market, build candidate pipelines or give the impression of growth【178886389542627†L84-L89】【178886389542627†L111-L118】.  Thirty percent of job postings never result in a hire【178886389542627†L84-L89】, so detecting them can save users time.

**Key Indicators (rules‐based + AI):**

* **Posting age & re‑posting history:** Jobs posted more than a month ago or repeatedly reposted may already be filled【178886389542627†L200-L213】.
* **Vague descriptions or evergreen roles:** Generic titles (“sales,” “customer service”) and non‑specific requirements may signal pipeline building【178886389542627†L217-L221】.
* **Lack of salary or location details:** Real openings often include concrete information like pay range and start date【652306461471117†L97-L100】.
* **Employer engagement signals:** Absence of recruiter contact or updates for weeks after posting suggests inactivity【652306461471117†L55-L83】.
* **Cross‑site inconsistencies:** If the posting doesn’t appear on the company’s own website, it may be outdated【178886389542627†L200-L205】.

**User Stories:**

* *As a job seeker, I want to know whether a job posting is likely inactive so that I don’t waste time on applications that will never be reviewed.*
* *As a user, I want the tool to explain why a job was flagged (e.g., posting is 90 days old) so that I can make an informed decision.*

**Acceptance Criteria:**

* The system displays a warning label and explanation next to flagged listings.
* Users can view metrics such as posting age, re‑posting count, presence on company site and recruiter activity.
* False positives are minimized (<10 % of genuine jobs flagged incorrectly), with a feedback mechanism for users to mark false flags.

**Non‑Functional Requirements:**

* **Accuracy:** Maintain >80 % precision in identifying ghost jobs over a test set.
* **Transparency:** Provide rationale for flags; allow users to override.
* **Privacy:** Do not scrape or display sensitive employer information beyond public data.

### 2 – Job Matching Score

**Description:** Provide a **match score** between the user’s profile and each job description.  AI candidate‑matching platforms use machine learning and NLP to analyze résumés and job descriptions, generating compatibility scores that evaluate skills, experience and workplace fit【617483355703281†L126-L140】.  These systems process thousands of applications quickly, improving accuracy and fairness【617483355703281†L135-L140】.

**Functionality:**

* **Resume parsing:** Extract structured data (skills, work history, education) from the user’s résumé.
* **Keyword and semantic analysis:** Compare user skills to job requirements using NLP, considering synonyms and context (e.g., “front‑end engineer” vs. “JavaScript developer”)【617483355703281†L163-L168】.
* **Scoring algorithm:** Weight factors such as must‑have skills, years of experience, cultural alignment and growth potential to produce a score out of 100.  Use machine‑learning models trained on successful placements to improve recommendations【617483355703281†L170-L177】.
* **Skill gap analysis:** Highlight missing qualifications and suggest courses or certifications.
* **Bias mitigation:** Implement blind résumé screening and fairness checks to reduce unconscious bias【617483355703281†L126-L140】.

**User Stories:**

* *As a user, I want to know how well my résumé matches a job so that I can prioritize applications where I have a strong chance.*
* *As a user, I want to see which specific skills or experiences improve my score.*

**Acceptance Criteria:**

* A match score is calculated for every saved job, with a breakdown of matched and missing keywords/skills.
* Users can adjust weighting (e.g., emphasize leadership vs. technical skills).
* The algorithm updates scores when users edit their résumé or add new skills.

**Non‑Functional Requirements:**

* **Performance:** Generate match scores within 2 seconds for typical job descriptions (~1,000 words).
* **Explainability:** Provide transparent factors contributing to the score (no “black box”).
* **Scalability:** Support concurrent scoring for thousands of jobs and users.

### 3 – New Job Alerts & Notifications

**Description:** Notify users about new **LinkedIn** job listings that meet their criteria and have high match scores, enabling them to apply early. AI job-search tools deliver efficiency and personalization, uncovering opportunities that candidates might miss【252176069554700†L203-L212】. Applying early can improve chances of being considered. In v1, LinkedIn should be the default monitored source; other boards are additive.

**Functionality:**

* **Real‑time scanning:** Monitor multiple job boards and company career pages for new postings that match user profiles.
* **Custom filters:** Allow users to set preferences (job title, location, salary range, remote/on‑site, company size).
* **Prioritization:** Sort alerts by match score and recency; highlight postings that may expire soon.
* **Delivery channels:** Provide push notifications, email summaries or in‑app alerts.

**User Stories:**

* *As a user, I want to be alerted when relevant roles become available so that I can be among the first applicants.*
* *As a user, I want to control the frequency and channel of notifications.*

**Acceptance Criteria:**

* New job alerts are delivered within 15 minutes of detection (dependent on job board feeds).
* Users can manage alert settings and opt out at any time.
* Each alert shows the job title, company, match score, posting date and quick‑apply button.

**Non‑Functional Requirements:**

* **Reliability:** >99 % uptime for notification service.
* **Latency:** Average notification delay ≤ 15 minutes.
* **Personalization:** Alerts reflect user‑specified preferences and match scores.

### 4 – One‑Click Apply (Auto‑Fill Applications)

**Description:** Enable users to **apply with one click** by automatically filling out application forms, starting with LinkedIn as the primary supported surface. AI-powered autofill tools populate job applications with precision and speed; they even generate tailored responses to open-ended questions【38393338790105†L50-L98】. This reduces repetitive data entry and allows users to apply to more jobs faster【38393338790105†L50-L64】.

**Functionality:**

* **Browser extension integration:** Provide a Chrome/Edge extension that detects LinkedIn application flows first, then expands to other job boards and company sites.
* **Data import:** Populate forms using user’s stored information (work history, education, contact details) and relevant data from the résumé.
* **AI‑generated answers:** For open‑ended questions (e.g., “Why do you want this role?”), generate a draft response tailored to the job description; users can edit before submission【38393338790105†L92-L98】.
* **Submission flow:** Offer a confirmation dialog summarizing the filled application; require user approval before final submission to comply with job board policies.

**User Stories:**

* *As a user, I want to autofill repetitive fields to save time.*
* *As a user, I want AI to draft responses to application questions so that I can focus on customizing important details.*
* *As a user, I need a final review step to ensure accuracy before submitting.*

**Acceptance Criteria:**

* The extension reliably detects standard application fields and populates them correctly.
* AI‑generated answers are relevant, coherent and editable by the user.
* Users can disable autofill for specific sites or fields.

**Non‑Functional Requirements:**

* **Security:** Sensitive personal data (e.g., address, phone, work history) is encrypted and never submitted without user confirmation.
* **Compliance:** Adhere to job board terms of service; avoid automated submissions where prohibited.
* **Usability:** The autofill process should reduce application time by ≥ 50 % and require no more than two clicks after review.

### 5 – CV/Résumé Optimization to Match Job Descriptions

**Description:** Provide AI tools that analyze a job description, identify essential keywords and adjust the user’s résumé accordingly.  AI resume optimization helps candidates structure and format their résumés, highlight accomplishments, and insert relevant keywords without “keyword stuffing.”  It makes résumés ATS‑friendly and personalized【439581144250854†L61-L99】.  AI tools also provide feedback on common mistakes【439581144250854†L90-L92】 and ensure balanced keyword usage【439581144250854†L104-L135】.

**Functionality:**

* **Keyword extraction:** Parse job descriptions to identify hard and soft skills; recommend inclusion of high‑frequency and industry‑specific keywords【439581144250854†L127-L135】.
* **Résumé editing:** Suggest sections to add or remove, reorder experiences, and quantify achievements.  Provide a rewrite tool for bullet points.
* **ATS formatting:** Ensure the résumé conforms to ATS‑friendly layouts (e.g., no complex tables or images)【439581144250854†L101-L112】.
* **Personal branding:** Tailor the summary statement to align with company values and culture【439581144250854†L90-L95】.
* **Version control:** Maintain multiple résumé versions for different roles; track changes and improvements.

**User Stories:**

* *As a user, I want AI to suggest improvements to my résumé so that it aligns with each job posting and passes ATS filters.*
* *As a user, I want to create multiple tailored versions of my résumé and know which performs better.*

**Acceptance Criteria:**

* The tool generates a match report comparing the user’s résumé to the job description, highlighting missing keywords and offering edits.
* Users can accept or reject individual suggestions; the system tracks accepted changes.
* The formatted résumé passes standard ATS checks (no parsing errors) and is exportable in PDF and DOCX formats.

**Non‑Functional Requirements:**

* **Localization:** Support different resume formats (chronological, functional) and local conventions (e.g., including photo in some regions).
* **Performance:** Generate optimized résumé suggestions within 5 seconds.
* **Security:** The résumé content is processed locally or on secure servers; no data is shared with third parties without consent.

### 6 – Job Application Tracking

While not explicitly listed in the initial requirements, an application tracker is critical for organizing the job search and is implied by the user’s need to “keep track of the ongoing applications.”  Job trackers allow users to bookmark roles, manage pipeline stages, view job description insights, and maintain follow‑up checklists【125662886453349†L50-L99】.  They replace spreadsheets with structured workflows and help users stay organized【125662886453349†L84-L86】.

**Functionality:**

* **Bookmark & import jobs:** Save LinkedIn postings directly from the browser extension; import job details, recruiter context, and posting URLs. Support other sources later.
* **Pipeline stages:** Track jobs through stages (saved, applied, interviewing, offer) and customize stages.
* **Checklists & reminders:** Generate checklists for each application (resume tailored, cover letter sent, follow‑up) and send reminders.
* **Contact management:** Store recruiter and hiring manager contact information for each job【125662886453349†L128-L136】.
* **Insights dashboard:** Provide high‑level statistics (number of jobs applied, response rate, average match score).  Offer keyword insights to tailor applications further【125662886453349†L94-L99】.

**User Stories:**

* *As a user, I want to view all my job applications and their status in one place.*
* *As a user, I want reminders to follow up with recruiters so that I don’t miss deadlines.*

**Acceptance Criteria:**

* Users can easily add, edit and remove jobs in the tracker.
* Application stages can be customized; progress is visible on a Kanban‑style board.
* Notifications are sent for upcoming tasks (e.g., send thank‑you email after an interview).

## Non‑Functional Requirements (System‑Wide)

* **Scalability:** The platform should support tens of thousands of concurrent users without performance degradation.
* **Security & Privacy:** Encrypt all user data; comply with GDPR, PDPA and other relevant regulations.  Implement role‑based access control and secure third‑party integrations.
* **Interoperability:** Integrate with major job boards, LinkedIn and ATS providers via API or web automation.  Support uploading résumés in multiple formats (DOCX, PDF, LinkedIn import).
* **Accessibility:** Adhere to WCAG 2.1 guidelines; provide keyboard navigation and screen‑reader support.
* **Localization:** Support multiple languages and time zones (defaulting to Asia/Singapore for scheduling notifications).
* **Reliability:** Achieve 99.9 % system uptime; design for graceful degradation when external job board APIs fail.

## MVP Priorities
The MVP should focus on the narrowest workflow that still feels complete:

1. LinkedIn job import and save
2. LinkedIn profile + resume import
3. Job match scoring
4. Ghost-job risk signals on LinkedIn posts
5. CV optimization against a LinkedIn job description
6. Basic application tracker
7. Browser-assisted autofill for LinkedIn-first flows

Do **not** try to support every job board in v1. A strong LinkedIn-first workflow is more valuable than shallow coverage across many platforms.

## Milestones & Phases

| Phase | Features & Deliverables | Timeline* |
|---|---|---|
| **0 – Discovery & Design** | Conduct user interviews, analyze Figma mock‑ups, define technical architecture; begin data‑privacy impact assessment. | April 2026 |
| **1 – MVP (Core Matching & Tracking)** | Implement résumé parsing, match score algorithm, résumé optimization suggestions and basic job tracker (bookmarking, pipeline). | May 2026 |
| **2 – Ghost Job Detection & Alerts** | Build ghost‑job detection heuristics and machine‑learning model; integrate real‑time job scanning and alert notifications. | June 2026 |
| **3 – Auto‑Apply & CV Optimization Enhancements** | Launch browser extension for autofill and AI‑generated responses; expand résumé optimization to include version control and ATS formatting templates. | July 2026 |
| **4 – Refinement & Compliance** | Improve accuracy of ghost‑job detection, tune matching algorithm using user feedback, finalize privacy compliance, expand language support. | August 2026 |

\*Timeline dates are estimates; adjust according to development team capacity and user feedback.

## Risks & Mitigation

| Risk | Impact | Mitigation |
|---|---|---|
| **False positives/negatives in ghost‑job detection** | Users may overlook real jobs or waste time on flagged listings. | Combine rules‑based and machine‑learning models; provide transparency and feedback loop; allow users to mark false flags and retrain the model. |
| **Dependence on external job boards** | API changes or terms of service may limit data access or autofill features. | Use modular connectors; negotiate partnerships; implement fallback scraping with user consent; always request user confirmation before submission. |
| **Algorithmic bias** | Inaccurate match scores may disadvantage certain candidates. | Employ fairness‑aware algorithms, audit datasets for bias, provide explainable AI outputs and allow users to adjust weighting factors. |
| **Data privacy concerns** | Users share sensitive personal information and job search data. | Use encryption, strict access controls, anonymize data for analysis, and comply with regional data‑protection regulations. |
| **Legal compliance** | Automated submissions may violate job board rules or recruitment laws. | Provide manual confirmation, log user actions, and consult legal experts; allow users to opt out of automation. |
| **User adoption & learning curve** | Users may find AI suggestions intrusive or difficult to use. | Offer clear onboarding, tutorials, tooltips and the ability to toggle AI assistance on/off; gather feedback to improve usability. |

## Future Considerations

* **Deeper LinkedIn integration:** Expand beyond profile import into saved jobs, recruiter messaging support, company-follow signals, and richer application history sync.
* **Integration with ATS providers:** Export to applicant tracking systems via standardized formats where feasible.
* **AI Interview Preparation:** Provide practice questions and interview feedback via AI; integrate with scheduling tools.
* **Salary Insights & Negotiation Coaching:** Suggest salary ranges based on role, location and user experience; offer negotiation tips.
* **Advanced Analytics:** Use anonymized data to recommend high‑growth industries or roles and help users plan career pivots.

---

**Illustration:** The accompanying graphic (included in the final response) depicts a user working on a laptop with AI icons representing ghost‑job detection, match scoring, notifications, one‑click apply and résumé optimization.  The friendly blue mascot (a tiny fish) reflects the playful branding of the tool while emphasizing clarity and professionalism.

