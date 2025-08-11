# Overview

As part of my development efforts, I created this web app to practice development. The web app is the website for the Main Street Committee of Gonzales, TX. The site's ultimate purpose is to help users navigate the committee's events and learn about Main Street businesses. Committee members can also log in and add events and businesses. My goal with this app is to become more fluent in JavaScript and better understand web app technologies, especially React and Node.js.

Now, the web app is a React-based interactive event listing platform for the Main Street Committee in Gonzales, TX. It allows users to browse upcoming events, filter them by category, and view detailed information for each event. The app includes multiple pages such as the homepage spotlight, event listing, event detail pages, and a placeholder for under-development features.

To start the test server, run npm start in the project directory. This launches the React development server locally. Then navigate to http://localhost:3000 (or similar) to go to the homepage.

[Software Demo Video](https://youtu.be/wRYY1RdKkFQ?si=26LbA4J6ORV9N4IK)

# Web Pages

- Homepage (/): features an Event Spotlight component that highlights featured events with image and description.

- Events Listing page (/events): shows a full list of upcoming events with a category filter.

- Event Detail page (/events/:id): displays detailed information for a selected event, including title, image, category, and contact details. 

- Placeholder page (/placeholder): informs users that some parts of the website are still under development, with a button to return to the homepage.

# Development Environment

- React (JavaScript library for building user interfaces).
- React Router is used for client-side routing and navigation between pages.
- The app runs on Node.js environment with the React development server (create-react-app tooling).
- Code is written JavaScript.

# Useful Websites

* [W3Schools React Tutorial](https://www.w3schools.com/REACT/DEFAULT.ASP)
* [Quick Start to React](https://react.dev/learn)
* [React Tutorial App](https://react-tutorial.app/)
* [React Router](https://reactrouter.com/start/modes#declarative)

# Future Work

* Integrate a backend database
* Add user authentication and event submission capabilities
* Enhance filtering options and add search functionality for events