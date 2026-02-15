FAQs App

Demo Link : https://faq974.ccbp.tech

Overview:
--This project is a simple React application that displays a list of frequently asked questions. Users can click on a question to toggle the visibility of its answer.

Features

--Displays a list of FAQ questions
--Toggle button to show or hide answers
--Dynamic icon change (plus/minus)
--Component-based structure

Technologies Used

--React (Class Components)
--JavaScript (ES6)
--CSS

Components

Faqs:
Receives faqsList as props
Uses map() to render multiple FaqItem components
Displays the main heading and FAQ list

FaqItem:
Receives faqDetails as props
Manages isOpen state
Toggles answer visibility using setState
Uses conditional rendering to display the answer

Project Structure

src/
 ├── components/
 │    ├── Faqs/
 │    │     ├── index.js
 │    │     └── index.css
 │    ├── FaqItem/
 │    │     ├── index.js
 │    │     └── index.css
 ├── App.js
 └── index.js


How to Run:

Install dependencies:
npm install

Start the server:
npm start