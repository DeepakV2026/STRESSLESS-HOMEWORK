# Backend integration notes

The included frontend currently uses browser `localStorage` for demonstration. This folder documents the server-side functions that should be implemented in Base44 (or another backend) before real multi-user deployment.

## Required functions
- `createGroup`: teacher/admin only; creates a private class group and unique join code.
- `joinGroup`: validates code and adds the authenticated user as a member.
- `createHomework`: teacher only; checks daily class submission limits and stress blocking rules.
- `listClassHomework`: returns homework only for a group member.
- `toggleHomeworkComplete`: updates completion state for an authorized group member.
- `createExam`: teacher/admin only; adds an exam to the class calendar.
- `getClassWorkload`: calculates combined workload and active heavy-work reservations.

## Authorization requirements
- Students must never be allowed to create groups.
- Only authenticated group members may read class content.
- Only teachers/admins assigned to a class may publish or edit homework and exams.
- Validate all limits on the server, not only in the browser.
- Store secrets in backend environment variables, never in frontend code.
