export enum HttpMethod {
  GET = "GET",         // Buscar/listar dados
  POST = "POST",       // Criar um novo registro
  PUT = "PUT",         // Atualizar um registro por completo
  PATCH = "PATCH",     // Atualizar apenas um campo específico do registro
  DELETE = "DELETE",   // Remover um registro
  OPTIONS = "OPTIONS", // Usado pelo navegador para checar permissões (CORS)
  HEAD = "HEAD",       // Igual ao GET, mas retorna apenas os cabeçalhos (sem body)
}