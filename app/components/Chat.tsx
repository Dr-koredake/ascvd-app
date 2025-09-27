"use client";

import { useState } from "react";

export default function Chat() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [height, setHeight] = useState<number | "">("");
  const [weight, setWeight] = useState<number | "">("");

  const questions = [
    {
      key: "age",
      question: "あなたの年齢は？",
      options: ["40歳未満", "40〜49歳", "50〜59歳", "60〜69歳", "70歳以上"],
    },
    {
      key: "sex",
      question: "あなたの性別は？",
      options: ["男性", "女性"],
    },
    {
      key: "height",
      question: "身長は？（cm）",
      type: "number",
      min: 100,
      max: 200,
    },
    {
      key: "weight",
      question: "体重は？（kg）",
      type: "number",
      min: 30,
      max: 150,
    },
    {
      key: "smoking",
      question: "喫煙習慣はありますか？",
      options: ["現在喫煙している", "喫煙していない"],
    },
    {
      key: "drinking",
      question: "飲酒習慣は？",
      options: ["大量に飲む", "ほとんど飲まない / 普通"],
    },
    {
      key: "sleep",
      question: "睡眠は？",
      options: ["6時間未満が続いている", "6時間以上眠れている"],
    },
    {
      key: "stress",
      question: "ストレス状態は？",
      options: ["強いストレスが続いている", "多少ストレスを感じている", "特にない"],
    },
    {
      key: "hypertension",
      question: "高血圧と診断・治療中ですか？",
      options: ["はい", "いいえ"],
    },
    {
      key: "diabetes",
      question: "糖尿病と診断・治療中ですか？",
      options: ["はい", "いいえ"],
    },
  ];

  const handleAnswer = (key: string, value: any) => {
    setAnswers({ ...answers, [key]: value });
    setStep(step + 1);
  };

  const goBack = () => {
    setStep(step - 1);
  };

  const calculateScore = () => {
    let score = 0;

    if (answers.age === "40〜49歳") score += 1;
    if (answers.age === "50〜59歳") score += 2;
    if (answers.age === "60〜69歳") score += 3;
    if (answers.age === "70歳以上") score += 4;

    if (answers.sex === "男性") score += 1;

    let bmiScore = 0;
    if (height && weight) {
      const bmi = weight / ((height / 100) ** 2);
      if (bmi >= 25 && bmi < 30) bmiScore = 2;
      if (bmi >= 30) bmiScore = 3;
    }
    score += bmiScore;

    if (answers.smoking === "現在喫煙している") score += 5;
    if (answers.drinking === "大量に飲む") score += 2;
    if (answers.sleep === "6時間未満が続いている") score += 2;
    if (answers.stress === "強いストレスが続いている") score += 2;
    // 「多少ストレスを感じている」のスコアは後で調整する予定
    if (answers.hypertension === "はい") score += 4;
    if (answers.diabetes === "はい") score += 5;

    return score;
  };

  const getRiskCategory = (score: number) => {
    if (score <= 5) return { level: "低リスク", color: "bg-green-500" };
    if (score <= 10) return { level: "ややリスクあり", color: "bg-yellow-500" };
    if (score <= 15) return { level: "中リスク", color: "bg-orange-500" };
    return { level: "高リスク", color: "bg-red-600" };
  };

  const getBmiEvaluation = () => {
    if (!(height && weight)) return "";
    const bmi = weight / ((height / 100) ** 2);
    if (bmi < 18.5) return `BMI: ${bmi.toFixed(1)}（低体重）`;
    if (bmi < 25) return `BMI: ${bmi.toFixed(1)}（普通体重）`;
    if (bmi < 30) return `BMI: ${bmi.toFixed(1)}（肥満1度）`;
    if (bmi < 35) return `BMI: ${bmi.toFixed(1)}（肥満2度）`;
    if (bmi < 40) return `BMI: ${bmi.toFixed(1)}（肥満3度）`;
    return `BMI: ${bmi.toFixed(1)}（肥満4度）`;
  };

  const renderQuestion = () => {
    const q = questions[step];
    if (!q) return null;

    const isValidNumber = (val: number | "", min: number, max: number) => {
      return val !== "" && val >= min && val <= max;
    };

    return (
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{q.question}</h2>

        {q.type === "number" ? (
          <div>
            <input
              type="number"
              min={q.min}
              max={q.max}
              placeholder={q.question.includes("身長") ? "170" : "70"}
              value={q.key === "height" ? height : q.key === "weight" ? weight : ""}
              onChange={(e) => {
                const value = e.target.value === "" ? "" : Number(e.target.value);
                if (q.key === "height") setHeight(value);
                if (q.key === "weight") setWeight(value);
              }}
              className="border rounded px-3 py-2 w-full mb-4 text-gray-900 font-medium placeholder-gray-400"
            />
            <button
              onClick={() => {
                if (q.key === "height" && isValidNumber(height, q.min, q.max)) {
                  handleAnswer("height", height);
                }
                if (q.key === "weight" && isValidNumber(weight, q.min, q.max)) {
                  handleAnswer("weight", weight);
                }
              }}
              className="px-4 py-2 bg-blue-500 text-white rounded disabled:opacity-50"
              disabled={
                (q.key === "height" && !isValidNumber(height, q.min, q.max)) ||
                (q.key === "weight" && !isValidNumber(weight, q.min, q.max))
              }
            >
              次へ
            </button>
          </div>
        ) : (
          <div>
            {q.options?.map((option: string, i: number) => (
              <button
                key={i}
                onClick={() => handleAnswer(q.key, option)}
                className="block w-full bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded mb-2"
              >
                {option}
              </button>
            ))}
          </div>
        )}

        {step > 0 && (
          <button
            onClick={goBack}
            className="mt-4 px-4 py-2 bg-gray-200 text-blue-700 font-semibold rounded shadow"
          >
            ← 前の質問に戻る
          </button>
        )}
      </div>
    );
  };

  const renderResult = () => {
    const score = calculateScore();
    const risk = getRiskCategory(score);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-100 via-white to-green-100 p-4">
        <div className={`max-w-md w-full ${risk.color} text-white rounded-xl shadow-lg p-6 text-center mb-6`}>
          <h2 className="text-3xl font-bold mb-2">{risk.level}</h2>
          <p className="text-lg">あなたのリスク判定です</p>
        </div>

        <div className="max-w-md w-full bg-white rounded-xl shadow-md p-6 text-center mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">結果</h2>
          <p className="text-xl font-bold text-gray-900 mb-2">あなたのスコア: {score}点</p>
          <p className="text-lg text-gray-800 mb-4">{getBmiEvaluation()}</p>

          <div className="mt-4">
            <a
              href={`https://line.me/R/msg/text/?${encodeURIComponent(
                `私の診断結果は「${risk.level}（${score}点）」でした！あなたもやってみてね → https://ascvd-app.vercel.app`
              )}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-4 py-3 bg-green-500 text-white font-semibold rounded-lg shadow hover:bg-green-600"
            >
              LINEでシェアする
            </a>
          </div>

          {/* 高リスクの人だけ次のアクションボタン */}
          {risk.level === "高リスク" && (
            <button className="mt-6 bg-red-600 text-white px-4 py-2 rounded-lg shadow hover:bg-red-700">
              今すぐやるべきことを確認する
            </button>
          )}
        </div>

        <div className="max-w-md w-full bg-white rounded-xl shadow-md p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-2">あなたの回答一覧:</h3>
          <ul className="text-left space-y-2">
            {questions.map((q) => (
              <li key={q.key} className="text-gray-800">
                <span className="font-semibold">{q.question}</span> →{" "}
                <span className="text-blue-700 font-semibold">
                  {answers[q.key] || "未回答"}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="max-w-md w-full bg-gray-50 rounded-xl shadow-inner p-4 text-sm">
          <h4 className="font-bold text-gray-900 mb-2">📚 参考文献</h4>
          <ul className="list-disc pl-5 text-left space-y-1 text-gray-800">
            <li>Ueshima H, et al. Circulation J. 2011</li>
            <li>Kiyohara Y, et al. Stroke. 1995</li>
            <li>Yusuf S, et al. Lancet. 2004</li>
            <li>Rosengren A, et al. Lancet. 2019</li>
            <li>Gaziano TA, et al. Lancet. 2008</li>
            <li>Ikehara S, et al. J Epidemiol. 2009</li>
            <li>日本動脈硬化学会ガイドライン 2022</li>
          </ul>
        </div>
      </div>
    );
  };

  return (
    <div className="p-4">
      {step < questions.length ? renderQuestion() : renderResult()}
    </div>
  );
}
