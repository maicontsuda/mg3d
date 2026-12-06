// Mapeamento unico entre a linha da tabela products (Supabase) e o formato
// usado pelos componentes da loja. Usado pela home e pela pagina de produto.
export function fromDbProduct(item) {
  return {
    ...item,
    desc: item.description || '',
    stock_quantity: Number(item.stock_quantity || 0),
    allow_preorder: item.allow_preorder !== false,
    photo_visible: item.photo_visible !== false,
    admin_file_url: item.admin_file_url || '',
    active: item.active !== false,
  }
}
