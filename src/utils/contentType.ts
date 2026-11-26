export enum ContentType {
  // Padrão para APIs REST e troca de dados
  JSON = "application/json",
   XML = "application/xml",

  // Textos e Páginas Web
  TEXT = "text/plain",
  HTML = "text/html",
  CSS = "text/css",
  CSV = "text/csv", // Muito usado quando a API gera relatórios para Excel

  // Formulários e Upload de Arquivos
  FORM_URLENCODED = "application/x-www-form-urlencoded", // Formulário HTML simples
  FORM_DATA = "multipart/form-data",                     // Upload de fotos/arquivos

  // Documentos e Arquivos Binários
  PDF = "application/pdf",
  OCTET_STREAM = "application/octet-stream",             // Download de arquivo genérico

  // Imagens
  PNG = "image/png",
  JPEG = "image/jpeg",
  SVG = "image/svg+xml",
}