import React, { useMemo, useState } from "react";
import "./App.css";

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

function App() {
  const [field, setField] = useState("すべて");
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState(null);
  const [answered, setAnswered] = useState(false);
  const [history, setHistory] = useState([]);
  const [showResult, setShowResult] = useState(false);

  const questions = useMemo(() => {
    return field === "すべて" ? QUESTIONS : QUESTIONS.filter(q => q.field === field);
  }, [field]);

  const current = questions[index];
  const score = history.filter(h => h.correct).length;
  const accuracy = history.length ? Math.round((score / history.length) * 100) : 0;
  const progress = questions.length ? Math.round(((index + 1) / questions.length) * 100) : 0;
  const wrongAnswers = history.filter(h => !h.correct);

  const resetQuiz = () => {
    setIndex(0);
    setSelected(null);
    setAnswered(false);
    setHistory([]);
    setShowResult(false);
  };

  const changeField = (newField) => {
    setField(newField);
    resetQuiz();
  };

  const selectAnswer = (choiceIndex) => {
    if (answered) return;
    const isCorrect = choiceIndex === current.answer;
    setSelected(choiceIndex);
    setAnswered(true);
    setHistory(prev => [...prev, { id: current.id, correct: isCorrect, selected: choiceIndex }]);
  };

  const nextQuestion = () => {
    if (index < questions.length - 1) {
      setIndex(prev => prev + 1);
      setSelected(null);
      setAnswered(false);
    } else {
      setShowResult(true);
    }
  };

  if (!current) {
    return <div className="page"><div className="card">No questions found.</div></div>;
  }

  return (
    <div className="page">
      <div className="container">
        <header className="hero">
          <div>
            <p className="label">📘 ITパスポート試験対策トレーニング</p>
            <h1>過去問形式クイズアプリ</h1>
            <p className="subtitle">分野別に問題を解いて、解説を見ながら復習できます。</p>
          </div>
          <div className="scoreBox">
            <p>正答率</p>
            <strong>{accuracy}%</strong>
            <span>{score} / {history.length} 問正解</span>
          </div>
        </header>

        <section className="card">
          <h2 className="sectionTitle">🔎 出題分野</h2>
          <div className="filterButtons">
            {FIELDS.map(f => (
              <button
                key={f}
                className={field === f ? "filter active" : "filter"}
                onClick={() => changeField(f)}
              >
                {f}
              </button>
            ))}
          </div>
        </section>

        {!showResult ? (
          <main className="card quizCard">
            <div className="chips">
              <span>{current.field}</span>
              <span>{current.category}</span>
              <span>{current.difficulty}</span>
            </div>

            <div className="progressOuter">
              <div className="progressInner" style={{ width: `${progress}%` }}></div>
            </div>
            <p className="questionCount">問題 {index + 1} / {questions.length}</p>

            <h2 className="questionText">{current.question}</h2>

            <div className="choices">
              {current.choices.map((choice, i) => {
                const isCorrect = i === current.answer;
                const isSelected = selected === i;
                const className = answered && isCorrect
                  ? "choice correct"
                  : answered && isSelected && !isCorrect
                    ? "choice wrong"
                    : "choice";

                return (
                  <button key={`${current.id}-${i}`} className={className} onClick={() => selectAnswer(i)}>
                    <span>{String.fromCharCode(65 + i)}. {choice}</span>
                    {answered && isCorrect && <b>○</b>}
                    {answered && isSelected && !isCorrect && <b>×</b>}
                  </button>
                );
              })}
            </div>

            {answered && (
              <div className="explanation">
                <h3>{selected === current.answer ? "正解！" : "不正解"}</h3>
                <p>{current.explanation}</p>
              </div>
            )}

            <div className="actions">
              <button className="outlineBtn" onClick={resetQuiz}>↻ 最初から</button>
              <button className="mainBtn" onClick={nextQuestion} disabled={!answered}>
                {index === questions.length - 1 ? "結果を見る" : "次の問題へ"}
              </button>
            </div>
          </main>
        ) : (
          <section className="card resultCard">
            <div className="trophy">🏆</div>
            <h2>トレーニング完了！</h2>
            <p>結果：{score} / {questions.length} 問正解（正答率 {accuracy}%）</p>

            <div className="reviewBox">
              <h3>復習ポイント</h3>
              {wrongAnswers.length === 0 ? (
                <p>全問正解です。この調子で本番形式の問題数を増やしましょう。</p>
              ) : (
                <ul>
                  {wrongAnswers.slice(0, 20).map(h => {
                    const q = questions.find(item => item.id === h.id);
                    return <li key={h.id}>{q.category}：{q.question}</li>;
                  })}
                </ul>
              )}
            </div>

            <button className="mainBtn" onClick={resetQuiz}>もう一度挑戦する</button>
          </section>
        )}
      </div>
    </div>
  );
}

export default App;
