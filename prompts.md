# Prompts I Used — Cover Letter Generator (Sprint 4)

These are the prompts I tested with the Google Gemini API while building this project. The app builds Prompt 1 automatically from the form data. Prompts 2 and 3 are variations I tried to improve the output.

---

## Prompt 1 — Main prompt used in the app

**Purpose:** Formal tone for a tech company — this is the prompt the app sends when the user clicks "Generate Cover Letter".

**Exact prompt text:**

> Write a professional cover letter for the job below.
>
> Name: Suman Kumar Paswan
> Job Title: Frontend Developer Intern
> Company Name: ABC Technologies
> Skills: HTML, CSS, JavaScript, Git, GitHub
>
> Job Description:
> We are looking for a Frontend Developer Intern who knows HTML, CSS and JavaScript. The intern will help build responsive web pages, fix UI bugs and work with the design team. Knowledge of Git is a plus.
>
> The letter should be formal, about 250 to 300 words, and should connect the person's skills with the job description. Write it in first person and sign it with the person's name. Give only the cover letter text, nothing else.

**AI's response / output quality:** The letter came out in a proper formal format with my name and the company name in the right places. It picked up my JavaScript and Git skills and connected them with the points in the job description. Length was close to what I asked. This is the best prompt of the three, so I kept it in the app.

---

## Prompt 2 — Short and simple prompt (first try)

**Purpose:** To see what happens with a very small prompt, before I improved it.

**Exact prompt text:**

> Write a cover letter for Suman Kumar Paswan for a Frontend Developer job at ABC Technologies. Skills: HTML, CSS, JavaScript.

**AI's response / output quality:** The output was too generic. It did not use the job description at all, so the letter could fit any company. It also added extra lines before the letter like "Here is your cover letter". This test taught me that the prompt must include the full job description and clear instructions about format and length.

---

## Prompt 3 — Fresher-focused prompt

**Purpose:** A letter that honestly shows a fresher's profile — learning attitude instead of fake experience.

**Exact prompt text:**

> Write a cover letter for a fresher applying for a Frontend Developer Intern position.
>
> Name: Suman Kumar Paswan
> Company Name: ABC Technologies
> Skills: HTML, CSS, JavaScript, Git, GitHub
> Education: B.Sc Data Analytics student
>
> The person has no job experience, so do not invent any past jobs. Focus on the skills, the interest in frontend development and the willingness to learn. Keep the tone confident but honest, around 200 words, and sign it with the person's name.

**AI's response / output quality:** The result was more honest and suitable for an intern application. It talked about learning and projects instead of experience, which sounds more real for a student. I may use this style later for internship applications.
