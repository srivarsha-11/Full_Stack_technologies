# JavaScript Experiment Lab

A browser-based Student Record Explorer that demonstrates JavaScript functions,
arrays, strings, objects and file handling.

## Features
- Add, search and delete student records
- Grades, record count, average and highest mark
- Download records as JSON
- Import a saved JSON file, with validation
- Reset the sample data

## Project files
- `index.html` - page structure
- `style.css` - styling
- `script.js` - application logic
- `README.md` - project description

## How to run
Download the project and open `index.html` in a web browser. No installation is needed.

## Concepts used
- Functions: `getGrade()`, `getAverage()`, `getHighest()`, `renderRecords()`
- Arrays: `push()`, `forEach()`, `filter()`, `reduce()`, `map()`
- Strings: `trim()`, `toLowerCase()`, `includes()`
- Objects: each student has `id`, `name`, `subject` and `mark`
- File handling: File API, `JSON.parse()`, `JSON.stringify()`, `Blob`