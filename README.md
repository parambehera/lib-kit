# lib-kit

A generalized library for authentication and user management (access token, refresh token, auth handler, signup, login, etc.).

## Installation

```bash
npm install lib-kit
```

## Usage Example

```typescript
import { signup, login, generateAccessToken } from "lib-kit";

// Signup
const user = await signup(
  { email: "test@example.com", password: "123456" },
  config
);

// Login
const session = await login(
  { email: "test@example.com", password: "123456" },
  config
);

// Generate Access Token
const token = generateAccessToken({ userId: user.id }, "your-secret", "1h");
```

## Features

- Modular functions for authentication
- Generalized for any backend
- Easy to extend

## Documentation

See `docs/usage.md` for more details.
