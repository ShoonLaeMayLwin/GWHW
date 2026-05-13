import React, { useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const QUESTION_BANK = [
  {
    field: "ストラテジ系",
    category: "経営戦略",
    difficulty: "基本",
    question: "企業の強み・弱み、外部環境の機会・脅威を整理して分析する手法はどれか。",
    choices: ["PPM分析", "SWOT分析", "ABC分析", "PERT図"],
    answer: 1,
    explanation: "SWOT分析は、Strengths・Weaknesses・Opportunities・Threatsを分析する手法です。"
  },
  {
    field: "マネジメント系",
    category: "プロジェクト管理",
    difficulty: "基本",
    question: "プロジェクトの進捗管理によく利用される図はどれか。",
    choices: ["ER図", "DFD", "ガントチャート", "クラス図"],
    answer: 2,
    explanation: "ガントチャートは作業進捗を管理するための図です。"
  },
  {
    field: "テクノロジ系",
    category: "ネットワーク",
    difficulty: "基本",
    question: "Webページ閲覧で主に利用されるプロトコルはどれか。",
    choices: ["SMTP", "HTTP", "FTP", "POP3"],
    answer: 1,
    explanation: "HTTPはWeb通信で利用される代表的なプロトコルです。"
  },
  {
    field: "テクノロジ系",
    category: "セキュリティ",
    difficulty: "標準",
    question: "パスワードに加えてSMS認証を使う方式はどれか。",
    choices: ["暗号化", "多要素認証", "バックアップ", "VPN"],
    answer: 1,
    explanation: "複数要素を利用する認証方式を多要素認証と呼びます。"
  },
  {
    field: "テクノロジ系",
    category: "データベース",
    difficulty: "標準",
    question: "表の行を一意に識別するキーはどれか。",
    choices: ["外部キー", "主キー", "インデックス", "ビュー"],
    answer: 1,
    explanation: "主キーは各レコードを一意に識別します。"
  },
  {
    field: "ストラテジ系",
    category: "企業活動",
    difficulty: "基本",
    question: "商品の市場シェアと成長率から事業を分析する手法はどれか。",
    choices: ["SWOT分析", "PPM", "KPI", "CSR"],
    answer: 1,
    explanation: "PPMは市場成長率とシェアから分析します。"
  },
  {
    field: "マネジメント系",
    category: "システム開発",
    difficulty: "標準",
    question: "システム開発工程で、利用者の要求を整理する工程はどれか。",
    choices: ["テスト", "運用", "要件定義", "保守"],
    answer: 2,
    explanation: "要件定義では必要機能を整理します。"
  },
  {
    field: "テクノロジ系",
    category: "AI・データ活用",
    difficulty: "標準",
    question: "教師あり学習で利用されるデータはどれか。",
    choices: ["ラベル付きデータ", "暗号化データ", "圧縮データ", "ログデータのみ"],
    answer: 0,
    explanation: "教師あり学習では正解ラベル付きデータを使用します。"
  },
  {
    field: "テクノロジ系",
    category: "ハードウェア",
    difficulty: "基本",
    question: "CPUの性能指標として用いられるものはどれか。",
    choices: ["クロック周波数", "解像度", "dpi", "ビットレート"],
    answer: 0,
    explanation: "クロック周波数はCPU性能指標の一つです。"
  },
  {
    field: "ストラテジ系",
    category: "法務",
    difficulty: "標準",
    question: "個人情報保護法で適切なものはどれか。",
    choices: ["無断公開してよい", "適切な管理が必要", "自由に販売可能", "保存不要"],
    answer: 1,
    explanation: "個人情報は適切に管理する必要があります。"
  }
];

const QUESTIONS = Array.from({ length: 1500 }, (_, i) => {
  const base = QUESTION_BANK[i % QUESTION_BANK.length];

  return {
    ...base,
    id: i + 1,
    question: `【${i + 1}問目】 ${base.question}`
  };
});

const FIELDS = ["すべて", "ストラテジ系", "マネジメント系", "テクノロジ系"];

export default function ITPassportQuizApp() {
  const [field, setField] = useState("すべて");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [score, setScore] = useState(0);
  const [history, setHistory] = useState([]);

  const questions = useMemo(() => {
    const filtered = field === "すべて" ? QUESTIONS : QUESTIONS.filter(q => q.field === field);
    return filtered;
  }, [field]);

  const current = questions[index] || questions[0];
  const progress = questions.length ? Math.round(((index + 1) / questions.length) * 100) : 0;
  const finished = history.length === questions.length && answered;

  const selectAnswer = (choiceIndex) => {
    if (answered) return;
    setSelected(choiceIndex);
    setAnswered(true);
    const isCorrect = choiceIndex === current.answer;
    if (isCorrect) setScore(prev => prev + 1);
    setHistory(prev => [...prev, { id: current.id, correct: isCorrect, selected: choiceIndex }]);
  };

  const nextQuestion = () => {
    if (index < questions.length - 1) {
      setIndex(prev => prev + 1);
      setSelected(null);
      setAnswered(false);
    }
  };

  const resetQuiz = () => {
    setIndex(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setHistory([]);
  };

  const changeField = (newField) => {
    setField(newField);
    setIndex(0);
    setSelected(null);
    setAnswered(false);
    setScore(0);
    setHistory([]);
  };

  const accuracy = history.length ? Math.round((score / history.length) * 100) : 0;

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8 text-slate-900">
      <div className="mx-auto max-w-4xl space-y-6">
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-3xl bg-white p-6 shadow-sm border"
        >
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <div className="flex items-center gap-2 text-sm font-medium text-slate-500">
                <span>📘</span>
                ITパスポート試験対策トレーニング
              </div>
              <h1 className="mt-2 text-2xl md:text-4xl font-bold tracking-tight">
                過去問形式クイズアプリ
              </h1>
              <p className="mt-2 text-slate-600">
                分野別に問題を解いて、解説を見ながら復習できます。
              </p>
            </div>
            <Card className="rounded-2xl">
              <CardContent className="p-4 text-center">
                <div className="text-sm text-slate-500">正答率</div>
                <div className="text-3xl font-bold">{accuracy}%</div>
                <div className="text-xs text-slate-500">{score} / {history.length} 問正解</div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        <Card className="rounded-3xl shadow-sm">
          <CardContent className="p-5 space-y-4">
            <div className="flex items-center gap-2 font-semibold">
              <span>🔎</span>
              出題分野
            </div>
            <div className="flex flex-wrap gap-2">
              {FIELDS.map(f => (
                <Button
                  key={f}
                  variant={field === f ? "default" : "outline"}
                  className="rounded-full"
                  onClick={() => changeField(f)}
                >
                  {f}
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>

        {!finished ? (
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.2 }}
            >
              <Card className="rounded-3xl shadow-sm overflow-hidden">
                <CardContent className="p-6 md:p-8 space-y-6">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-sm">
                      <span className="rounded-full bg-slate-100 px-3 py-1">{current.field}</span>
                      <span className="rounded-full bg-slate-100 px-3 py-1">{current.category}</span>
                      <span className="rounded-full bg-slate-100 px-3 py-1">{current.difficulty}</span>
                    </div>
                    <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
                      <div className="h-full bg-slate-900 transition-all" style={{ width: `${progress}%` }} />
                    </div>
                    <div className="text-sm text-slate-500">問題 {index + 1} / {questions.length}</div>
                  </div>

                  <h2 className="text-xl md:text-2xl font-bold leading-relaxed">
                    {current.question}
                  </h2>

                  <div className="grid gap-3">
                    {current.choices.map((choice, i) => {
                      const isCorrect = i === current.answer;
                      const isSelected = selected === i;
                      const showCorrect = answered && isCorrect;
                      const showWrong = answered && isSelected && !isCorrect;

                      return (
                        <button
                          key={choice}
                          onClick={() => selectAnswer(i)}
                          className={`flex items-center justify-between rounded-2xl border p-4 text-left transition hover:bg-slate-50 ${
                            showCorrect ? "border-green-500 bg-green-50" : showWrong ? "border-red-500 bg-red-50" : "bg-white"
                          }`}
                        >
                          <span className="font-medium">{String.fromCharCode(65 + i)}. {choice}</span>
                          {showCorrect && <span className="text-green-600 font-bold">○</span>}
                          {showWrong && <span className="text-red-600 font-bold">×</span>}
                        </button>
                      );
                    })}
                  </div>

                  {answered && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="rounded-2xl bg-slate-100 p-4"
                    >
                      <div className="font-bold mb-1">
                        {selected === current.answer ? "正解！" : "不正解"}
                      </div>
                      <p className="text-slate-700 leading-relaxed">{current.explanation}</p>
                    </motion.div>
                  )}

                  <div className="flex justify-between gap-3">
                    <Button variant="outline" className="rounded-full" onClick={resetQuiz}>
                      <span className="mr-2">↻</span>
                      最初から
                    </Button>
                    <Button className="rounded-full" onClick={nextQuestion} disabled={!answered || index === questions.length - 1}>
                      次の問題へ
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </AnimatePresence>
        ) : (
          <Card className="rounded-3xl shadow-sm">
            <CardContent className="p-8 text-center space-y-5">
              <div className="text-5xl">🏆</div>
              <h2 className="text-3xl font-bold">トレーニング完了！</h2>
              <p className="text-slate-600">結果：{score} / {questions.length} 問正解（正答率 {accuracy}%）</p>
              <div className="rounded-2xl bg-slate-100 p-4 text-left">
                <div className="font-bold mb-2">復習ポイント</div>
                <ul className="list-disc pl-5 space-y-1 text-slate-700">
                  {history.filter(h => !h.correct).length === 0 ? (
                    <li>全問正解です。この調子で本番形式の問題数を増やしましょう。</li>
                  ) : (
                    history.filter(h => !h.correct).map(h => {
                      const q = questions.find(item => item.id === h.id);
                      return <li key={h.id}>{q.category}：{q.question}</li>;
                    })
                  )}
                </ul>
              </div>
              <Button className="rounded-full" onClick={resetQuiz}>
                もう一度挑戦する
              </Button>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
