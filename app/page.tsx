
"use client";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gray-100 p-6">

      <div className="bg-white rounded-2xl shadow-lg p-10 max-w-md w-full text-center">

        <div className="text-5xl mb-5">
          💬
        </div>

        <h1 className="text-2xl font-bold text-gray-900 mb-3">
          WhatsApp Integration
        </h1>

        <p className="text-gray-500 mb-8">
          Connect your WhatsApp Business account
          to your chatbot.
        </p>

        <button
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-4 rounded-xl transition"
          onClick={() => alert("WhatsApp signup will be connected in the next step!")}
        >
          Connect WhatsApp
        </button>

        <p className="text-xs text-gray-400 mt-6">
          Secure connection powered by Meta
        </p>

      </div>

    </main>
  );
}
