
---

# 📘 Project Documentation: SkillBoard — Portfolio + Skill Progress Tracker

## 🔍 Overview

**SkillBoard** is a **full-stack web application** that allows users to:

* Create personal accounts (optional for MVP)
* Add, edit, and delete **skills** they’re learning or have mastered
* Track their progress visually using **progress bars and charts**
* Organize skills into **categories** (e.g., Programming, Design, Communication)
* Add personal goals, notes, and certifications
* View a personal dashboard summarizing total progress and stats

The app should have a **clean, modern, and responsive design**, similar to modern dashboards (Notion / Linear / GitHub-style cards).
Primary goals: **smooth UX**, **clear visuals**, **intuitive CRUD operations**, and **polished UI.**

---

## 🧱 Tech Stack

| Layer         | Technology                                     | Notes                                              |
| ------------- | ---------------------------------------------- | -------------------------------------------------- |
| Frontend      | **Next.js (React Framework)**                  | For SSR, routing, and performance                  |
| Styling       | **Tailwind CSS**                               | For modern, responsive design                      |
| Backend       | **Supabase** (PostgreSQL + Auth + Storage)     | Handles authentication, database, and file uploads |
| Charts        | **Chart.js (via react-chartjs-2)**             | For progress visualizations                        |
| Deployment    | **Vercel**                                     | Frontend hosting                                   |
| Optional Auth | Supabase Auth (Email/password or GitHub login) | MVP can skip login and use localStorage            |

---

## ⚙️ Project Architecture

### Directory Structure (expected)

```
skillboard/
│
├── app/
│   ├── page.tsx                → Dashboard / Home
│   ├── add-skill/page.tsx      → Skill creation form
│   ├── profile/page.tsx        → User profile + achievements
│   ├── layout.tsx              → Global layout wrapper
│   └── api/                    → Server routes (Next.js API routes)
│
├── components/
│   ├── SkillCard.tsx           → Displays single skill info
│   ├── ProgressChart.tsx       → Renders chart for progress overview
│   ├── CategorySection.tsx     → Groups skills by category
│   ├── Navbar.tsx              → Top navigation bar
│   ├── Sidebar.tsx             → Sidebar navigation menu
│   ├── AddSkillForm.tsx        → Form component for adding/editing a skill
│   └── Footer.tsx              → Footer
│
├── lib/
│   ├── supabaseClient.ts       → Supabase connection setup
│   └── utils.ts                → Helper functions (formatting, validation)
│
├── public/
│   ├── icons/                  → SVG icons for skills/categories
│   └── images/                 → Placeholder images or banners
│
└── styles/
    └── globals.css             → Tailwind base + custom styles
```

---

## 🧩 Core Features and Requirements

### 1. Skill Management (CRUD)

Users can:

* **Create a skill**: add skill name, category, level (0–100%), description, start date, optional goal date, and resources (links or notes).
* **Edit skill**: update level and notes.
* **Delete skill**: confirm deletion and remove from DB.

**Fields (Skill Object):**

```json
{
  "id": "uuid",
  "user_id": "uuid",
  "name": "string",
  "category": "string",
  "level": "integer (0–100)",
  "description": "string",
  "start_date": "date",
  "goal_date": "date",
  "resources": "array of strings (links or notes)",
  "created_at": "timestamp",
  "updated_at": "timestamp"
}
```

---

### 2. Categories

Skills are grouped under categories such as:

* Programming
* Design
* Communication
* Personal Development
* Other

Each category section displays:

* Category name
* List of skill cards
* “Add new skill” button at the bottom or top right

---

### 3. Progress Visualization

On the dashboard:

* Show **average progress** (mean of all skill levels)
* **Pie chart** for progress per category
* **Line chart or bar chart** showing progress over time (optional)
* **Badges** for milestones (e.g., “3 skills above 80%”)

Example dashboard widgets:

```json
{
  "total_skills": 12,
  "average_progress": 68,
  "highest_skill": "JavaScript (95%)",
  "completed_skills": 5
}
```

---

### 4. Achievements & Profile Page

Profile shows:

* User info (name, profile picture, bio)
* Summary stats (total skills, categories, completed goals)
* Achievements (auto-generated from milestones)

  * Example: “Completed 5 skills over 80% progress” → Badge unlocked.

---

### 5. Responsive UI Design

The layout should adapt seamlessly:

* Desktop: sidebar navigation + grid layout
* Tablet: collapsible sidebar
* Mobile: top navbar + stacked layout

All pages should follow a consistent design system:

* Rounded cards
* Shadow effects
* Minimal color palette (e.g., gray background, white cards, accent color for progress bars)

---

## 🧠 Component Behavior (Detailed)

### SkillCard.tsx

**Purpose:** Displays a skill with progress bar and quick actions.
**Props:**

```ts
{
  id: string,
  name: string,
  category: string,
  level: number,
  description: string,
  onEdit: () => void,
  onDelete: () => void
}
```

**Behavior:**

* Progress bar fills based on `level`.
* Hover shows edit/delete buttons.
* Click opens detailed view modal (optional).

---

### AddSkillForm.tsx

**Purpose:** Allows user to add or edit a skill.
**Fields:**

* Name (text)
* Category (dropdown)
* Level (slider or numeric input)
* Description (textarea)
* Start/Goal Dates (date pickers)
* Resource Links (optional list input)

**Validation Rules:**

* Name required
* Level 0–100
* Category optional (default “General”)

**OnSubmit Behavior:**

* If editing, update record
* If new, insert record
* Redirect to `/` (dashboard)

---

### ProgressChart.tsx

**Purpose:** Renders a summary of all skills using Chart.js.
**Chart Types:**

* Pie chart (percentage of skills by category)
* Bar chart (average progress per category)

---

### CategorySection.tsx

**Purpose:** Organizes skills by category in dashboard view.
**Behavior:**

* Header = Category name
* Grid of SkillCards
* “+ Add Skill” button to open AddSkillForm modal

---

### Navbar / Sidebar

**Navbar:** Displays app name, profile icon, and settings icon.
**Sidebar:** Links to:

* Dashboard
* Add Skill
* Profile
* Settings

Both must persist across pages.

---

## 🗃️ Database Schema (Supabase)

### Table: `skills`

| Column      | Type      | Description                  |
| ----------- | --------- | ---------------------------- |
| id          | uuid      | Primary key                  |
| user_id     | uuid      | Foreign key (auth.users.id)  |
| name        | text      | Skill name                   |
| category    | text      | Category label               |
| level       | int       | 0–100                        |
| description | text      | Optional                     |
| start_date  | date      | Optional                     |
| goal_date   | date      | Optional                     |
| resources   | text[]    | Optional array of URLs/notes |
| created_at  | timestamp | Default now()                |
| updated_at  | timestamp | Auto-updated                 |

### Table: `users`

(if using Supabase Auth)

| Column     | Type      | Description   |
| ---------- | --------- | ------------- |
| id         | uuid      | Primary key   |
| name       | text      | Display name  |
| bio        | text      | Optional      |
| avatar_url | text      | Optional      |
| created_at | timestamp | Default now() |

---

## 🧪 API Endpoints (if using Next.js API routes)

| Method   | Route             | Description           |
| -------- | ----------------- | --------------------- |
| `GET`    | `/api/skills`     | Fetch all user skills |
| `POST`   | `/api/skills`     | Add new skill         |
| `PUT`    | `/api/skills/:id` | Update a skill        |
| `DELETE` | `/api/skills/:id` | Delete a skill        |

Each route should:

* Validate input
* Return JSON responses
* Handle authentication if enabled

---

## 🎨 UI / UX Design Guide

**Color Palette (suggested):**

* Background: `#F9FAFB`
* Primary Text: `#1E293B`
* Accent: `#3B82F6`
* Card Background: `#FFFFFF`
* Progress Gradient: from `#60A5FA` to `#2563EB`

**Typography:**

* Headings: Inter or Poppins
* Body: Inter or Roboto
* Font weights: 400 / 600 / 700

**Layout:**

* Dashboard: grid view (2–4 columns)
* Profile: two-column layout (stats + achievements)
* Mobile: single column

---

## 🚀 MVP Goals

* [ ] Dashboard with list of skills and progress bars
* [ ] Add/Edit/Delete skills
* [ ] Progress chart (category summary)
* [ ] Responsive layout
* [ ] Supabase integration for persistent data
* [ ] Deployment on Vercel

---

## 💡 Stretch Features (Optional)

* ✅ Authentication (Supabase Auth)
* ✅ Dark mode toggle
* ✅ Export data as JSON or CSV
* ✅ “Goal completion” reminders
* ✅ Milestone badges
* ✅ Search or filter by skill/category

---

## 🧰 Example User Flow

1. **User opens site** → sees sample dashboard (or login screen).
2. **Clicks “+ Add Skill”** → form modal appears.
3. **Submits new skill** → added to dashboard and database.
4. **Sees progress chart update dynamically.**
5. **Edits skill progress** as they learn more.
6. **Profile page** → see average skill level, achievements, and categories mastered.

---

## 🧾 Notes for AI Development Agent

* Prioritize **clean UI and smooth UX** over complex backend logic.
* Write **modular components**; avoid monolithic pages.
* Maintain **TypeScript typing** in components for clarity.
* When in doubt, follow **Next.js 14 App Router conventions.**
* Optimize for **mobile-first design** and **accessibility (a11y)**.
* Keep API calls and database queries isolated in helper functions inside `/lib/`.

---
