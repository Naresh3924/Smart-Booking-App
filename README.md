# Smart Bookmark App

A full-stack bookmark manager built with Next.js (App Router), Supabase, and Tailwind CSS.

Users can sign in with Google, add bookmarks, delete them, and see real-time updates across multiple tabs.

Live Demo: https://smart-booking-app-smoky.vercel.app
GitHub Repo: https://github.com/Naresh3924/Smart-Booking-App

---

## 🚀 Tech Stack

- Next.js (App Router)
- Supabase (Auth, Database, Realtime)
- Google OAuth
- Tailwind CSS
- Vercel (Deployment)

---

## ✨ Features

- Google OAuth login (no email/password)
- Add bookmarks (title + URL)
- Delete bookmarks
- Private bookmarks per user
- Real-time updates across multiple tabs
- Fully deployed on Vercel

---

## 🔐 Authentication

Authentication is handled using Supabase Google OAuth.

Only Google login is enabled.

After login, users are redirected to `/dashboard`.

---

## 🗂 Database Structure

Table: `bookmarks`

Columns:

- id (uuid, primary key)
- title (text)
- url (text)
- user_id (uuid, references auth.users)
- created_at (timestamp, default now())

---

## 🔒 Row Level Security (RLS)

RLS is enabled to ensure privacy.

Policies:

### SELECT
user_id = auth.uid()


### INSERT


user_id = auth.uid()


### DELETE


user_id = auth.uid()


This ensures users can only see and modify their own bookmarks.

---

## ⚡ Real-Time Updates

Supabase Realtime is used to listen to changes on the `bookmarks` table.

If a bookmark is added or deleted in one tab, it instantly updates in other open tabs without refreshing.

---

## 🧠 Problems Faced & Solutions

### 1️⃣ OAuth Redirect Loop (Redirecting to / instead of /dashboard)

Problem:
After login, Google redirected back to the homepage instead of dashboard.

Solution:
Added this to OAuth:

```js
redirectTo: `${window.location.origin}/dashboard`


Also added /dashboard in Supabase Redirect URLs settings.

2️⃣ 404 Error on /dashboard

Problem:
Dashboard route returned 404.

Cause:
Incorrect folder structure.

Solution:
Used correct App Router structure:

app/
 ├─ page.tsx
 └─ dashboard/
     └─ page.tsx

3️⃣ Bookmarks Visible Across Users

Problem:
Initially bookmarks were visible to all users.

Cause:
RLS not enabled.

Solution:
Enabled Row Level Security and created proper policies using auth.uid().

4️⃣ Real-Time Not Working

Problem:
Bookmarks did not update across tabs.

Solution:
Used Supabase Realtime subscription:

supabase
  .channel("realtime-bookmarks")
  .on("postgres_changes", {...}, fetchBookmarks)
  .subscribe()

5️⃣ Environment Variables Not Working in Production

Problem:
Supabase keys worked locally but not on Vercel.

Solution:
Added environment variables in Vercel dashboard:

NEXT_PUBLIC_SUPABASE_URL

NEXT_PUBLIC_SUPABASE_ANON_KEY

Then redeployed.

🛠 How to Run Locally

Clone repo

git clone https://github.com/your-username/smart-bookmark-app


Install dependencies

npm install


Create .env.local

NEXT_PUBLIC_SUPABASE_URL=your_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_public_key


Run

npm run dev

🌍 Deployment

Deployed on Vercel.

Environment variables configured in Vercel dashboard.

Production URL:
https://smart-booking-app-smoky.vercel.app/