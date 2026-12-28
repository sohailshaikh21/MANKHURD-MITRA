import { getServerLang } from "@/lib/i18n-server";
import { t } from "@/lib/i18n";
import { LangTestClient } from "./LangTestClient";

const TEST_KEYS = [
  "app.tagline",
  "common.getStarted",
  "lang.title",
  "role.title",
  "login.title",
];

export default async function LangTestPage() {
  const lang = await getServerLang();

  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="bg-white border border-border rounded-xl shadow-soft p-6">
          <h1 className="font-poppins text-2xl font-semibold text-navy">
            Language System Test
          </h1>
          <p className="font-poppins text-sm text-helper mt-1">
            Server lang: {lang}
          </p>
          <div className="mt-6 space-y-2">
            <h2 className="font-poppins font-semibold text-navy">Server-rendered strings</h2>
            <ul className="list-disc pl-5 font-poppins text-text-main space-y-1">
              {TEST_KEYS.map((k) => (
                <li key={k}>
                  <code className="text-xs text-helper mr-2">{k}:</code>
                  {t(lang, k)}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <LangTestClient keys={TEST_KEYS} />
      </div>
    </main>
  );
}
