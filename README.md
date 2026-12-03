# AI Cover Letter Generator

A simple web app that generates a professional cover letter for you. You fill in your name, the job title, the company name, your skills and paste the job description — the app sends all of this to the Google Gemini API and shows a ready cover letter. You can copy the letter, download it as a .txt file, and your old letters are saved in a history list.

## How to Run

Just open `index.html` in your browser. No server or installation is needed.

Before generating a letter, open `app.js` and paste your own Gemini API key in the `API_KEY` line at the top. You can get a free key from Google AI Studio (aistudio.google.com).

## Technologies Used

- HTML
- CSS
- JavaScript (no frameworks)
- Google Gemini API (model: gemini-3.5-flash-lite)
- localStorage (for the history feature)

## Features

- Form with Full Name, Job Title, Company Name, Skills and Job Description
- Generate button with a loading state ("Generating...")
- Copy to Clipboard button
- Download as .txt button (saves as cover-letter.txt)
- Character counter for the Job Description box (maximum 1000 characters)
- History of generated letters saved in localStorage — click any item to load it again
- Clear History button

## API Used

Google Gemini API — `POST https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent`

## Challenges Faced

1. **API key issue:** In the beginning my requests were failing with a 401 error and no letter was generated. I checked the Gemini API documentation and found the problem — I had pasted the key with an extra space, and in one try I also used the wrong URL format. I fixed the key line in app.js and used the correct generateContent URL, after which the API started responding.

2. **Reading the response:** The API response is nested deeply (`candidates[0].content.parts[0].text`), so my first code showed "undefined" on the page. I printed the full response JSON to understand its structure and then picked the text from the correct place.

3. **Prompt quality:** My first prompt was only one line, so the letters came out very generic and did not use my skills. I made the prompt detailed — it now sends the name, job title, company, skills and the full job description, and asks for a formal letter of about 250–300 words signed with my name. The output quality became much better after this.
