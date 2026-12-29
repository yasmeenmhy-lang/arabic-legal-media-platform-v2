import { createHash } from "crypto";
import { cookies } from "next/headers";

export const DIRECTOR_COOKIE_NAME = "director_session";
// قرار معتمد (التسليم المؤسسي): لا كلمة مرور احتياطية في الكود — تُضبط
// DIRECTOR_PASSWORD في بيئة التشغيل، وبغيابها يُرفض الدخول للوحة التقارير وحدها.
const DIRECTOR_PASSWORD = process.env.DIRECTOR_PASSWORD ?? "";

export function getDirectorSessionToken() {
  return createHash("sha256").update(`director-dashboard:${DIRECTOR_PASSWORD}`).digest("hex");
}

export function isDirectorPasswordValid(password: string) {
  return DIRECTOR_PASSWORD.length > 0 && password === DIRECTOR_PASSWORD;
}

export function isDirectorAuthenticated() {
  return DIRECTOR_PASSWORD.length > 0 && cookies().get(DIRECTOR_COOKIE_NAME)?.value === getDirectorSessionToken();
}
