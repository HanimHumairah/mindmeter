import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8 md:p-12">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold text-transparent bg-clip-text bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 mb-6">
            MindMeter
          </h1>
          <p className="text-gray-600 text-lg">
            A simple assessment to help you understand your current stress levels and burnout risk.
          </p>
        </div>
        
        {/* Info Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-12">
          <div className="bg-linear-to-br from-blue-50 to-purple-50 rounded-xl p-6 text-center">
            <div className="text-purple-600 font-semibold text-lg mb-2">⏱️ 2-3 minutes</div>
            <div className="text-gray-600 text-sm">Quick assessment</div>
          </div>
          <div className="bg-linear-to-br from-purple-50 to-pink-50 rounded-xl p-6 text-center">
            <div className="text-purple-600 font-semibold text-lg mb-2">📝 8 questions</div>
            <div className="text-gray-600 text-sm">Easy to answer</div>
          </div>
          <div className="bg-linear-to-br from-pink-50 to-blue-50 rounded-xl p-6 text-center">
            <div className="text-purple-600 font-semibold text-lg mb-2">🔒 Private</div>
            <div className="text-gray-600 text-sm">No data stored</div>
          </div>
        </div>
        
        {/* CTA Button */}
        <div className="text-center">
          <Link
            href="/assessment"
            className="inline-block bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-semibold text-lg px-10 py-4 rounded-full hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Start Assessment
          </Link>
          <p className="text-gray-500 text-sm mt-4">
            No sign-up required
          </p>
        </div>
        
      </div>
    </div>
  );
}
