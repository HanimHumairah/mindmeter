'use client';

import { useSearchParams, useRouter } from 'next/navigation';
import { calculateResult } from '../utils/result';
import { Suspense } from 'react';

function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const score = parseInt(searchParams.get('score') || '0');
  const result = calculateResult(score);

  const getResultColor = () => {
    if (score <= 7) return 'from-green-500 to-emerald-500';
    if (score <= 15) return 'from-yellow-500 to-orange-500';
    return 'from-red-500 to-pink-500';
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-lg p-8 md:p-12">
        
        {/* Result Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">
            {result.title}
          </h1>
          <div className={`inline-block text-6xl md:text-7xl font-bold bg-linear-to-r ${getResultColor()} bg-clip-text text-transparent mb-2`}>
            {result.percentage}%
          </div>
          <p className="text-gray-600 text-lg">Burnout Risk Level</p>
        </div>

        {/* Explanation */}
        <div className="bg-linear-to-br from-blue-50 to-purple-50 rounded-xl p-8 mb-10">
          <p className="text-gray-700 text-lg leading-relaxed">
            {result.explanation}
          </p>
        </div>

        {/* Recommendations */}
        <div className="mb-10">
          <h2 className="text-2xl font-semibold text-gray-800 mb-6">
            Recommendations
          </h2>
          <div className="space-y-4">
            {result.recommendations.map((recommendation, index) => (
              <div
                key={index}
                className="flex gap-4 p-5 bg-gray-50 rounded-xl border border-gray-200"
              >
                <div className="shrink-0 w-6 h-6 bg-linear-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center text-white font-semibold text-sm">
                  {index + 1}
                </div>
                <p className="text-gray-700">{recommendation}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Disclaimer */}
        <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 mb-10">
          <p className="text-sm text-yellow-800">
            <strong>Note:</strong> This assessment is for informational purposes only and is not a substitute for professional medical or mental health advice.
          </p>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4">
          <button
            onClick={() => router.push('/assessment')}
            className="flex-1 bg-linear-to-r from-blue-600 via-purple-600 to-pink-600 text-white font-semibold text-lg px-8 py-4 rounded-full hover:shadow-xl transition-all hover:scale-105"
          >
            Retake Assessment
          </button>
          <button
            onClick={() => router.push('/')}
            className="flex-1 bg-gray-200 text-gray-700 font-semibold text-lg px-8 py-4 rounded-full hover:bg-gray-300 transition-all"
          >
            Back to Home
          </button>
        </div>
        
      </div>
    </div>
  );
}

export default function ResultPage() {
  return (
    <Suspense fallback={
      <div className="min-h-screen bg-linear-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-purple-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading your results...</p>
        </div>
      </div>
    }>
      <ResultContent />
    </Suspense>
  );
}
