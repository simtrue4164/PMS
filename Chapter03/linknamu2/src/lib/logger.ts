// 프로젝트 공용 로거. console을 직접 쓰지 않고 이 모듈을 거친다.
type LogLevel = "info" | "warn" | "error";

function write(level: LogLevel, message: string, detail?: unknown): void {
  const line = `[linknamu] ${message}`;
  if (detail === undefined) {
    console[level](line);
    return;
  }
  console[level](line, detail);
}

export const logger = {
  info: function info(message: string, detail?: unknown): void {
    write("info", message, detail);
  },
  warn: function warn(message: string, detail?: unknown): void {
    write("warn", message, detail);
  },
  error: function error(message: string, detail?: unknown): void {
    write("error", message, detail);
  },
};
