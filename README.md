# Hiraya Hub

\<p align="center">   \<strong>Your Educational Hub\</strong> \</p>

\<p align="center">   Making learning easier, clearer, and more accessible for every student. \</p>

\<p align="center">   \<a href="[https://hiraya-hub-alpha.vercel.app/](https://hiraya-hub-alpha.vercel.app/)">Visit Hiraya Hub\</a> \</p>

---

## About the Project

**Hiraya Hub** is an educational website designed to help students understand their lessons more easily through simplified explanations, organized learning materials, and an accessible learning environment.

We recognize that students sometimes struggle to keep up with their academic lessons, especially when topics are difficult to understand or presented in complicated ways. Hiraya Hub aims to address this by presenting educational content in a simpler, more approachable, and student-friendly format.

Our goal is to make learning more convenient and encourage students to explore different subjects at their own pace.

## Website

**Live Website:** [https://hiraya-hub-alpha.vercel.app/](https://hiraya-hub-alpha.vercel.app/)

## Subjects and Learning Categories

Hiraya Hub currently organizes its educational content into three main categories, each containing three subsubjects.

### 1. Science

Explore scientific concepts and learn more about the natural world.

| Subsubject    | Description                                                       |
| ------------- | ----------------------------------------------------------------- |
| Biology       | Study of living organisms and life processes.                     |
| Earth Science | Exploration of Earth's structure, systems, and natural phenomena. |
| Astronomy     | Study of celestial objects, space, and the universe.              |

### 2. Mathematics

Develop mathematical understanding through simplified lessons and explanations.

| Subsubject | Description                                                                      |
| ---------- | -------------------------------------------------------------------------------- |
| Algebra    | Understanding variables, expressions, equations, and mathematical relationships. |
| Geometry   | Exploring shapes, angles, measurements, and spatial relationships.               |
| Statistics | Learning about data collection, analysis, probability, and interpretation.       |

### 3. Web Development

Learn the fundamentals of building and designing websites.

| Subsubject | Description                                                               |
| ---------- | ------------------------------------------------------------------------- |
| HTML       | Learn how to structure web pages using HyperText Markup Language.         |
| CSS        | Understand how to style and design websites using Cascading Style Sheets. |
| JavaScript | Explore programming concepts and website interactivity.                   |

## Features

Hiraya Hub is designed to provide a convenient and engaging learning experience through the following features:

- **Organized Learning Categories** – Subjects are grouped into clear categories for easier navigation.
- **Structured Lessons** – Topics are divided into individual lessons to make learning more manageable.
- **Simplified Explanations** – Educational concepts are presented in a student-friendly manner.
- **Illustrations and Visual Learning Materials** – Visual elements help students understand concepts more easily.
- **Interactive Learning Experience** – Designed to make exploring educational topics more engaging.
- **User Authentication** – Supports account registration and login.
- **User Profile** – Provides a personalized area for account information and learning-related details.
- **Learning Progress** – Supports tracking completed lessons.
- **Contact Us** – Allows visitors to submit feedback, questions, and reports, including image attachments.

## Technologies Used

The project uses the following technologies and services:

| Technology | Purpose                                                                         |
| ---------- | ------------------------------------------------------------------------------- |
| HTML5      | Structures the website's content.                                               |
| CSS3       | Handles the website's appearance, layout, and responsiveness.                   |
| JavaScript | Provides website functionality and interactivity.                               |
| Supabase   | Supports authentication, database-related functionality, and user data storage. |
| Resend     | Handles server-side email delivery for the Contact Us feature.                  |
| Vercel     | Hosts and deploys the website.                                                  |
| GitHub     | Source code management and version control.                                     |

## Project Structure

The project is organized into separate directories to keep its source code manageable and maintainable.

```text
Hiraya-Hub/
│
├── api/                 # Server-side API endpoints
│
├── assets/              # Images and other website assets
│
├── css/                 # Stylesheets
│
├── data/                # Educational lesson data
│
├── pages/               # Website pages and page components
│
├── services/            # Reusable services and integrations
│
├── supabase/            # Supabase-related configuration and SQL
│
├── index.html           # Main HTML entry point
│
└── README.md            # Project documentation
```

*Note: This is a simplified overview of the main project directories.*

## Installation and Setup

To explore or work on the source code locally:

### Prerequisites

Make sure you have the following installed:

- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/)
- A code editor such as [Visual Studio Code](https://code.visualstudio.com/)

### 1. Clone the Repository

```bash
git clone https://github.com/jums-france123/Hiraya-Hub.git
```

### 2. Open the Project Directory

```bash
cd Hiraya-Hub
```

### 3. Open the Project

Open the project folder in your preferred code editor.

For local development, use a development server compatible with the project's Vercel API routes. Configure the required environment variables before testing features that depend on external services.

## Environment Configuration

Some website features require external service credentials.

Configure the following environment variables in your local development environment or Vercel project settings:

| Variable            | Description                                         |
| ------------------- | --------------------------------------------------- |
| `RESEND_API_KEY`    | API key used for sending emails through Resend.     |
| `RESEND_FROM_EMAIL` | Verified sender address used by Resend.             |
| `CONTACT_TO_EMAIL`  | Email address that receives Contact Us submissions. |

**Important:** Never publish API keys, passwords, or other sensitive credentials in your repository. Keep them in environment variables.

Supabase authentication and related features also require the appropriate project configuration.

## Deployment

Hiraya Hub is hosted using **Vercel**.

The website is connected to its GitHub repository, allowing changes pushed to the configured deployment branch to be deployed through Vercel.

Live deployment:

[https://hiraya-hub-alpha.vercel.app/](https://hiraya-hub-alpha.vercel.app/)

## Project Repository

GitHub: [https://github.com/jums-france123/Hiraya-Hub](https://github.com/jums-france123/Hiraya-Hub)

## Project Purpose

Hiraya Hub was developed as an educational website project with the goal of making academic learning more approachable and understandable.

We believe that learning should not be unnecessarily complicated. By organizing lessons, simplifying explanations, and providing accessible learning resources, we hope to help students gain a better understanding of their subjects.

**Hiraya Hub — Learn Simply. Understand Better.**
