export function allowedOrigins(): string[] {
  return (process.env.CORS_ORIGIN ?? 'http://localhost:5500,http://127.0.0.1:5500').split(',').map((origin) => origin.trim()).filter(Boolean);
}
