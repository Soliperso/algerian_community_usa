# Product Requirements Document (PRD)

**Project Name:** Algerian Community USA  
**Prepared by:** Ahmed Chebli  
**Date:** September 28, 2025  
**Version:** 2.0

## 1. Purpose

The Algerian Community USA platform will connect Algerians living in the United States, providing a digital space for social, cultural, and educational engagement. Members will access resources, organize/attend events, participate in virtual classrooms, and communicate through community chat rooms. The platform will be responsive, visually appealing, and feature 3D animations.

## 2. Objectives

- Deliver a community platform accessible across desktop, tablet, and mobile
- Implement Supabase for authentication, database, and real-time features
- Use Nexus (GraphQL schema and API layer) for strong type-safety and backend logic
- Provide features for events, resources, classrooms, and chat
- Ensure intuitive UX, strong security, and accessibility compliance

## 3. Target Audience

- Algerians residing in the U.S. seeking cultural connection
- Community leaders and volunteers organizing events
- Students and professionals interested in knowledge-sharing

## 4. Key Features

### 4.1 Membership System
- **Authentication:** Supabase Auth (email, Google, Facebook)
- **Profiles:** Name, photo, membership type, event history
- **Membership Levels:** Free + premium tiers
- **Notifications:** Email and in-app via Supabase functions
- **Admin Tools:** Approve, ban, or upgrade members

### 4.2 Social & Cultural Events
- **Event Creation:** CRUD via Nexus API
- **RSVP/Attendance Tracking:** Stored in Supabase DB
- **Event Calendar:** List + calendar views
- **Event Reminders:** Supabase scheduled functions

### 4.3 Resource Library
- **Uploads:** PDFs, videos, articles, tutorials (stored in Supabase storage)
- **Categorization:** Tags and filters
- **Access Restrictions:** Based on membership level
- **Search & Filter:** Using Supabase/Postgres full-text search

### 4.4 Virtual Classrooms
- **Class Management:** CRUD via Nexus GraphQL schema
- **Enrollment & Tracking:** Stored in Supabase DB
- **Content Delivery:** Pre-recorded content in Supabase storage + live sessions via integration (Zoom/Jitsi)
- **Discussion Threads:** Linked to classrooms via chat module

### 4.5 Chat & Community Forum
- **Real-time Chat:** Powered by Supabase Realtime (Postgres changes broadcasted)
- **Group Chats:** Event-specific, classroom-specific, or topic-based
- **Direct Messages:** Private messaging with Supabase channels
- **Moderation Tools:** Nexus API for reporting/blocking

### 4.6 3D Animations & Visual Design
- **Landing Page Hero:** Interactive 3D animation (Three.js / Babylon.js with Nexus frontend integration)
- **Page Transitions:** Smooth motion via animation libraries
- **Responsive UI:** Tailwind CSS grid/flex utilities
- **Accessibility:** ARIA roles, high-contrast modes

## 5. Technical Requirements

### Frontend
- **Framework:** Nexus (instead of ReactJS)
- **Styling:** Tailwind CSS
- **Animations:** Three.js / React Three Fiber (depending on Nexus ecosystem compatibility)
- **State Management:** GraphQL client (Apollo/Urql)

### Backend
- **GraphQL API:** Nexus Schema (Node.js)
- **Database:** Supabase (Postgres + Realtime + Storage)
- **Authentication:** Supabase Auth (JWT-based)
- **File Storage:** Supabase Buckets for resources and media

### Hosting
- **Frontend:** Vercel / Netlify
- **Backend:** Supabase cloud services + Node.js deployment
- **CDN:** Supabase + Cloudflare for asset caching

## 6. UX/UI Requirements

- **Responsive:** Mobile-first approach
- **Navigation:** Sidebar/topbar with dropdown menus
- **Colors:** Algerian cultural palette (green, white, red)
- **Typography:** Clean, modern, accessible fonts
- **Accessibility:** WCAG 2.1 AA compliance

## 7. Security

- Role-based access control via Supabase policies (RLS)
- JWT-based secure session management
- Encrypted storage for sensitive files
- Regular DB backups (Supabase automated)

## 8. Admin Panel

- User moderation (ban, approve, upgrade)
- Event management with analytics
- Resource library management
- Classroom scheduling and monitoring
- Reports on active users, engagement, top resources

## 9. Success Metrics

- 1000+ members in first year
- ≥ 75% of events with >20 attendees
- ≥ 100 resources uploaded in first year
- 40% daily active users by year-end
- User satisfaction ≥ 4.5/5

## 10. Roadmap & Milestones

### Phase 1 – MVP (3 months)
- Membership system
- Event calendar + RSVP
- Resource library (basic)
- Basic chat with Supabase realtime

### Phase 2 – Core Expansion (2 months)
- Virtual classrooms
- Advanced chat (DMs, group chats)
- 3D landing page animations

### Phase 3 – Admin & Analytics (1 month)
- Admin dashboard
- Reporting + analytics

### Phase 4 – Launch & Feedback (1 month)
- Beta testing with early users
- Feedback collection + iteration
- Official launch

## 11. Optional Enhancements

- Mobile push notifications via Supabase Edge Functions
- AI-powered recommendations (resources/events)
- Multi-language support (Arabic, French, English)
- Donation system (Stripe integration with Supabase functions)