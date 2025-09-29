# Usage Guide

## Installation

```
npm install lib-kit
```

## API Reference

### signup(userData, config)

Registers a new user.

### login(credentials, config)

Authenticates a user.

### generateAccessToken(payload, secret, expiresIn)

Creates an access token.

### generateRefreshToken(payload, secret, expiresIn)

Creates a refresh token.

### authHandler(config)

Generalized authentication handler.

## Example

```typescript
import { signup, login, generateAccessToken } from "lib-kit";

const user = await signup(
  { email: "user@example.com", password: "pass" },
  config
);
const session = await login(
  { email: "user@example.com", password: "pass" },
  config
);
const token = generateAccessToken({ userId: user.id }, "secret", "1h");
```
