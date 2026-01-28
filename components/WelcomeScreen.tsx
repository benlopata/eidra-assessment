'use client';

interface WelcomeScreenProps {
  onContinue: () => void;
}

export default function WelcomeScreen({ onContinue }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-green-700 flex flex-col px-6 py-12">
      {/* Logo */}
      <div>
        <img src="/images/logo.png" alt="Munchies" className="h-8" />
      </div>

      {/* Main content */}
      <div className="flex-1 flex flex-col justify-center">
        <h1 className="text-5xl font-bold text-white leading-tight mb-4">
          Treat<br />yourself.
        </h1>
        <p className="text-green-100 text-lg">
          Find the best restaurants in your city and get it delivered to your place!
        </p>
      </div>

      {/* Continue button */}
      <button
        onClick={onContinue}
        className="w-full py-4 rounded-full border-2 border-white text-white text-lg font-medium hover:bg-white hover:text-green-700 transition-colors"
      >
        Continue
      </button>
    </div>
  );
}
