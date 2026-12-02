import { userClient } from '../lib/supabase.js';

/** Hỏi Supabase xem người giữ token có phải admin không (hàm is_admin() trong CSDL). */
export function createAuthRepository(cfg) {
  return {
    async isAdmin(token) {
      try {
        const { data, error } = await userClient(cfg, token).rpc('is_admin');
        return !error && data === true;
      } catch (e) {
        // Không kiểm tra được thì coi như không phải admin, nhưng ghi lý do vào log để tìm lỗi (ví dụ Node quá cũ, thiếu cấu hình).
        console.error('[auth] Không kiểm tra được quyền admin:', e?.message);
        return false;
      }
    },
  };
}
