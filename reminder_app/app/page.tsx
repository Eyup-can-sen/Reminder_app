"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { useAuthStore } from "@/lib/store/auth";
import Cookie from "js-cookie";
import Link from "next/link";

export default function Home() {
  const router = useRouter();

  useEffect(() => {
    useAuthStore.getState().hydrateFromStorage();
    const token = Cookie.get("accessToken");
    if (token) {
      router.push("/dashboard");
    }
  }, [router]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      <div className="text-center max-w-2xl mx-auto px-4">
        <h1 className="text-6xl font-bold text-gray-900 mb-4">📬</h1>
        <h2 className="text-5xl font-bold text-gray-900 mb-4">
          Hatırlatıcı Uygulaması
        </h2>
        <p className="text-xl text-gray-600 mb-8">
          Notlarınızı yazın, hatırlatma tarihleri belirleyin ve otomatik email
          hatırlatmalarını alın.
        </p>

        <div className="space-y-4 mb-12">
          <div className="flex items-start gap-4">
            <span className="text-3xl">✅</span>
            <div className="text-left">
              <h3 className="font-semibold text-gray-900">
                Basit ve Kullanıcı Dostu
              </h3>
              <p className="text-gray-600">
                Sade arayüzü ile kolayca not ekleyin ve yönetin
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-3xl">📧</span>
            <div className="text-left">
              <h3 className="font-semibold text-gray-900">Otomatik Email</h3>
              <p className="text-gray-600">
                Belirttiğiniz tarihlerde otomatik email hatırlatmaları alın
              </p>
            </div>
          </div>
          <div className="flex items-start gap-4">
            <span className="text-3xl">🔒</span>
            <div className="text-left">
              <h3 className="font-semibold text-gray-900">Güvenli</h3>
              <p className="text-gray-600">
                JWT tabanlı authentication ile verileriniz güvenli
              </p>
            </div>
          </div>
        </div>

        <div className="flex gap-4 justify-center">
          <Link
            href="/auth/login"
            className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition"
          >
            Giriş Yapın
          </Link>
          <Link
            href="/auth/register"
            className="px-8 py-3 border-2 border-blue-600 text-blue-600 font-semibold rounded-lg hover:bg-blue-50 transition"
          >
            Kaydol
          </Link>
        </div>

        <div className="mt-12 text-sm text-gray-600">
          <p>
            Open source:
            <a
              href="https://github.com"
              className="text-blue-600 hover:underline ml-1"
            >
              GitHub
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
