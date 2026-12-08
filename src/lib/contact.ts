// Dados de contato num lugar só (Header, Contact e, depois, Hero e Footer).
// NEXT_PUBLIC_*: o Next troca pelo valor real NO BUILD, e ele vai para o HTML público.
// Por isso o número da Vercel precisa ser o fictício antes de publicar.
export const phone = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER ?? "";
export const email = "info@everroof.example";
