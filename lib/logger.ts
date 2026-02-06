type LogLevel = "info" | "error";

function log(level: LogLevel, event: string, data: Record<string, unknown> = {}) {
  const payload = {
    level,
    event,
    ...data,
    timestamp: new Date().toISOString()
  };
  if (level === "error") {
    console.error(JSON.stringify(payload));
    return;
  }
  console.info(JSON.stringify(payload));
}

export function logInfo(event: string, data?: Record<string, unknown>) {
  log("info", event, data);
}

export function logError(event: string, data?: Record<string, unknown>) {
  log("error", event, data);
}
