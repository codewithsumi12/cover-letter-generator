// Cover Letter Generator - Sprint 4
// This app takes user details and a job description and makes a cover
// letter using the Google Gemini API. Simple JavaScript only.

// Paste your own Gemini API key here (get it free from Google AI Studio)
var API_KEY = "AQ.Ab8RN6J5hcpa4HF1qtVQqG_kUMMoz0tW8r1zEd1Yes_iW_DbRg";
var API_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent?key=" + API_KEY;

// take all the elements from the page
var letterForm = document.getElementById("letterForm");
var fullNameInput = document.getElementById("fullName");
var jobTitleInput = document.getElementById("jobTitle");
var companyNameInput = document.getElementById("companyName");
var skillsInput = document.getElementById("skills");
var jobDescriptionInput = document.getElementById("jobDescription");
var generateBtn = document.getElementById("generateBtn");
var letterOutput = document.getElementById("letterOutput");
var errorMessage = document.getElementById("errorMessage");
var copyBtn = document.getElementById("copyBtn");
var downloadBtn = document.getElementById("downloadBtn");
var charCount = document.getElementById("charCount");
var historyList = document.getElementById("historyList");
var clearHistoryBtn = document.getElementById("clearHistoryBtn");

// this function generates the cover letter using the Gemini API
async function generateCoverLetter() {
  var fullName = fullNameInput.value.trim();
  var jobTitle = jobTitleInput.value.trim();
  var companyName = companyNameInput.value.trim();
  var skills = skillsInput.value.trim();
  var jobDescription = jobDescriptionInput.value.trim();

  // if any field is empty, show error and stop
  if (fullName === "" || jobTitle === "" || companyName === "" || skills === "" || jobDescription === "") {
    errorMessage.textContent = "Please fill in all fields before generating.";
    return;
  }
  errorMessage.textContent = "";

  // make the prompt for the API from the user data
  var prompt = "Write a professional cover letter for the job below.\n\n" +
    "Name: " + fullName + "\n" +
    "Job Title: " + jobTitle + "\n" +
    "Company Name: " + companyName + "\n" +
    "Skills: " + skills + "\n\n" +
    "Job Description:\n" + jobDescription + "\n\n" +
    "The letter should be formal, about 250 to 300 words, and should connect the person's skills with the job description. " +
    "Write it in first person and sign it with the person's name. Give only the cover letter text, nothing else.";

  // loading state - disable the button while the letter is generating
  generateBtn.disabled = true;
  generateBtn.textContent = "Generating...";

  try {
    var response = await fetch(API_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      })
    });

    if (response.ok === false) {
      throw new Error("API request failed");
    }

    var data = await response.json();
    var letter = data.candidates[0].content.parts[0].text;

    letterOutput.textContent = letter;
    saveToHistory(letter);
    showHistory();
  } catch (error) {
    errorMessage.textContent = "Failed to generate cover letter. Please try again.";
  }

  generateBtn.disabled = false;
  generateBtn.textContent = "Generate Cover Letter";
}

// when the form is submitted, generate the letter
letterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  generateCoverLetter();
});

// copy the letter to clipboard
copyBtn.addEventListener("click", function () {
  var letter = letterOutput.textContent;
  navigator.clipboard.writeText(letter);
  copyBtn.textContent = "Copied!";
  setTimeout(function () {
    copyBtn.textContent = "Copy to Clipboard";
  }, 2000);
});

// download the letter as a .txt file
downloadBtn.addEventListener("click", function () {
  var letter = letterOutput.textContent;
  var blob = new Blob([letter], { type: "text/plain" });
  var link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "cover-letter.txt";
  link.click();
  URL.revokeObjectURL(link.href);
});

// character counter for the job description box
jobDescriptionInput.addEventListener("input", function () {
  charCount.textContent = jobDescriptionInput.value.length + "/1000 characters";
});

// save one letter in localStorage with the date and time
function saveToHistory(letter) {
  var history = getHistory();
  var item = {
    letter: letter,
    time: new Date().toLocaleString()
  };
  history.unshift(item);
  localStorage.setItem("coverLetters", JSON.stringify(history));
}

// read all saved letters from localStorage
function getHistory() {
  var saved = localStorage.getItem("coverLetters");
  if (saved === null) {
    return [];
  }
  return JSON.parse(saved);
}

// show the saved letters below the generator
function showHistory() {
  var history = getHistory();
  historyList.innerHTML = "";

  if (history.length === 0) {
    historyList.innerHTML = "<li>No cover letters generated yet.</li>";
    return;
  }

  for (var i = 0; i < history.length; i++) {
    var li = document.createElement("li");
    var dateSpan = document.createElement("span");
    dateSpan.className = "history-date";
    dateSpan.textContent = history[i].time;
    li.appendChild(dateSpan);
    li.appendChild(document.createTextNode(history[i].letter.substring(0, 80) + "..."));

    // store the index in the element so the click knows which letter it is
    li.dataset.index = i;
    historyList.appendChild(li);
  }
}

// clicking a history item loads that letter back (event delegation)
historyList.addEventListener("click", function (event) {
  var li = event.target.closest("li");
  if (li === null || li.dataset.index === undefined) {
    return;
  }
  var history = getHistory();
  var item = history[Number(li.dataset.index)];
  if (item) {
    letterOutput.textContent = item.letter;
  }
});

// clear all history
clearHistoryBtn.addEventListener("click", function () {
  localStorage.removeItem("coverLetters");
  showHistory();
});

// show old history when the page opens
showHistory();
