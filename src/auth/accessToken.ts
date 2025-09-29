// Generates and validates access tokens
export function generateAccessToken(
  payload: object,
  secret: string,
  expiresIn: string
): string {
  // Implementation here
  return "";
}

export function verifyAccessToken(
  token: string,
  secret: string
): object | null {
  // Implementation here
  return null;
}
