# Suggested database schema

## Group
`id`, `name`, `joinCode` (unique), `createdBy`, `createdAt`

## Membership
`id`, `groupId`, `userId`, `roleInGroup`, `joinedAt`

## Homework
`id`, `groupId`, `subject`, `description`, `dueDate`, `createdOn`, `heavyWork`, `activeThrough`, `createdBy`, `completedBy[]`

## Exam
`id`, `groupId`, `title`, `date`, `createdBy`

## Workload calculation
For each class and calendar date:
1. Count teacher homework submissions created on that date.
2. Determine whether a heavy assignment is active on that date.
3. Determine whether the class is in the configured exam window.
4. Apply a normal maximum of 3 teacher submissions, or 2 during heavy-work/exam periods.
5. If the calculated stress is critical, reject new homework.
6. Keep unfinished multi-day assignments visible after the daily counter resets.
