// Generates and validates refresh tokens
export function generateRefreshToken(
  payload: object,
  secret: string,
  expiresIn: string
): string {
  // Implementation here
  return "";
}

export function verifyRefreshToken(
  token: string,
  secret: string
): object | null {
  // Implementation here
  return null;
}
