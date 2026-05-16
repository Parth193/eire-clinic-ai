# 🏥 Eire Clinic: Agentic AI Scheduling System

A full-stack, AI-powered healthcare management platform built to autonomously handle patient scheduling, cancellations, and real-time database management. 

This project demonstrates the integration of Large Language Models (LLMs) with traditional relational databases to create a fully autonomous "Agentic" application.

## ✨ Key Features

* **🤖 Agentic AI Chatbot (Gemini 2.5 Flash):** Custom AI system prompt equipped with function-calling tools (`bookAppointment`, `cancelAppointment`, `rescheduleAppointment`) to interact natively with the backend.
* **🔐 Role-Based Access Control (RBAC):** Secure staff authentication. Doctors are automatically restricted to viewing only their assigned patients, while System Admins retain full ledger oversight and manual override capabilities.
* **🗄️ Smart Cloud Database:** Supabase (PostgreSQL) integration featuring case-insensitive `.ilike()` querying for robust patient record retrieval and state management (Confirmed, Cancelled, Rescheduled).
* **🛡️ Data Integrity:** Strict AI formatting rules enforced for 24-hour time standards and date parsing to eliminate scheduling conflicts.

## 🛠️ Tech Stack

* **Frontend:** Next.js, React, Tailwind CSS, Lucide Icons
* **Backend:** Next.js API Routes (Serverless), Google Generative AI SDK
* **Database & Auth:** Supabase (PostgreSQL)
* **Deployment:** Vercel

## 🚀 Live Demo
**Website link: https://eire-clinic-ai.vercel.app/**
