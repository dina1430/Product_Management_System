# Contributing

Thanks for contributing to Product Management System. Please follow the guidelines below to keep work consistent and easy to review.

## Workflow
1. Pick a Jira issue before starting work.
2. Create a branch from `master`.
3. Make changes and run checks.
4. Open a pull request and request review.

## Branch Naming
Use the pattern:
```
feature/<name>-<area>
```
Examples:
- `feature/said-auth`
- `feature/sagal-models`
- `feature/yacquub-controllers`
- `feature/dina-api`
- `feature/abukar-ui`

## Coding Standards
### Backend (Node.js)
- Keep controllers thin and handle errors properly.
- Use middleware for auth and role checks.
- Always return JSON responses.

### Frontend (Flutter)
- Keep API calls inside `ApiService`.
- Use `FutureBuilder` or stateful widgets for async data.
- Avoid hardcoded API URLs; use `API_BASE_URL`.

## Testing / Checks
Backend:
```bash
node verify_shop.js
```

Flutter:
```bash
cd mini_shop_system
dart analyze
flutter test
```

## Pull Requests
Make sure your PR includes:
- A short description of the change
- The Jira issue key
- Notes about testing

## Reporting Issues
If you find a bug:
- Open a Jira ticket
- Include steps to reproduce
- Add screenshots/logs if possible
