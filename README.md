# Mood Tracker – Detailed README

## Project Overview

This is a simple but powerful Mood Tracker web application built using HTML, CSS, and JavaScript. The user can:

* Select their mood using emoji buttons
* Add an optional note
* Save the mood entry
* View all past entries
* Delete any entry
* Automatically store data in localStorage so entries are not lost after refresh

This project demonstrates real-world front‑end development concepts such as DOM manipulation, event handling, localStorage usage, dynamic UI updates, and modern CSS effects.

---

## Features of the Project

1. Mood selection using emoji buttons
2. Add an optional note for the day
3. Save mood entries with date and time
4. Data stored in localStorage
5. Past entries displayed dynamically
6. Delete specific entries
7. Show a message when no entries exist
8. Disable the "Log my mood" button until a mood is selected
9. Visual feedback when a mood is selected
10. Smooth UI animations using CSS transform and transition

---

## Important Concepts Used (Very Important for Interviews)

### JavaScript Concepts

* Event Listeners
* DOM Selection (querySelector / querySelectorAll)
* ClassList (add, remove)
* Objects in JavaScript
* Arrays and Array Methods (unshift, filter)
* localStorage
* JSON.stringify and JSON.parse
* Date Object
* Dynamic Element Creation (createElement)
* Function Reusability
* Conditional Rendering
* Button Disable / Enable Logic
* Dynamic UI Updates

### CSS Concepts

* transform
* transition
* :hover pseudo‑class
* :disabled pseudo‑class
* textarea styling
* ::placeholder pseudo‑element
* Removing textarea resize option
* Flexbox layout (body centered layout)
* Box shadow
* Rounded UI (border‑radius)

---

## Folder Structure

index.html
style.css
script.js

---

## How the Project Works (Flow of the App)

Step 1: User selects a mood emoji
Step 2: The selected emoji gets highlighted
Step 3: "Log my mood" button becomes enabled
Step 4: User adds a note (optional)
Step 5: User clicks "Log my mood"
Step 6: Mood + note + date are saved in localStorage
Step 7: Entry is shown instantly in the Past Entries section
Step 8: User can delete any entry
Step 9: If no entries exist, a message is displayed

---

## Deep Explanation of JavaScript Code

### 1. Mood Data Object

```
const moodData = {
    rad:{emoji:'🤩',label:'Rad'},
    good:{emoji:'😊',label:'Good'},
    meh:{emoji:'😐',label:'Meh'},
    bad:{emoji:'😞',label:'Bad'},
    awful:{emoji:'😩',label:'Awful'},
}
```

Concept used:

* JavaScript Object
* Key‑value pairs
* Reusable data structure

Why we used it:
Instead of writing emoji and label again and again, we stored them in one object. When a button is clicked, we just use the key (rad/good/meh/bad/awful) to get the emoji and label.

This makes the code cleaner and easier to maintain.

---

### 2. Selecting All Emoji Buttons

```
document.querySelectorAll(".emoj-btn").forEach((btn)=>{
    btn.classList.remove('selected');
    btn.addEventListener("click",selectMood);
});
```

Concept used:

* querySelectorAll
* forEach loop
* Event Listener
* classList.remove

What this does:
This code selects all emoji buttons and attaches the same function (selectMood) to each button.

Why important for interviews:
This shows you understand how to handle multiple elements using one function.

---

### 3. selectMood Function (Very Important)

This is the main logic that controls mood selection.

```
function selectMood(){
    document.querySelectorAll(".emoj-btn").forEach((btn)=>{
        btn.classList.remove('selected');
    })

    this.classList.add('selected');

    let key = this.classList[1];

    let id = Date.now();

    obj = {
        id:id,
        emoji:moodData[key].emoji,
        label:moodData[key].label
    }

    document.querySelector('.log-btn').disabled = false;
}
```

Concepts used inside this function:

* Removing classes dynamically
* Adding classes dynamically
* "this" keyword in event listeners
* Accessing classList
* Object creation
* Date.now()
* Button enable/disable

---

### How the Selected Button Feature Works

Problem we solved:
Only one emoji should stay selected at a time.

How we solved it:

Step 1: Remove "selected" class from ALL buttons
Step 2: Add "selected" class only to the clicked button

```
document.querySelectorAll(".emoj-btn").forEach((btn)=>{
    btn.classList.remove('selected');
})

this.classList.add('selected');
```

Result:
If the user clicks another emoji:

* Previous emoji becomes normal
* New emoji becomes selected

This is a very important UI concept called:
"Single selection behaviour"

---

### 4. Creating the Mood Object

```
obj = {
    id:id,
    emoji:moodData[key].emoji,
    label:moodData[key].label
}
```

Concept used:

* Dynamic object creation

Why we used id:
We need a unique id to delete entries later.

```
let id = Date.now();
```

Date.now() generates a unique number based on time.

---

### 5. selectLog Function (Saving the Entry)

```
function selectLog(){
    if(!obj){
        alert("please select mood first");
        return;
    }

    let note=document.querySelector("#note").value;

    let date = new Date().toLocaleString('en-US',{
        weekday:'short',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'
    });

    obj.date=date;
    obj.note=note;

    saveToLocalStorage(obj);

    obj=null;

    document.querySelector("#note").value="";

    document.querySelectorAll(".emoj-btn").forEach((btn)=>{
        btn.classList.remove('selected');
    })

    document.querySelector('.log-btn').disabled = true;

    showEntries();
}
```

Concepts used:

* Input value reading
* Date Object
* toLocaleString()
* Object modification
* Function calling
* Resetting form data
* Conditional logic

---

### Date Object Concept (Interview Important)

```
let date = new Date().toLocaleString('en-US',{
    weekday:'short',month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'
});
```

What this does:
It creates a date like:
Fri, Mar 20, 5:20 PM

This shows you know how to format dates in JavaScript.

---

### 6. Saving Data in localStorage

```
function saveToLocalStorage(obj){
    let entries = JSON.parse(localStorage.getItem('entryData'))||[];
    entries.unshift(obj);
    localStorage.setItem('entryData',JSON.stringify(entries));
}
```

Concepts used:

* localStorage
* JSON.parse
* JSON.stringify
* Array unshift

Why unshift?
New entries appear at the top.

---

### 7. showEntries Function (Dynamic UI Rendering)

This function displays all saved entries.

Concepts used:

* Reading from localStorage
* Creating elements dynamically
* Appending elements
* Looping through arrays
* Conditional rendering

---

### How "No Entries Yet" Message Works

```
let entries = JSON.parse(localStorage.getItem('entryData'));

if(entries===null){
    document.querySelector(".ending").style.display="initial";
    document.querySelector(".entryDisplay").innerHTML = "";
    return;
}
```

Explanation:
When there is no data in localStorage, entries will be null.

So we show the message:
"No entries yet - log your first mood above!"

---

### 8. deleteEntry Function

```
function deleteEntry(id){
    let entries = JSON.parse(localStorage.getItem('entryData'));
    let newEntries = entries.filter((entry)=>entry.id!==id);

    if(newEntries.length!==0){
        localStorage.setItem("entryData", JSON.stringify(newEntries));
    }else {
        localStorage.removeItem("entryData");
    }

    showEntries();
}
```

Concepts used:

* Array filter
* Unique id usage
* Removing specific data from localStorage
* Conditional logic

---

## New CSS Concepts Used in This Project

### 1. transform

```
.emoj-btn:hover{
    transform:translateY(-5px);
}
```

What it does:
Moves the button slightly upward when hovered.

---

### 2. transition

```
transition: transform 0.2s ease;
```

What it does:
Creates smooth animation when the button moves.

---

### 3. Styling Placeholder Text

```
#note::placeholder{
    color: rgb(206, 199, 199);
}
```

Concept used:
Pseudo‑element (::placeholder)

---

### 4. Removing Slant Lines in Textarea

```
#note{
    resize: none;
}
```

This removes the bottom‑right resize icon in textarea.

---

### 5. Disabled Button Styling

```
.log-btn:disabled {
  background-color: rgb(200, 200, 200);
  color: rgb(150, 150, 150);
  cursor: not-allowed;
}
```

Concept used:
Pseudo‑class (:disabled)

---

## Extra Concepts You Used (Even If You Didn’t Notice)

* Dynamic class switching
* UI state management
* Data persistence
* DOM rendering pattern
* Unique ID generation
* Button state control
* Resetting UI after actions
* Reusable functions

---
<img width="915" height="727" alt="Screenshot 2026-03-24 182547" src="https://github.com/user-attachments/assets/ce3c2c75-7450-4fa4-9018-daa3e724663f" />

<img width="793" height="822" alt="Screenshot 2026-03-24 182624" src="https://github.com/user-attachments/assets/f4f250ba-804d-4663-bb6e-6da9dcd3b29d" />

<img width="774" height="865" alt="Screenshot 2026-03-24 182705" src="https://github.com/user-attachments/assets/9dae3e9d-c3f7-4996-9d63-f369abb2631b" />

<img width="816" height="879" alt="Screenshot 2026-03-24 182720" src="https://github.com/user-attachments/assets/fa9d0165-bf3e-4e96-8398-8952f13469ed" />




