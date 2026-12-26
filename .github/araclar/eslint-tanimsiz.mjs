// oyun/ derlenmiş pakettir (yap.py kendi denetiminden geçirir), burada taranmaz.
// Yalnızca "tanımlanmamış ad kullanıldı" türü çökme hatalarını arar (yazım biçimine karışmaz).
import html from "eslint-plugin-html"; import globals from "globals";
const g = { ...globals.browser, ...globals.serviceworker, gtag: "readonly", Astronomy: "readonly", supabase: "readonly", dataLayer: "writable", AYEK: "readonly", AYAD: "readonly", REPORTS: "readonly", AYGORSEL: "readonly", AYCARK: "readonly" };
export default [{ ignores: ["**/node_modules/**", "**/.github/**", "**/*.min.js", "wheel.js", "oyun/**"] }, { files: ["**/*.js", "**/*.html"], plugins: { html }, languageOptions: { sourceType: "script", ecmaVersion: 2023, globals: g }, linterOptions: { reportUnusedDisableDirectives: "off" }, rules: { "no-undef": "error", "no-const-assign": "error", "no-dupe-args": "error", "no-func-assign": "error" } }];
