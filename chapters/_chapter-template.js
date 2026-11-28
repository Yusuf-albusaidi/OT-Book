/* =====================================================================
   BLANK CHAPTER TEMPLATE (this file is not loaded by the book).
   To start a chapter by hand: copy it, rename it ch02.js, fill it in,
   then add "chapters/ch02.js" to the files:[...] line in index.html.
   ===================================================================== */
BOOK.add({
id:"ch02",                 // must match the file name, e.g. ch02
n:2,                       // chapter number
title:"PASTE CHAPTER TITLE HERE",
pages:"pp. 16–30",         // page range in the book

// ---------------- SECTIONS (the Read tab) ----------------
sections:[
{
// ---- PHOTO / FIGURE FOR THIS SECTION (optional) ----
// To add a photo: delete the two slashes at the start of the next line, then paste your photo link and caption.
// fig:{src:"img/PASTE-PHOTO-LINK-HERE.jpg", alt:"PASTE SHORT DESCRIPTION HERE", cap:"PASTE CAPTION HERE"},
t:"SECTION TITLE",p:"p. 16",k:[
"Key point 1.",
"Key point 2."
]},
{
// ---- PHOTO / FIGURE FOR THIS SECTION (optional) ----
// fig:{src:"img/PASTE-PHOTO-LINK-HERE.jpg", alt:"PASTE SHORT DESCRIPTION HERE", cap:"PASTE CAPTION HERE"},
t:"NEXT SECTION TITLE",p:"p. 18",k:[
"Key point 1."
]}
],

// ---------------- FLASHCARDS ----------------
cards:[
["Question 1?","Answer 1."],
["Question 2?","Answer 2."]
],

// ---------------- QUIZ ----------------
// a = number of the correct option, counting from 0 (first = 0, second = 1, third = 2)
quiz:[
{q:"Question text?",o:["Option A","Option B","Option C"],a:1,e:"Short explanation shown after answering."}
]});
