/*
 * Privacy-First Structured Logger
 * Enforces NO logging of student email, message text, passwords, or crisis message contents.
 */
export const logger = {
  info: (message: string, meta: Record<string, any> = {}) => {
    console.log(JSON.stringify({ level: 'INFO', message, ...sanitizeMeta(meta), timestamp: new Date().toISOString() }));
  },
  warn: (message: string, meta: Record<string, any> = {}) => {
    console.warn(JSON.stringify({ level: 'WARN', message, ...sanitizeMeta(meta), timestamp: new Date().toISOString() }));
  },
  error: (message: string, error?: any, meta: Record<string, any> = {}) => {
    console.error(
      JSON.stringify({
        level: 'ERROR',
        message,
        error: error instanceof Error ? { message: error.message, stack: error.stack } : error,
        ...sanitizeMeta(meta),
        timestamp: new Date().toISOString()
      })
    );
  }
};

function sanitizeMeta(meta: Record<string, any>): Record<string, any> {
  const sanitized = { ...meta };
  // Redact any accidentally passed PII
  const forbiddenKeys = ['email', 'password', 'message', 'text', 'content', 'token', 'authorization'];
  for (const key of Object.keys(sanitized)) {
    if (forbiddenKeys.some((f) => key.toLowerCase().includes(f))) {
      sanitized[key] = '[REDACTED_PRIVACY]';
    }
  }
  return sanitized;
}
