import React, { useState } from 'react';
import { useQuestions } from '../hooks/useQuestions';
import { QuestionCard } from './QuestionCard';

export default function QuestionFeed() {
    const { questions, loading } = useQuestions();
    const [filter, setFilter] = useState('all');

    const filteredQuestions = questions.filter(q => {
        if (filter === 'all') return true;
        if (filter === 'answered') return q.replies > 0;
        if (filter === 'unanswered') return q.replies === 0;
        return true;
    });

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-50 flex items-center justify-center">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Loading questions...</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Header */}
            <div className="bg-white border-b">
                <div className="max-w-4xl mx-auto px-4 py-6">
                    <h1 className="text-3xl font-bold text-gray-900 mb-2">Question Feed</h1>
                    <p className="text-gray-600">Browse and engage with community questions</p>
                </div>
            </div>

            {/* Filter Bar */}
            <div className="max-w-4xl mx-auto px-4 py-4 flex gap-2">
                {['all', 'answered', 'unanswered'].map(f => (
                    <button
                        key={f}
                        onClick={() => setFilter(f)}
                        className={`px-4 py-2 rounded-lg font-medium transition ${filter === f ? 'bg-blue-600 text-white' : 'bg-white text-gray-700 hover:bg-gray-100'
                            }`}
                    >
                        {f.charAt(0).toUpperCase() + f.slice(1)} Questions
                    </button>
                ))}
            </div>

            {/* Questions List */}
            <div className="max-w-4xl mx-auto px-4 pb-8 space-y-4">
                {filteredQuestions.length > 0 ? (
                    filteredQuestions.map(q => <QuestionCard key={q._id} question={q} />)
                ) : (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">No questions found</p>
                    </div>
                )}
            </div>
        </div>
    );
}
