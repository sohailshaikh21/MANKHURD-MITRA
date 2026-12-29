import { AuthTestClient } from "./AuthTestClient";

export default function AuthTestPage() {
  return (
    <main className="min-h-screen p-6 md:p-10">
      <div className="max-w-xl mx-auto">
        <AuthTestClient />
      </div>
    </main>
  );
}