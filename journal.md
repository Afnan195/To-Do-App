# Building To-Do App

## June 4th 2026

## Why to use label tag
### For better accessibility. 
### If we use label tag and give the id of the input tag to label for, then if we click on the label focuses on the input.

## How to create element using DOM
const deleteButton = document.createElement("button")
### This creates element button and stores in deleteButton.

## How to add id to that element
deleteButton.id("delete-btn")

## How to add functionality to the element created 
deleteButton.addEventListener("click", function(){
    // add logic
})