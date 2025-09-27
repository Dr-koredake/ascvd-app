"use client";

import { useState } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";

export default function Chat() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<any>({});
  const [height, setHeight] = useState<number | "">("");
  const [weight, setWeight] = useState<number | "">("");

  // === 質問一覧 ===
  const questions = [
    { key: "age", question: "あなたの年齢は？", options: ["40歳未満", "40〜49歳", "50〜59歳", "60〜69歳", "70歳以上"] },
    { key: "sex", question: "あなたの性別は？", options: ["男性", "女性"] },
    { key: "family", question: "家族歴（50〜60代で親兄弟に心筋梗塞・脳卒中歴あり）", options: ["なし", "あり"] },
    { key: "height", question: "身長は？（cm）", type: "number", min: 100, max: 200 },
    { key: "weight", question: "体重は？（kg）", type: "number", min: 30, max: 150 },
    { key: "smoking", question: "喫煙習慣はありますか？", options: ["現在喫煙中", "過去に吸っていた", "吸ったことがない"] },
    { key: "drinking", question: "飲酒習慣は？", options: ["ほとんど飲まない", "普通に飲む", "大量に飲む（毎日3合以上）"] },
    { key: "exercise", question: "運動習慣は？", options: ["週3回以上の定期的運動あり", "たまに運動する", "ほとんど運動しない"] },
    { key: "sleep", question: "睡眠は？", options: ["7〜8時間で良好", "6〜7時間 or やや浅い", "6時間未満 or 中断多い"] },
    { key: "stress", question: "ストレス状態は？", options: ["特にない", "多少ある", "強い"] },
    { key: "hypertension", question: "高血圧と診断・治療中ですか？", options: ["なし", "治療中（良好）", "治療中でも高い or 放置"] },
    { key: "dyslipidemia", question: "脂質異常症と診断・治療中ですか？", options: ["なし", "治療中（良好）", "治療中でも高い or 放置"] },
    { key: "diabetes", question: "糖尿病と診断・治療中ですか？", options: ["なし", "治療中（良好）", "治療中でも高い or 放置"] },
  ];

  const handleAnswer = (key: string, value: any) => {
    setAnswers({ ...answers, [key]: value });
    setStep(step + 1);
  };
  const goBack = () => setStep(step - 1);

  // === スコア計算 ===
  const calculateRawScore = () => {
    let score = 0;
    if (answers.age === "40〜49歳") score += 5;
    if (answers.age === "50〜59歳") score += 10;
    if (answers.age === "60〜69歳") score += 15;
    if (answers.age === "70歳以上") score += 20;
    if (answers.sex === "男性") score += 5;
    if (answers.family === "あり") score += 5;
    if (answers.smoking === "現在喫煙中") score += 20;
    if (answers.smoking === "過去に吸っていた") score += 5;
    if (answers.drinking === "普通に飲む") score += 2;
    if (answers.drinking === "大量に飲む（毎日3合以上）") score += 10;
    if (answers.exercise === "たまに運動する") score += 3;
    if (answers.exercise === "ほとんど運動しない") score += 5;
    if (answers.sleep === "6〜7時間 or やや浅い") score += 3;
    if (answers.sleep === "6時間未満 or 中断多い") score += 5;
    if (answers.stress === "多少ある") score += 2;
    if (answers.stress === "強い") score += 5;
    if (answers.hypertension === "治療中（良好）") score += 10;
    if (answers.hypertension === "治療中でも高い or 放置") score += 15;
    if (answers.dyslipidemia === "治療中（良好）") score += 5;
    if (answers.dyslipidemia === "治療中でも高い or 放置") score += 10;
    if (answers.diabetes === "治療中（良好）") score += 10;
    if (answers.diabetes === "治療中でも高い or 放置") score += 20;
    return score;
  };

  // === 正規化スコア ===
  const calculateNormalizedScore = () => {
    const raw = calculateRawScore();
    return Math.round(100 - (raw / 110) * 80);
  };

  // === 健康年齢換算 ===
  const getEquivalentAge = (score: number) => {
    if (score >= 95) return 20;
    if (score >= 85) return 30;
    if (score >= 75) return 40;
    if (score >= 65) return 55;
    if (score >= 55) return 70;
    if (score >= 45) return 80;
    if (score >= 35) return 90;
    if (score >= 25) return 95;
    return 95;
  };

  // === リスク分類 ===
  const getRiskCategory = (score: number) => {
    if (score >= 80) return { level: "低リスク", color: "bg-green-500" };
    if (score >= 60) return { level: "ややリスクあり", color: "bg-yellow-500" };
    if (score >= 40) return { level: "中リスク", color: "bg-orange-500" };
    return { level: "高リスク", color: "bg-red-600" };
  };

  // === BMI評価（型エラー修正版） ===
  const getBmiEvaluation = () => {
    if (height === "" || weight === "") return "";
    const h = Number(height);
    const w = Number(weight);
    if (h <= 0 || w <= 0) return "";
    const bmi = w / ((h / 100) ** 2);

    if (bmi < 18.5) return `BMI: ${bmi.toFixed(1)}（低体重）`;
    if (bmi < 25) return `BMI: ${bmi.toFixed(1)}（普通体重）`;
    if (bmi < 30) return `BMI: ${bmi.toFixed(1)}（肥満1度）`;
    if (bmi < 35) return `BMI: ${bmi.toFixed(1)}（肥満2度）`;
    if (bmi < 40) return `BMI: ${bmi.toFixed(1)}（肥満3度）`;
    return `BMI: ${bmi.toFixed(1)}（肥満4度）`;
  };

  // === レーダーチャート用データ ===
  const getRadarData = () => [
    { factor: "年齢", value: answers.age === "70歳以上" ? 20 : answers.age === "60〜69歳" ? 15 : answers.age === "50〜59歳" ? 10 : answers.age === "40〜49歳" ? 5 : 0 },
    { factor: "性別", value: answers.sex === "男性" ? 5 : 0 },
    { factor: "家族歴", value: answers.family === "あり" ? 5 : 0 },
    { factor: "喫煙", value: answers.smoking === "現在喫煙中" ? 20 : answers.smoking === "過去に吸っていた" ? 5 : 0 },
    { factor: "飲酒", value: answers.drinking === "大量に飲む（毎日3合以上）" ? 10 : answers.drinking === "普通に飲む" ? 2 : 0 },
    { factor: "運動", value: answers.exercise === "ほとんど運動しない" ? 5 : answers.exercise === "たまに運動する" ? 3 : 0 },
    { factor: "睡眠", value: answers.sleep === "6時間未満 or 中断多い" ? 5 : answers.sleep === "6〜7時間 or やや浅い" ? 3 : 0 },
    { factor: "ストレス", value: answers.stress === "強い" ? 5 : answers.stress === "多少ある" ? 2 : 0 },
    { factor: "高血圧", value: answers.hypertension === "治療中でも高い or 放置" ? 15 : answers.hypertension === "治療中（良好）" ? 10 : 0 },
    { factor: "脂質異常症", value: answers.dyslipidemia === "治療中でも高い or 放置" ? 10 : answers.dyslipidemia === "治療中（良好）" ? 5 : 0 },
    { factor: "糖尿病", value: answers.diabetes === "治療中でも高い or 放置" ? 20 : answers.diabetes === "治療中（良好）" ? 10 : 0 },
  ];

  // === ラベル色付け ===
  const getLabelColor = (factor: string, value: number) => {
    if (value >= 15) return "#ef4444"; // 赤
    if (value >= 5) return "#f59e0b"; // オレンジ
    return "#6b7280"; // 灰色
  };

  // === 質問画面 ===
  const renderQuestion = () => {
    const q = questions[step];
    if (!q) return null;
    const isValidNumber = (val: number | "", min: number, max: number) =>
      val !== "" && val >= min && val <= max;

    return (
      <div className="max-w-md mx-auto bg-white rounded-xl shadow-md p-6 text-center">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">{q.question}</h2>
        {q.type === "number" ? (
          <div>
            <input
              type="number"
              min={q.min}
              max={q.max}
              placeholder={q.key === "height" ? "170" : "70"}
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
                if (q.key === "height" && isValidNumber(height, q.min, q.max)) handleAnswer("height", height);
                if (q.key === "weight" && isValidNumber(weight, q.min, q.max)) handleAnswer("weight", weight);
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

  // === 結果画面 ===
  const renderResult = () => {
    const score = calculateNormalizedScore();
    const risk = getRiskCategory(score);
    const eqAge = getEquivalentAge(score);
    const radarData = getRadarData();

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-b from-blue-100 via-white to-green-100 p-4">
        <div className={`max-w-md w-full ${risk.color} text-white rounded-xl shadow-lg p-6 text-center mb-6`}>
          <h2 className="text-3xl font-bold mb-2">{risk.level}</h2>
          <p className="text-lg">あなたのリスク判定です</p>
        </div>

        <div className="max-w-md w-full bg-white rounded-xl shadow-md p-6 text-center mb-6">
          <h2 className="text-xl font-bold text-gray-900 mb-4">結果</h2>
          <p className="text-xl font-bold text-gray-900 mb-2">あなたのスコア: {score}点 / 100点</p>
          <p className="text-lg text-gray-800 mb-2">{getBmiEvaluation()}</p>
          <p className="text-lg text-gray-800 mb-4">健康年齢換算: 健康な{eqAge}歳相当</p>
        </div>

        {/* レーダーチャート */}
        <div className="max-w-md w-full bg-white rounded-xl shadow-md p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">リスク因子のバランス</h3>
          <ResponsiveContainer width="100%" height={300}>
            <RadarChart data={radarData}>
              <PolarGrid />
              <PolarAngleAxis
                dataKey="factor"
                tick={({ x, y, payload }) => {
                  const factor = payload.value;
                  const entry = radarData.find((d) => d.factor === factor);
                  const color = entry ? getLabelColor(factor, entry.value) : "#6b7280";
                  return (
                    <text x={x} y={y} textAnchor="middle" fill={color} fontSize={12}>
                      {factor}
                    </text>
                  );
                }}
              />
              <Radar
                name="あなた"
                dataKey="value"
                stroke="#2563eb"
                fill="#3b82f6"
                fillOpacity={0.6}
              />
            </RadarChart>
          </ResponsiveContainer>
        </div>

        {/* 回答一覧 */}
        <div className="max-w-md w-full bg-white rounded-xl shadow-md p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-900 mb-2">あなたの回答一覧:</h3>
          <ul className="text-left space-y-2">
            {questions.map((q) => (
              <li key={q.key} className="text-gray-800">
                <span className="font-semibold">{q.question}</span> →{" "}
                <span className="text-blue-700 font-semibold">{answers[q.key] || "未回答"}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* 参考文献 */}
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

  return <div className="p-4">{step < questions.length ? renderQuestion() : renderResult()}</div>;
}
