
// Enumeração que define as rotas da API

export const enum Routes {
    LIST = "/api/podcast",
    //para chamar a rota de filter, você precisa passar o nome do podcast como query string, exemplo: /api/podcast/podcast?p=nomeDoPodcast
    FILTER = "/api/podcast/filter",

    CREATE="/api/podcast/add",
    //para chamar a rota de atualizar, você precisa passar o videoId como query string, exemplo: /api/podcast/update?videoId=123
    UPDATE = "/api/podcast/update",
    //para chamar a rota de deletar, você precisa passar o videoId como query string, exemplo: /api/podcast/delete?videoId=123
    DELETE = "/api/podcast/delete"
}