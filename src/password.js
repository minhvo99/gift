export const PARTS = ['1503', 'IUPE']

// Bỏ dấu tiếng Việt (bộ gõ Telex/VNI) và ký tự lạ, viết hoa hết
export const toCode = (text) =>
  text
    .normalize('NFD')
    .replace(/đ/gi, 'D')
    .toUpperCase()
    .replace(/[^A-Z0-9]/g, '')
