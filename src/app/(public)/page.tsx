import { getServerLang } from "@/lib/i18n-server";
import { t } from "@/lib/i18n";

export default async function HomePage() {
  const lang = await getServerLang();
  return (
    <main className="min-h-screen flex flex-col items-center justify-center px-4">
      <div className="text-center space-y-3">
        <h1 className="font-poppins text-3xl font-semibold text-navy">
          Mankhurd Mitra
        </h1>
        <p className="font-poppins text-base text-helper">
          {t(lang, "app.tagline")}
        </p>
      </div>
    </main>
  );
}
