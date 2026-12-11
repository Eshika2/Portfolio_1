export const ME = {
  email: "eshikadissanayake2003@gmail.com",
  github: "https://github.com/Eshika2",
  linkedin: "https://www.linkedin.com/in/eshika-dissanayake-1858b0342/",
  instagram: "https://www.instagram.com/eshikadissanayaka/",
  facebook: "https://www.facebook.com/eshika.dissanayaka",
};

export const CATS = ["Backend", "Full stack", "ML", "Learning"];

// repos = GitHub repo names (public). private:true = no public link.
export const PROJECTS = [
  { name: "Coin Game", cat: "Backend", stack: "Laravel, Node.js, Socket.IO, MySQL",
    text: "A real-time multiplayer game. Dice rolls and turns update live over WebSockets, with matchmaking, winner logic, a reward system and peer-to-peer coin trading with secure transactions." },
  { name: "W Chat App", cat: "Backend", stack: "Laravel, PHP, Socket.io", repos: ["W-Chat-App"],
    text: "A real-time chat app. Laravel handles the API and Socket.io pushes messages to everyone in the room instantly." },
  { name: "BizSuite", cat: "Backend", stack: "Laravel, MySQL",
    text: "ERP and inventory backend for inventory, orders and business management. Stock is tracked per attribute combination (size, colour), and financial reports stay consistent with the data." },
  { name: "MemoLink", cat: "Backend", stack: "Laravel, MySQL",
    text: "Scan a QR code at an event and see its memories. APIs cover photos, reactions, notes and gifts, with OTP sign-in and secure request handling." },
  { name: "Voice Star", cat: "Backend", stack: "Laravel, MySQL",
    text: "Social platform backend: posts, likes, reactions and comments, plus authentication, middleware and one consistent API response format." },
  { name: "iNote", cat: "Backend", stack: "PHP", private: true, repos: ["inote_backend"],
    text: "Backend for a notes app. Private repository." },
  { name: "Hero", cat: "Backend", stack: "PHP", private: true, repos: ["Hero-Backend"],
    text: "A PHP backend project. Private repository." },
  { name: "T20Vision", cat: "ML", stack: "Python, Flask, React, Laravel, Tailwind", repos: ["T20Vision-Backend", "T20Vision-Frontend", "Python-ML-Service"],
    text: "My research project: a cricket analytics system. A Laravel API and React frontend sit on top of a Python ML service that recommends teams and predicts scores and winners from match conditions." },
  { name: "Cricket score predictor", cat: "ML", stack: "Python, Jupyter", repos: ["Cricket-Score-Predictor-1", "Cricket-Score-Predictor-2"],
    text: "Two iterations of notebooks that predict a team's score from the conditions of the match." },
  { name: "Win predictor", cat: "ML", stack: "Python, Jupyter", repos: ["Win-Predictor-1"],
    text: "A model that estimates which side wins a cricket match as it is set up." },
  { name: "Team recommender", cat: "ML", stack: "Python, Jupyter, Reinforcement learning", repos: ["Cricket-Team-Recommendation-Predictor-1", "Cricket-Team-Recommendation-Predictor-2", "Cricket-Team-Recommendation-RL-1", "Cricket-Team-Recommendation-RL-2"],
    text: "Suggests the best team for the conditions. I tried it with predictor models first, then with reinforcement learning." },
  { name: "Crystal Beauty Clear", cat: "Full stack", stack: "MongoDB, Express, React, Node.js, Supabase", repos: ["crystal-beauty-clear-backend", "crystal-beauty-clear-frontend"],
    text: "MERN e-commerce store for beauty products, with an admin dashboard, full CRUD and image uploads to Supabase." },
  { name: "Banana Game", cat: "Full stack", stack: "JavaScript", repos: ["Banana-Game-Backend", "Banana-Game-Frontend"],
    text: "A browser game split into a JavaScript backend and a separate frontend." },
  { name: "Co-working hub and cafe ordering", cat: "Full stack", stack: "PHP", repos: ["SLT-Practical-Test-Co-Working-Hub-and-Cafe-Ordering"],
    text: "Built for the SLT practical test: a co-working space with cafe ordering." },
  { name: "Pizza and Burger", cat: "Full stack", stack: "PHP", repos: ["Pizza-and-Burger-PPA"],
    text: "An ordering site for a pizza and burger shop, written in PHP." },
  { name: "Gamini Shoe Palace", cat: "Full stack", stack: "TypeScript", private: true, repos: ["Gamini-Shoe-Palace"],
    text: "A TypeScript app for a shoe shop. Private repository." },
  { name: "This portfolio", cat: "Full stack", stack: "Next.js, React, Canvas", repos: ["Portfolio_1"],
    text: "The site you're on. Next.js with a canvas node network, a custom cursor and tilting cards." },
  { name: "MERN and Next.js practice", cat: "Learning", stack: "MERN, Next.js", repos: ["MERN-Course", "Next-Stack"],
    text: "Course projects where I learned the MERN stack, then moved on to Next.js." },
  { name: "Java OOP and DSA", cat: "Learning", stack: "Java", private: true, repos: ["Star-Patterns-Java"],
    text: "Object-oriented Java, star-pattern exercises and data structures and algorithm problems." },
  { name: "Spring Boot", cat: "Learning", stack: "Java, Spring 6", repos: ["spring6-course"],
    text: "Following a Spring 6 course. Spring Boot and Angular are what I'm learning now." },
];

export const WORK = [
  { role: "Associate Backend Developer", when: "June 2026 to now",
    text: "Building Laravel APIs, tuning MySQL schemas and queries, fixing production bugs and shipping sprint work with a Scrum team." },
  { role: "Intern Backend Developer", when: "May 2025 to Nov 2025",
    text: "Built REST APIs and database logic in Laravel, added JWT authentication and middleware, and tested endpoints with Postman." },
];

export const STACK = ["Laravel", "PHP", "Node.js", "Express", "Socket.IO", "MySQL", "MongoDB", "React", "Next.js", "Java", "Python", "JWT", "REST APIs", "Supabase", "Firebase", "Git"];
