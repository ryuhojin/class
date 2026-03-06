type LogLevel = "info" | "warn" | "error";

type LogContext = Record<string, unknown>;

function emit(level: LogLevel, scope: string, message: string, context?: LogContext) {
  const payload = {
    level,
    scope,
    message,
    context,
    timestamp: new Date().toISOString(),
  };

  if (level === "error") {
    console.error(payload);
    return;
  }

  if (level === "warn") {
    console.warn(payload);
    return;
  }

  console.info(payload);
}

export function createLogger(scope: string) {
  return {
    info(message: string, context?: LogContext) {
      emit("info", scope, message, context);
    },
    warn(message: string, context?: LogContext) {
      emit("warn", scope, message, context);
    },
    error(message: string, context?: LogContext) {
      emit("error", scope, message, context);
    },
  };
}
