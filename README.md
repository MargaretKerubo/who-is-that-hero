# 🦹 Superhero Intelligence Database

An interactive web application built with **vanilla JavaScript**, **HTML**, and **CSS** that allows villains to analyze and expose the world’s so-called superheroes.

This project fetches real superhero data and presents it in a **sortable**, **searchable**, and **paginated** table — no frameworks, no libraries, just pure JavaScript.

---

## 🎯 Learning Objectives

By completing this project, we demonstrate our ability to:

- Fetch and handle JSON data asynchronously using the Fetch API
- Dynamically create and update the DOM
- Implement client-side sorting, searching, and pagination
- Work with nested data structures and mixed data types
- Build efficient, responsive interfaces using vanilla JavaScript

---

## 🧪 Data Source

All superhero data is retrieved from the public Superhero API:

https://rawcdn.githack.com/akabab/superhero-api/0.2.0/api/all.json

---

## 🧱 Project Structure
```
superhero-sortable/
├── index.html
├── style.css
├── script.js
├── js/
│ ├── fetchData.js
│ ├── renderTable.js
│ ├── sort.js
│ ├── search.js
│ ├── pagination.js
│ └── utils.js
├── assets/
└── README.md
```
---

## 📊 Displayed Data Fields

The table displays the following superhero attributes:

- Icon
- Name
- Full Name
- Powerstats (intelligence, strength, speed, durability, power, combat)
- Race
- Gender
- Height
- Weight
- Place of Birth
- Alignment

---

## 🔀 Features

### Sorting
- Click any column header to sort
- First click sorts ascending
- Second click sorts descending
- Numeric values inside strings are sorted correctly
- Missing values always appear last

### Search
- Live search by hero name
- Case-insensitive
- Updates results instantly

### Pagination
- Page size options: 10, 20, 50, 100, All
- Default page size: 20
- Pagination resets on search or sort

---

## 🎨 UI & UX

- Clean, readable table layout
- Dark “villain-themed” styling
- Responsive design for different screen sizes

---

## 🚀 Bonus Features (Optional)

- Advanced search operators
- Field-specific searching
- Detailed hero profile view
- URL state persistence

---

## 👥 Team Workflow

This project is built collaboratively using GitHub Issues and Pull Requests.

- Each feature is tracked as a GitHub Issue
- Work is reviewed by at least one teammate
- Pull requests reference related issues

Example:

---

## 🛠 How to Run the Project

1. Clone the repository
2. Open `index.html` in your browser  
   *(No build tools or servers required)*

---

## ⚠️ Constraints

- No frameworks or external libraries allowed
- All functionality implemented with vanilla JavaScript
- Must be performant with large datasets

---

## 🦹 Final Note

This interface exists for one purpose only —  
**to analyze and expose superheroes from a villain’s perspective.**

Proceed with caution.