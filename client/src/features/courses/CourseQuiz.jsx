import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useCourses } from '../../context/CourseContext';
import MainLayout from '../../layouts/MainLayout';
import { CheckCircle, XCircle, RefreshCw, Award, ChevronLeft } from 'lucide-react';

export default function CourseQuiz() {
    const { courseId } = useParams();
    const { getCourse } = useCourses();
    const course = getCourse(courseId);
    const quiz = course?.quiz;

    const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
    const [answers, setAnswers] = useState({}); // { 0: 1, 1: 2 }
    const [showResult, setShowResult] = useState(false);

    if (!course || !quiz) {
        return <MainLayout><div className="p-8 text-center">Quiz tidak ditemukan</div></MainLayout>;
    }

    const handleOptionSelect = (optionIdx) => {
        setAnswers({ ...answers, [currentQuestionIdx]: optionIdx });
    };

    const handleNext = () => {
        if (currentQuestionIdx < quiz.questions.length - 1) {
            setCurrentQuestionIdx(curr => curr + 1);
        } else {
            setShowResult(true);
        }
    };

    const calculateScore = () => {
        let correct = 0;
        quiz.questions.forEach((q, idx) => {
            if (answers[idx] === q.correctAnswer) correct++;
        });
        return Math.round((correct / quiz.questions.length) * 100);
    };

    const handleRetry = () => {
        setAnswers({});
        setCurrentQuestionIdx(0);
        setShowResult(false);
    }

    if (showResult) {
        const score = calculateScore();
        return (
            <MainLayout>
                <div className="max-w-3xl mx-auto px-4 py-16 text-center">
                    <div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
                        <div className="inline-flex p-4 rounded-full bg-blue-100 text-blue-600 mb-6">
                            <Award className="h-12 w-12" />
                        </div>
                        <h1 className="text-3xl font-bold text-gray-900 mb-2">Hasil Quiz Kamu</h1>
                        <p className="text-gray-500 mb-8">{course.title}</p>

                        <div className="text-6xl font-extrabold text-gray-900 mb-4">{score}</div>
                        <p className={`text-lg font-medium mb-8 ${score >= 70 ? 'text-green-600' : 'text-red-600'}`}>
                            {score >= 70 ? 'Selamat! Kamu lulus quiz ini.' : 'Jangan menyerah, coba lagi yuk!'}
                        </p>

                        <div className="flex justify-center space-x-4">
                            <button onClick={handleRetry} className="flex items-center px-6 py-3 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 font-medium">
                                <RefreshCw className="h-5 w-5 mr-2" /> Ulangi Quiz
                            </button>
                            <Link to="/courses" className="flex items-center px-6 py-3 bg-blue-600 rounded-lg text-white hover:bg-blue-700 font-medium">
                                <CheckCircle className="h-5 w-5 mr-2" /> Selesai
                            </Link>
                        </div>
                    </div>
                </div>
            </MainLayout>
        )
    }

    const currentQuestion = quiz.questions[currentQuestionIdx];
    const isSelected = answers[currentQuestionIdx] !== undefined;

    return (
        <MainLayout>
            <div className="max-w-3xl mx-auto px-4 py-12">
                <Link to={`/courses/${courseId}`} className="text-sm text-gray-500 hover:text-blue-600 flex items-center mb-6">
                    <ChevronLeft className="h-4 w-4 mr-1" /> Batalkan Quiz
                </Link>

                <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden">
                    {/* Progress Bar */}
                    <div className="bg-gray-100 h-2 w-full">
                        <div
                            className="bg-blue-600 h-2 transition-all duration-300"
                            style={{ width: `${((currentQuestionIdx + 1) / quiz.questions.length) * 100}%` }}
                        ></div>
                    </div>

                    <div className="p-8">
                        <div className="flex justify-between items-center mb-8">
                            <span className="text-sm font-semibold text-gray-400 uppercase tracking-widest">
                                Soal {currentQuestionIdx + 1} / {quiz.questions.length}
                            </span>
                            <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs font-bold">
                                {course.category}
                            </span>
                        </div>

                        <h2 className="text-2xl font-bold text-gray-900 mb-8 leading-relaxed">
                            {currentQuestion.question}
                        </h2>

                        <div className="space-y-4">
                            {currentQuestion.options.map((option, idx) => (
                                <button
                                    key={idx}
                                    onClick={() => handleOptionSelect(idx)}
                                    className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-200 flex items-center ${answers[currentQuestionIdx] === idx
                                        ? 'border-blue-600 bg-blue-50 text-blue-700'
                                        : 'border-gray-200 hover:border-blue-300 text-gray-700'
                                        }`}
                                >
                                    <div className={`h-6 w-6 rounded-full border-2 mr-4 flex items-center justify-center flex-shrink-0 ${answers[currentQuestionIdx] === idx ? 'border-blue-600 bg-blue-600' : 'border-gray-300'
                                        }`}>
                                        {answers[currentQuestionIdx] === idx && <div className="h-2 w-2 bg-white rounded-full" />}
                                    </div>
                                    <span className="font-medium text-lg">{option}</span>
                                </button>
                            ))}
                        </div>

                        <div className="mt-10 flex justify-end">
                            <button
                                onClick={handleNext}
                                disabled={!isSelected}
                                className={`px-8 py-3 rounded-lg font-bold text-white transition-all ${isSelected
                                    ? 'bg-blue-600 hover:bg-blue-700 shadow-lg hover:shadow-blue-500/30'
                                    : 'bg-gray-300 cursor-not-allowed'
                                    }`}
                            >
                                {currentQuestionIdx === quiz.questions.length - 1 ? 'Selesai & Lihat Skor' : 'Lanjut Soal Berikutnya'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        </MainLayout>
    );
}
