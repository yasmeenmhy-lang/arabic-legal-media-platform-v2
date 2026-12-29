import { cookies } from "next/headers";
import { createHash } from "crypto";

export const ADMIN_COOKIE_NAME = "admin_session";

// قرار معتمد (التسليم المؤسسي): لا كلمة مرور احتياطية في الكود — تُضبط
// ADMIN_PASSWORD في بيئة التشغيل، وبغيابها يُرفض الدخول للوحة المدير وحدها
// ولا تتأثر بقية المنصة.
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD ?? "";

export function getAdminSessionToken() {
  return createHash("sha256").update(`admin-dashboard:${ADMIN_PASSWORD}`).digest("hex");
}

export function isAdminPasswordValid(password: string) {
  return ADMIN_PASSWORD.length > 0 && password === ADMIN_PASSWORD;
}

export function isAdminAuthenticated() {
  const token = cookies().get(ADMIN_COOKIE_NAME)?.value;
  return ADMIN_PASSWORD.length > 0 && Boolean(token) && token === getAdminSessionToken();
}
