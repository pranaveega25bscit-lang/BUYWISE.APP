# REST API Reference

Base URL: `http://localhost:5000/api` (replace `localhost` with your LAN IP from phones).

Authenticated endpoints require `Authorization: Bearer <token>` returned by login/register.

## Health
```bat
curl http://localhost:5000/api/health
```

## Register & Login
```bat
curl -X POST http://localhost:5000/api/auth/register -H "Content-Type: application/json" -d "{\"name\":\"Shopper\",\"email\":\"shopper@example.com\",\"password\":\"Password@123\"}"
curl -X POST http://localhost:5000/api/auth/login -H "Content-Type: application/json" -d "{\"email\":\"admin@buywise.com\",\"password\":\"Admin@123\"}"
```
Password must be at least 8 characters and contain letters and numbers.

## Current User & Profile
```bat
curl http://localhost:5000/api/auth/me -H "Authorization: Bearer TOKEN"
curl -X PUT http://localhost:5000/api/auth/profile -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d "{\"name\":\"New Name\",\"language\":\"ta\"}"
```

## Topics & Quizzes
```bat
curl "http://localhost:5000/api/topics?q=fraud&category=Online%20Fraud"
curl http://localhost:5000/api/topics/consumer-rights-basics
curl http://localhost:5000/api/quizzes
curl http://localhost:5000/api/quizzes/consumer-rights-basics
curl -X POST http://localhost:5000/api/quizzes/consumer-rights-basics/submit -H "Content-Type: application/json" -d "{\"answers\":[0,0,0]}"
```
Quiz submit works for guests; authenticated users also save score history and progress.

## Progress & Bookmarks
```bat
curl http://localhost:5000/api/progress -H "Authorization: Bearer TOKEN"
curl -X POST http://localhost:5000/api/progress/complete -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d "{\"topicId\":\"consumer-rights-basics\"}"
curl -X POST http://localhost:5000/api/progress/bookmark -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d "{\"topicId\":\"consumer-rights-basics\"}"
```

## Feedback
```bat
curl -X POST http://localhost:5000/api/feedback -H "Authorization: Bearer TOKEN" -H "Content-Type: application/json" -d "{\"message\":\"Very helpful quizzes\"}"
```

## Admin (role: admin)
```bat
curl http://localhost:5000/api/admin/stats -H "Authorization: Bearer ADMIN_TOKEN"
curl http://localhost:5000/api/admin/analytics/categories -H "Authorization: Bearer ADMIN_TOKEN"
curl http://localhost:5000/api/admin/users -H "Authorization: Bearer ADMIN_TOKEN"
curl -X PUT http://localhost:5000/api/admin/users/USER_ID/role -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"role\":\"admin\"}"
curl -X DELETE http://localhost:5000/api/admin/users/USER_ID -H "Authorization: Bearer ADMIN_TOKEN"
curl http://localhost:5000/api/admin/feedbacks -H "Authorization: Bearer ADMIN_TOKEN"
curl http://localhost:5000/api/admin/topics -H "Authorization: Bearer ADMIN_TOKEN"
curl -X POST http://localhost:5000/api/admin/topics -H "Authorization: Bearer ADMIN_TOKEN" -H "Content-Type: application/json" -d "{\"id\":\"custom-topic\",\"category\":\"Consumer Rights\",\"title\":{\"en\":\"Title\",\"ta\":\"தலைப்பு\"},\"summary\":{\"en\":\"Summary\",\"ta\":\"சுருக்கம்\"},\"content\":{\"en\":\"Body\",\"ta\":\"உள்ளடக்கம்\"}}"
```

## Error Responses
- `400` validation failure → `{ "message": "..." }`
- `401` missing/invalid token → `{ "message": "Not authorized" }`
- `403` admin-only route with non-admin token
- `429` authentication/feedback rate limit exceeded
