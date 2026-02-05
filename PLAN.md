# Parenting Plan Application - Implementation Plan

## 1. Project Overview
A child-centered, safety-focused parenting plan wizard.
*   **Style**: "TurboTax" style wizard.
*   **Focus**: Child safety and well-being.
*   **Core**: Vue 3 + Tailwind 4 (Mobile First, Premium Design).
*   **Output**: PDF Export.
*   **Collaboration**: Asynchronous completion by parents, merging of plans.

## 2. Architecture
Based on `~/.claude/CLAUDE.md`:
*   **Frontend**: Vite + Vue 3.
*   **Styling**: Tailwind CSS v4.
*   **State Management**: Pinia (for wizard state).
*   **Backend**: Netlify Functions (Serverless Node.js).
*   **Database**: MongoDB (Persisting plans, questions, users).
*   **Auth**: Custom JWT Auth (as per CLAUDE.md patterns, separate collections).

## 3. Data Model
### `questions` Collection
*   `id`: unique string
*   `text`: Question text
*   `type`: 'text', 'choice', 'multi-choice', 'date'
*   `options`: Array of logic/choices
*   `category`: 'School', 'Schedule', 'Health', etc.
*   `childFocus`: Disclaimer/Note about child impact.

### `plans` Collection
*   `id`: unique string
*   `parentId`: User ID
*   `childName`: String
*   `answers`: Map of QuestionID -> Answer
*   `status`: 'draft', 'completed'
*   `sharedWith`: Array of UserIDs (other parent)

## 4. Implementation Steps

### Phase 1: Foundation (Completed)
*   [x] Initialize Vue 3 + Vite.
*   [x] Setup Tailwind 4.
*   [x] Setup Router & Pinia.
*   [x] Create Landing Page.

### Phase 2: Wizard Engine (Next)
*   [ ] Design `WizardStore` in Pinia to handle question flow.
*   [ ] Create reusable `QuestionComponent` (Text, Choice, etc.).
*   [ ] Implement progress tracking and "Save for later".
*   [ ] Create `WizardView` with smooth transitions.

### Phase 3: Backend & Admin
*   [ ] Setup Netlify Functions structure.
*   [ ] Create `questions.json` seed data (initial questions).
*   [ ] Build Admin Interface to edit questions.

### Phase 4: PDF & Export
*   [ ] Implement `jspdf` generation based on answers.
*   [ ] detailed "Truth Table" logic for comparing two plans.

### Phase 5: Auth & Sharing
*   [ ] Implement JWT Auth flow.
*   [ ] Add "Share with Co-parent" functionality.
