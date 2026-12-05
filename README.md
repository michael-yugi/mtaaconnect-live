# MtaaConnect – CommunityHub

MtaaConnect is a community-based web application developed as part of the IYF Season 12 Web Development program. It aims to bring people together through a digital platform where users can create profiles, share posts, interact with community content, and participate in discussions.

The platform provides a space for community members to connect, share information, and engage with one another.

## Project Overview

MtaaConnect is built using React and modern web development technologies. The application focuses on creating a simple, interactive, and responsive community experience.

### Objectives

- Create a platform for community interaction.
- Allow users to register and log in.
- Enable users to create and view posts.
- Allow users to comment on posts.
- Provide user profiles.
- Build a responsive interface that works across different screen sizes.

## Features

### Core Features (MVP)

- User registration and login
- User profiles
- Create posts
- View community posts
- Comment on posts
- Responsive user interface
- Navigation between application pages

### Planned Features

- Search and filter posts
- Likes and reactions
- Image uploads
- Real-time updates

## Tech Stack

### Frontend

- React
- Vite
- JavaScript
- HTML5
- CSS3
- React Router

### Backend

- Node.js
- Express.js
- REST API

### Development Tools

- Git
- GitHub
- Visual Studio Code
- npm

## Project Structure

```text
MtaaConnect/
├── public/
├── src/
│   ├── assets/
│   ├── components/
│   ├── pages/
│   ├── context/
│   ├── services/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## Getting Started

### Prerequisites

Ensure you have the following installed:

- Node.js
- npm
- Git

### Installation

1. Clone the repository:

```bash
git clone https://github.com/michael-yugi/iyf-s12-community.hub-team-michael-yugi.git
```

2. Navigate to the project directory:

```bash
cd iyf-s12-community.hub-team-michael-yugi
```

3. Install dependencies:

```bash
npm install
```

4. Start the development server:

```bash
npm run dev
```

5. Open the local URL provided by Vite in your browser.

## Team Collaboration

This project is developed collaboratively by a team of six members.

We follow a collaborative Git workflow:

1. Create a feature branch.
2. Work on the assigned task.
3. Commit changes with meaningful messages.
4. Push the branch to GitHub.
5. Open a Pull Request.
6. Request a review.
7. Merge approved changes into the main branch.

Direct pushes to the `main` branch are restricted.

## Project Status

🚧 Currently under development.

The team is working on the core MVP features before implementing additional functionality.

## Contributors

See [CONTRIBUTORS.md](./CONTRIBUTORS.md) for team members and their responsibilities.

## Learning Outcomes

Through this project, we aim to strengthen our skills in:

- React development
- Component-based architecture
- State management
- API integration
- Git and GitHub collaboration
- Code reviews and pull requests
- Responsive web development
- Teamwork and project management

## Acknowledgment

Developed as part of the IYF Season 12 Web Development Program.

---

**MtaaConnect – Connecting Communities, One Post at a Time.**
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
