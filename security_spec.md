# EGYPT 360 Security Specification

## 1. Data Invariants
1. A `UserProgress` document at `/users/{userId}` can only be read or written by the authenticated user whose `request.auth.uid == userId` and whose email is verified (`request.auth.token.email_verified == true`).
2. No PII (`email`, `phone`, `address`) is stored in `/users/{userId}` or `/leaderboard/{userId}`.
3. A `QuizResult` under `/users/{userId}/quizResults/{resultId}` cannot exist without an existing parent `/users/{userId}` document (Master Gate) and `userId == request.auth.uid`.
4. A `HistorianChat` under `/users/{userId}/historianChats/{chatId}` cannot exist without an existing parent `/users/{userId}` document (Master Gate) and `userId == request.auth.uid`.
5. `uid`, `userId`, and `createdAt` are immutable after creation; `createdAt` and `updatedAt` must equal `request.time`.
6. Every string has strict `.size()` bounds; every array (`badges`, `completedEras`, `certificates`) is bounded (`<= 30` or `<= 20`) and validated for element type; numeric `xp`, `level`, `score`, `total` are range-checked.
7. `/leaderboard/{userId}` can only be created or updated by its owner (`request.auth.uid == userId`) with bounded XP (`0..1000000`) and level (`1..100`), and lists only non-PII public progression fields.

## 2. The "Dirty Dozen" Attack Payloads
1. **Unauthenticated Read/Write**: Read `/users/user1` or write `/leaderboard/user1` without `request.auth` -> `PERMISSION_DENIED`.
2. **Unverified Email Write**: Create `/users/user1` with `email_verified: false` -> `PERMISSION_DENIED`.
3. **Identity Spoofing on Create**: User A (`uid: 'a'`) creates `/users/b` or `/users/a` with `uid: 'b'` -> `PERMISSION_DENIED`.
4. **Ghost / Shadow Field Injection**: Create `/users/a` with extra `isAdmin: true` or `role: 'admin'` -> `PERMISSION_DENIED`.
5. **PII Leak Attempt**: User B reads `/users/a` -> `PERMISSION_DENIED`.
6. **Blanket User List Scrape**: User B runs `list` on `/users` -> `PERMISSION_DENIED`.
7. **Orphaned Subcollection Write**: User A creates `/users/a/quizResults/r1` before `/users/a` exists -> `PERMISSION_DENIED`.
8. **Path ID Poisoning**: Write to `/users/a/quizResults/bad$id` or 200-char ID -> `PERMISSION_DENIED`.
9. **Timestamp Forgery**: Create `/users/a` with client-forged past `createdAt` instead of `request.time` -> `PERMISSION_DENIED`.
10. **Immutable Field Mutation**: Update `/users/a` changing `createdAt` or `uid` -> `PERMISSION_DENIED`.
11. **XP / Score Overflow Poisoning**: Update `/leaderboard/a` with `xp: 999999999` or negative `-50` -> `PERMISSION_DENIED`.
12. **Array / String Exhaustion**: Create `/users/a` with 5000-char `displayName` or `badges` containing integer `123` -> `PERMISSION_DENIED`.
