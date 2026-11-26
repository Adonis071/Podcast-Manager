export enum StatusCode {
  // 2xx: Sucesso (Success)
  OK = 200,                    // Requisição deu certo e retornou dados
  CREATED = 201,               // Novo registro criado com sucesso (usado no POST)
  ACCEPTED = 202,              // Requisição aceita para processamento em fila
  NO_CONTENT = 204,            // Deu certo, mas a lista voltou vazia [] ou após um DELETE

  // 3xx: Redirecionamento (Redirection)
  MOVED_PERMANENTLY = 301,     // A rota mudou de endereço definitivamente
  NOT_MODIFIED = 304,          // O dado não mudou desde a última consulta (Cache)

  // 4xx: Erro do Cliente (Client Error - quem chamou a API mandou algo errado)
  BAD_REQUEST = 400,           // Faltou enviar algum campo obrigatório ou JSON inválido
  UNAUTHORIZED = 401,          // Usuário não está logado (faltou token de acesso)
  FORBIDDEN = 403,             // Usuário está logado, mas não tem permissão de Admin
  NOT_FOUND = 404,             // Rota ou item específico não encontrado
  METHOD_NOT_ALLOWED = 405,    // Tentou fazer um POST numa rota que só aceita GET
  CONFLICT = 409,              // Tentou cadastrar um item que já existe (ex: mesmo videoId)
  UNPROCESSABLE_ENTITY = 422,  // Erro de validação nos dados enviados (ex: texto onde era número)
  TOO_MANY_REQUESTS = 429,     // Usuário disparou requisições demais (Rate Limit)

  // 5xx: Erro do Servidor (Server Error - o código do Back-end ou o Banco falhou)
  INTERNAL_SERVER_ERROR = 500, // Erro inesperado no código (caiu no catch)
  BAD_GATEWAY = 502,           // Servidor intermediário recebeu resposta inválida
  SERVICE_UNAVAILABLE = 503,   // Servidor fora do ar ou em manutenção
}