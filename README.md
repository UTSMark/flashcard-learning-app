Flashcard Learning App


Project Overview
This project is a single-page Flashcard Learning App that helps users practise and revise concepts using interactive question–answer flashcards. The website allows users to create, view, edit, and delete flashcards without reloading the page, providing a smooth learning experience. The app focuses on simple, intuitive interactions while demonstrating full CRUD functionality with a persistent database.

Problem Statement
Many study tools rely on static content or require unnecessary navigation between pages, which interrupts focus. This application addresses that problem by providing a lightweight, single-page interface where users can actively engage with flashcards, quickly update content, and maintain persisted study data without breaking their workflow.

Technical Stack Illustration
The application follows a standard full-stack web architecture:
[ React Frontend ]
        |
        |  HTTP requests (fetch API, JSON)
        v
[ Node.js + Express Backend ]
        |
        |  CRUD operations
        v
[ MongoDB Atlas (Cloud Database) ]



Frontend:
Built with React and JavaScript. The interface updates dynamically using React state without full page reloads. Inline CSS is used for layout, colour differentiation (front/back cards), and interaction feedback such as card flipping.


Routing & Data Flow:
The app behaves as a single-page application. User actions (add, edit, delete, reveal answer) trigger fetch requests to the backend API, which returns updated data used to re-render the UI.


Backend:
Node.js with Express.js handles API routes for creating, reading, updating, and deleting flashcards. The backend provides API routes that allow the frontend to create, read, update and delete flashcards stored in the database.  


Database:
MongoDB Atlas is used for persistent storage. Flashcards are stored as documents and retrieved on page load. A default example flashcard is ensured on server startup.


Deployment:
The application runs locally for development, using a cloud-hosted MongoDB database. No public deployment was required for this assignment.


Features

Create new flashcards with a question and answer
View flashcards dynamically from the database
Click a card to reveal or hide the answer
Edit existing flashcards and save changes
Delete flashcards from the database
Persistent data storage using MongoDB
Clean empty state when no flashcards exist
Smooth card flip animation for visual feedback
Single-page application behaviour with no page reloads


Folder Structure
flashcard-app/
│
├─ frontend/
│   └─ src/
│       └─ App.jsx
│
├─ backend/
│   └─ server.js
│
└─ README.md


The frontend folder contains the React application responsible for rendering the interface and handling user interactions.
The backend folder contains the Express server, API routes, and MongoDB connection logic.
The README.md file documents the project and explains design and technical decisions.


Challenges and Reflections
One challenge was transitioning from an in-memory data structure to a MongoDB database, which required updating how flashcard IDs were handled throughout the app. Another issue involved managing edge cases in the UI, such as preventing crashes when all flashcards were deleted and ensuring that the edit and add flows did not conflict. Debugging update behaviour highlighted the importance of consistent backend responses when synchronising frontend state. Overall, the project reinforced the importance of clear data flow and careful coordination between frontend and backend logic in single-page applications.