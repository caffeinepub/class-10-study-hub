# Class 10 Study Hub

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Notes manager: create, edit, delete personal study notes with subject tagging
- AI Doubt Solver: chat interface where students ask questions and get answers (via HTTP outcall to a public LLM API)
- Scientific Calculator: full-featured calculator with basic arithmetic, trigonometry, powers, roots
- Dashboard with navigation between all three tools
- Subject categories: Math, Science, English, Social Studies, Hindi, Other

### Modify
N/A

### Remove
N/A

## Implementation Plan
1. Backend (Motoko):
   - Notes CRUD: createNote, getNotes, updateNote, deleteNote (with subject, title, content, timestamp)
   - AI chat: askQuestion(question: Text) -> Text via HTTP outcall to a free AI API
   - No auth required (anonymous student use)

2. Frontend:
   - App shell with bottom/side nav: Dashboard, Notes, AI Tutor, Calculator
   - Notes page: list notes by subject, create/edit modal, delete
   - AI Tutor page: chat UI, message history, typing indicator
   - Calculator page: scientific calculator layout with history
   - Responsive design suitable for mobile and desktop
