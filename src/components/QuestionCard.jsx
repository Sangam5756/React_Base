import { ThumbsUp, ThumbsDown, MessageCircle, Clock } from 'lucide-react';
import { formatDate } from '../utils/date';

export const QuestionCard = ({ question }) => (
    <div className="bg-white rounded-lg shadow hover:shadow-md transition p-6 cursor-pointer">
        <div className="flex items-start justify-between mb-3">
            <h2 className="text-xl font-semibold text-gray-900 flex-1 hover:text-blue-600 transition">
                {question.title}
            </h2>
        </div>
        <p className="text-gray-700 mb-4">{question.body}</p>

        <div className="flex items-center justify-between text-sm">
            <div className="flex items-center gap-4">
                <div className="flex items-center gap-1 text-gray-600">
                    <ThumbsUp className="w-4 h-4" />
                    <span>{question.likes}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                    <ThumbsDown className="w-4 h-4" />
                    <span>{question.dislikes}</span>
                </div>
                <div className="flex items-center gap-1 text-gray-600">
                    <MessageCircle className="w-4 h-4" />
                    <span>{question.replies} replies</span>
                </div>
            </div>

            <div className="flex items-center gap-3 text-gray-500">
                <span className="font-medium text-blue-600">@{question.userId.username}</span>
                <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    <span>{formatDate(question.createdAt)}</span>
                </div>
            </div>
        </div>
    </div>
);
