import Link from "next/link";
import { menu } from "@/data/menu";

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-white flex flex-col items-center justify-center p-8 font-sans">
      <div className="max-w-2xl w-full space-y-8 text-center">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold tracking-tighter text-skillet-gold">
            {menu.meta.restaurantName}
          </h1>
          <p className="text-xl text-neutral-400">Digital Menu System v1.0</p>
        </div>

        <div className="bg-neutral-900 border border-neutral-800 rounded-xl p-8 space-y-6 text-left">
          <h2 className="text-2xl font-semibold text-white">Setup Instructions</h2>

          <ol className="list-decimal list-inside space-y-4 text-neutral-300">
            <li>
              Connect your TV/Display to a reliable internet connection.
            </li>
            <li>
              Use a browser (Chrome, Safari, Silk) on the TV.
            </li>
            <li>
              Navigate to the Display URL below.
            </li>
            <li>
              <strong>Interact with the page once</strong> (click or tap) to allow auto-play video/audio if needed.
            </li>
            <li>
              Set browser to <strong>Full Screen</strong> (F11 on PC).
            </li>
          </ol>

          <div className="pt-4">
            <Link
              href="/display"
              className="block w-full text-center bg-skillet-gold hover:bg-yellow-400 text-skillet-dark font-bold text-xl py-4 rounded-lg transition-colors"
            >
              Launch Menu Display →
            </Link>
          </div>
        </div>

        <p className="text-sm text-neutral-500">
          Last Updated: {menu.meta.lastUpdated}
        </p>
      </div>
    </main>
  );
}
