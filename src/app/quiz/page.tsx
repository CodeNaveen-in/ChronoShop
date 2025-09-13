"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { GameHeader } from "@/components/game-header";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  CardFooter
} from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { BookOpen, CheckCircle, XCircle, Home, RefreshCw } from "lucide-react";
import allQuizQuestions from "@/lib/quiz-questions.json";

interface Question {
  id: string;
  category: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

type QuizState = "not-started" | "in-progress" | "finished";

const shuffleArray = (array: any[]) => {
  return [...array].sort(() => Math.random() - 0.5);
};

export default function QuizPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [quizState, setQuizState] = useState<QuizState>("not-started");

  const quizQuestions = useMemo(() => {
    return shuffleArray(allQuizQuestions).slice(0, 20);
  }, []);

  const startQuiz = () => {
    setQuestions(quizQuestions);
    setCurrentQuestionIndex(0);
    setScore(0);
    setSelectedAnswer(null);
    setIsAnswered(false);
    setQuizState("in-progress");
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (isAnswered) return;

    setSelectedAnswer(answerIndex);
    setIsAnswered(true);

    if (answerIndex === questions[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    setIsAnswered(false);
    setSelectedAnswer(null);
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizState("finished");
    }
  };
  
  if (quizState === "not-started") {
    return (
      <div className="flex flex-col h-full bg-secondary text-primary-foreground">
        <GameHeader />
        <main className="flex-1 overflow-auto p-4 md:p-8 flex items-center justify-center">
          <Card className="w-full max-w-xl text-center">
            <CardHeader>
              <CardTitle className="text-3xl flex items-center justify-center gap-3">
                <BookOpen className="w-8 h-8" />
                Horology Quiz
              </CardTitle>
              <CardDescription className="text-card-foreground/80">
                Test your knowledge about the world of watches.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <p className="mb-6 text-card-foreground/80">
                You will be asked 20 questions covering watch history, mechanics, and famous brands. Good luck!
              </p>
              <Button onClick={startQuiz} size="lg">
                Start Quiz
              </Button>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  if (quizState === "finished") {
     return (
      <div className="flex flex-col h-full bg-secondary text-primary-foreground">
        <GameHeader />
        <main className="flex-1 overflow-auto p-4 md:p-8 flex items-center justify-center">
          <Card className="w-full max-w-xl text-center">
            <CardHeader>
              <CardTitle className="text-3xl">Quiz Complete!</CardTitle>
              <CardDescription className="text-card-foreground/80">
                You've completed the horology quiz.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <p className="text-6xl font-bold">
                {score} / {questions.length}
              </p>
              <p className="text-2xl font-headline">Correct</p>
              <div className="flex justify-center gap-4">
                 <Button onClick={startQuiz}>
                    <RefreshCw className="mr-2"/>
                    Play Again
                 </Button>
                 <Button asChild variant="outline">
                    <Link href="/dashboard">
                        <Home className="mr-2"/>
                        Dashboard
                    </Link>
                 </Button>
              </div>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }
  
  if (questions.length === 0) return null;
  const currentQuestion = questions[currentQuestionIndex];

  return (
    <div className="flex flex-col h-full bg-secondary text-primary-foreground">
      <GameHeader />
      <main className="flex-1 overflow-auto p-4 md:p-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 space-y-4">
             <div className="text-center">
                <h1 className="font-headline text-4xl md:text-5xl font-bold tracking-tight">
                    Horology Quiz
                </h1>
                <p className="mt-2 text-lg text-primary-foreground/80">
                   Question {currentQuestionIndex + 1} of {questions.length}
                </p>
             </div>
            <Progress value={((currentQuestionIndex + 1) / questions.length) * 100} className="w-full"/>
          </div>

          <Card>
            <CardHeader>
              <CardDescription>Category: {currentQuestion.category}</CardDescription>
              <CardTitle className="text-2xl leading-relaxed">{currentQuestion.question}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentQuestion.options.map((option, index) => {
                  const isCorrect = index === currentQuestion.correctAnswer;
                  const isSelected = index === selectedAnswer;
                  let buttonClass = "";
                  
                  if (isAnswered) {
                      if(isCorrect) buttonClass = "bg-green-500 hover:bg-green-500/90 text-white border-green-700"
                      else if (isSelected && !isCorrect) buttonClass = "bg-red-500 hover:bg-red-500/90 text-white border-red-700"
                  }

                  return (
                    <Button
                      key={index}
                      onClick={() => handleAnswerSelect(index)}
                      disabled={isAnswered}
                      variant="outline"
                      className={`h-auto whitespace-normal justify-start text-left text-base py-4 ${buttonClass}`}
                    >
                      {option}
                    </Button>
                  );
                })}
              </div>

              {isAnswered && (
                <Alert className={`${selectedAnswer === currentQuestion.correctAnswer ? "border-green-700 bg-green-500/10" : "border-red-700 bg-red-500/10"} border-2`}>
                    {selectedAnswer === currentQuestion.correctAnswer ? (
                         <CheckCircle className="h-4 w-4 text-green-500" />
                    ) : (
                         <XCircle className="h-4 w-4 text-red-500" />
                    )}
                  <AlertTitle className="font-bold">{selectedAnswer === currentQuestion.correctAnswer ? 'Correct!' : 'Incorrect'}</AlertTitle>
                  <AlertDescription>
                    {currentQuestion.explanation}
                  </AlertDescription>
                </Alert>
              )}

            </CardContent>
            {isAnswered && (
                <CardFooter>
                     <Button onClick={handleNextQuestion} className="w-full">
                        {currentQuestionIndex < questions.length - 1 ? "Next Question" : "Finish Quiz"}
                    </Button>
                </CardFooter>
            )}
          </Card>
        </div>
      </main>
    </div>
  );
}
