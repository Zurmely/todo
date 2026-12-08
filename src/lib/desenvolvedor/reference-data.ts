export const HTTP_STATUS_CODES = [
  { code: "200", title: "OK" },
  { code: "201", title: "Created" },
  { code: "204", title: "No Content" },
  { code: "301", title: "Moved Permanently" },
  { code: "302", title: "Found" },
  { code: "304", title: "Not Modified" },
  { code: "400", title: "Bad Request" },
  { code: "401", title: "Unauthorized" },
  { code: "403", title: "Forbidden" },
  { code: "404", title: "Not Found" },
  { code: "409", title: "Conflict" },
  { code: "422", title: "Unprocessable Entity" },
  { code: "429", title: "Too Many Requests" },
  { code: "500", title: "Internal Server Error" },
  { code: "502", title: "Bad Gateway" },
  { code: "503", title: "Service Unavailable" },
];

export const COMMON_REGEX_PATTERNS = [
  { name: "E-mail", pattern: "[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\\.[a-zA-Z]{2,}" },
  { name: "URL (simples)", pattern: "https?:\\/\\/[\\w.-]+(?:\\/[\\w./?%&=-]*)?" },
  { name: "CPF (formato)", pattern: "\\d{3}\\.\\d{3}\\.\\d{3}-\\d{2}" },
  { name: "IPv4", pattern: "\\b(?:\\d{1,3}\\.){3}\\d{1,3}\\b" },
  { name: "Data ISO", pattern: "\\d{4}-\\d{2}-\\d{2}" },
];

export const GIT_COMMAND_SNIPPETS = [
  { cmd: "git status", desc: "Estado do repositório" },
  { cmd: "git pull", desc: "Atualizar branch local" },
  { cmd: "git push -u origin <branch>", desc: "Publicar branch" },
  { cmd: "git log --oneline -10", desc: "Últimos commits" },
  { cmd: "git stash", desc: "Guardar alterações temporárias" },
];