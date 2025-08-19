import React, { useMemo, useState, useEffect } from "react";
import "./BigFiveTest.css";
import { Download, RotateCcw, ArrowRight, ArrowLeft } from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

// Lazy-load PDF libs to avoid SSR/bundle issues
async function downloadResultsAsPDF() {
  const html2canvasMod = await import("html2canvas");
  const jspdfMod = await import("jspdf");
  const html2canvas = html2canvasMod.default || html2canvasMod;
  const jsPDFClass = jspdfMod.jsPDF || jspdfMod.default;

  const el = document.getElementById("results-root");
  if (!el) return;

  el.classList.add("b5-pdf-bg");

  const canvas = await html2canvas(el, {
    scale: 2,
    useCORS: true,
    backgroundColor: "#ffffff",
    windowWidth: el.scrollWidth,
  });

  const imgData = canvas.toDataURL("image/png");
  const pdf = new jsPDFClass({ unit: "pt", format: "a4", orientation: "portrait" });
  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();

  const imgWidth = pageWidth;
  const imgHeight = (canvas.height * imgWidth) / canvas.width;

  let heightLeft = imgHeight;
  let position = 0;

  pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight, undefined, "FAST");
  heightLeft -= pageHeight;

  while (heightLeft > 0) {
    position = heightLeft - imgHeight;
    pdf.addPage();
    pdf.addImage(imgData, "PNG", 0, position, imgWidth, imgHeight, undefined, "FAST");
    heightLeft -= pageHeight;
  }

  const filename = `big-five-results-${new Date().toISOString().slice(0, 10)}.pdf`;
  pdf.save(filename);

  el.classList.remove("b5-pdf-bg");
}

const LIKERT = [1, 2, 3, 4, 5]; // 1 = Strongly Disagree, 5 = Strongly Agree

const i18n = {
  fr: {
    appTitle: "Test psychométrique complet",
    start: "Commencer",
    next: "Suivant",
    back: "Retour",
    submit: "Voir mes résultats",
    restart: "Recommencer",
    download: "Télécharger le PDF",
    progress: "Progression",
    resultTitle: "Les cinq grands",
    overview: "Aperçu",
    traits: {
      N: "Névrosisme",
      E: "Extraversion",
      O: "Ouverture d'esprit",
      A: "Agréabilité",
      C: "Conscience",
    },
    scale: [
      "Fortement en désaccord",
      "Plutôt en désaccord",
      "Neutre",
      "Plutôt en accord",
      "Fortement en accord",
    ],
    descriptions: {
      N: {
        high: "Score élevé : sensibilité au stress et affects négatifs fréquents.",
        low: "Score faible : calme, stabilité émotionnelle et résilience.",
        facets: [
          { key: "anxiety", label: "Anxiété" },
          { key: "anger", label: "Colère" },
          { key: "depression", label: "Dépression" },
          { key: "selfconscious", label: "Gêne sociale" },
          { key: "immoderation", label: "Immodération" },
          { key: "vulnerability", label: "Vulnérabilité" },
        ],
      },
      E: {
        high: "Score élevé : sociabilité, assertivité et énergie.",
        low: "Score faible : réserve, calme et style réfléchi.",
        facets: [
          { key: "friendliness", label: "Chaleur" },
          { key: "gregariousness", label: "Grégarité" },
          { key: "assertiveness", label: "Assertivité" },
          { key: "activity", label: "Niveau d'activité" },
          { key: "excitement", label: "Recherche de sensations" },
          { key: "cheerfulness", label: "Enjouement" },
        ],
      },
      O: {
        high: "Curiosité, imagination et ouverture aux nouveautés.",
        low: "Préférence pour le familier et le concret.",
        facets: [
          { key: "imagination", label: "Imagination" },
          { key: "artistic", label: "Intérêts artistiques" },
          { key: "emotionality", label: "Émotionnalité" },
          { key: "adventurousness", label: "Goût de l'aventure" },
          { key: "intellect", label: "Intellect" },
          { key: "liberalism", label: "Libéralisme" },
        ],
      },
      A: {
        high: "Compassion, confiance et coopération.",
        low: "Style direct/compétitif, scepticisme.",
        facets: [
          { key: "trust", label: "Confiance" },
          { key: "morality", label: "Moralité" },
          { key: "altruism", label: "Altruisme" },
          { key: "cooperation", label: "Coopération" },
          { key: "modesty", label: "Modestie" },
          { key: "sympathy", label: "Empathie" },
        ],
      },
      C: {
        high: "Organisation, fiabilité et orientation objectifs.",
        low: "Spontanéité, flexibilité et décontraction.",
        facets: [
          { key: "selfefficacy", label: "Auto-efficacité" },
          { key: "orderliness", label: "Ordre" },
          { key: "dutifulness", label: "Sens du devoir" },
          { key: "achievement", label: "Recherche de réussite" },
          { key: "selfdiscipline", label: "Autodiscipline" },
          { key: "cautiousness", label: "Prudence" },
        ],
      },
    },
  },
  en: {
    appTitle: "Full Psychometric Test",
    start: "Start",
    next: "Next",
    back: "Back",
    submit: "See my results",
    restart: "Retake",
    download: "Download PDF",
    progress: "Progress",
    resultTitle: "Big Five Results",
    overview: "Overview",
    traits: {
      N: "Neuroticism",
      E: "Extraversion",
      O: "Openness",
      A: "Agreeableness",
      C: "Conscientiousness",
    },
    scale: ["Strongly Disagree", "Disagree", "Neutral", "Agree", "Strongly Agree"],
    descriptions: {
      N: {
        high: "Higher scores reflect sensitivity to stress and frequent negative affect.",
        low: "Lower scores reflect calm, emotional stability, and resilience.",
        facets: [
          { key: "anxiety", label: "Anxiety" },
          { key: "anger", label: "Anger" },
          { key: "depression", label: "Depression" },
          { key: "selfconscious", label: "Self-Consciousness" },
          { key: "immoderation", label: "Immoderation" },
          { key: "vulnerability", label: "Vulnerability" },
        ],
      },
      E: {
        high: "Higher scores indicate sociability, assertiveness, and high energy.",
        low: "Lower scores indicate reserve, reflective style, and quietness.",
        facets: [
          { key: "friendliness", label: "Friendliness" },
          { key: "gregariousness", label: "Gregariousness" },
          { key: "assertiveness", label: "Assertiveness" },
          { key: "activity", label: "Activity Level" },
          { key: "excitement", label: "Excitement-Seeking" },
          { key: "cheerfulness", label: "Cheerfulness" },
        ],
      },
      O: {
        high: "Curiosity, imagination, and openness to new ideas/experiences.",
        low: "Preference for the familiar, practicality, focus on the concrete.",
        facets: [
          { key: "imagination", label: "Imagination" },
          { key: "artistic", label: "Artistic Interests" },
          { key: "emotionality", label: "Emotionality" },
          { key: "adventurousness", label: "Adventurousness" },
          { key: "intellect", label: "Intellect" },
          { key: "liberalism", label: "Liberalism" },
        ],
      },
      A: {
        high: "Compassion, trust, and cooperation.",
        low: "Skepticism, directness, and competitive style.",
        facets: [
          { key: "trust", label: "Trust" },
          { key: "morality", label: "Morality" },
          { key: "altruism", label: "Altruism" },
          { key: "cooperation", label: "Cooperation" },
          { key: "modesty", label: "Modesty" },
          { key: "sympathy", label: "Sympathy" },
        ],
      },
      C: {
        high: "Organization, reliability, and goal-directedness.",
        low: "Spontaneity, flexibility, and laid-back style.",
        facets: [
          { key: "selfefficacy", label: "Self-Efficacy" },
          { key: "orderliness", label: "Orderliness" },
          { key: "dutifulness", label: "Dutifulness" },
          { key: "achievement", label: "Achievement-Striving" },
          { key: "selfdiscipline", label: "Self-Discipline" },
          { key: "cautiousness", label: "Cautiousness" },
        ],
      },
    },
  },
};

// 20 questions
const QUESTIONS = [
  {
    id: 1,
    trait: "E",
    reverse: false,
    en: "I enjoy social gatherings.",
    fr: "J'apprécie les rassemblements sociaux.",
  },
  {
    id: 2,
    trait: "C",
    reverse: false,
    en: "I am organized and follow a schedule.",
    fr: "Je suis organisé(e) et je suis un emploi du temps.",
  },
  {
    id: 3,
    trait: "N",
    reverse: false,
    en: "I get stressed out easily.",
    fr: "Je me stresse facilement.",
  },
  {
    id: 4,
    trait: "A",
    reverse: false,
    en: "I am compassionate toward others.",
    fr: "Je suis compatissant(e) envers les autres.",
  },
  {
    id: 5,
    trait: "O",
    reverse: false,
    en: "I have a vivid imagination.",
    fr: "J'ai une imagination débordante.",
  },
  {
    id: 6,
    trait: "E",
    reverse: false,
    en: "I feel comfortable around people.",
    fr: "Je me sens à l'aise avec les gens.",
  },
  {
    id: 7,
    trait: "C",
    reverse: false,
    en: "I am always prepared.",
    fr: "Je suis toujours prêt(e).",
  },
  {
    id: 8,
    trait: "N",
    reverse: false,
    en: "I often feel blue.",
    fr: "Je me sens souvent déprimé(e).",
  },
  {
    id: 9,
    trait: "A",
    reverse: false,
    en: "I am interested in others' problems.",
    fr: "Je m'intéresse aux problèmes des autres.",
  },
  {
    id: 10,
    trait: "O",
    reverse: false,
    en: "I enjoy artistic and creative experiences.",
    fr: "J'apprécie les expériences artistiques et créatives.",
  },
  {
    id: 11,
    trait: "E",
    reverse: false,
    en: "I start conversations.",
    fr: "Je lance des conversations.",
  },
  {
    id: 12,
    trait: "C",
    reverse: false,
    en: "I pay attention to detail.",
    fr: "Je fais attention aux détails.",
  },
  {
    id: 13,
    trait: "N",
    reverse: false,
    en: "I worry about things.",
    fr: "Je m'inquiète à propos des choses.",
  },
  {
    id: 14,
    trait: "A",
    reverse: false,
    en: "I make people feel at ease.",
    fr: "Je mets les gens à l'aise.",
  },
  {
    id: 15,
    trait: "E",
    reverse: true,
    en: "I don't mind being the center of attention.",
    fr: "Être le centre de l'attention ne me dérange pas.",
  },
  {
    id: 16,
    trait: "C",
    reverse: false,
    en: "I complete tasks successfully.",
    fr: "Je mène les tâches à bien.",
  },
  {
    id: 17,
    trait: "N",
    reverse: false,
    en: "I get irritated easily.",
    fr: "Je m'irrite facilement.",
  },
  {
    id: 18,
    trait: "A",
    reverse: false,
    en: "I am helpful and unselfish.",
    fr: "Je suis serviable et altruiste.",
  },
  {
    id: 19,
    trait: "O",
    reverse: false,
    en: "I enjoy thinking deeply and reflecting.",
    fr: "J'aime réfléchir en profondeur.",
  },
  {
    id: 20,
    trait: "E",
    reverse: false,
    en: "I am full of energy.",
    fr: "Je suis plein(e) d'énergie.",
  },
];

const SUBFACET_MAP = {
  N: ["anxiety", "anger", "depression", "selfconscious", "immoderation", "vulnerability"],
  E: ["friendliness", "gregariousness", "assertiveness", "activity", "excitement", "cheerfulness"],
  O: ["imagination", "artistic", "emotionality", "adventurousness", "intellect", "liberalism"],
  A: ["trust", "morality", "altruism", "cooperation", "modesty", "sympathy"],
  C: [
    "selfefficacy",
    "orderliness",
    "dutifulness",
    "achievement",
    "selfdiscipline",
    "cautiousness",
  ],
};

function normalizeTo100(value, min, max) {
  return Math.round(((value - min) / (max - min)) * 100);
}
function computeScores(answers) {
  const traitTotals = { N: 0, E: 0, O: 0, A: 0, C: 0 };
  const traitCounts = { N: 0, E: 0, O: 0, A: 0, C: 0 };
  const facetTotals = { N: {}, E: {}, O: {}, A: {}, C: {} };

  QUESTIONS.forEach((q) => {
    if (!answers[q.id]) return;
    const raw = answers[q.id];
    const score = q.reverse ? 6 - raw : raw;

    traitTotals[q.trait] += score;
    traitCounts[q.trait] += 1;

    const facets = SUBFACET_MAP[q.trait];
    const idx = (traitCounts[q.trait] - 1) % facets.length;
    const fkey = facets[idx];
    facetTotals[q.trait][fkey] = (facetTotals[q.trait][fkey] || 0) + score;
  });

  const traitScores = Object.fromEntries(
    Object.entries(traitTotals).map(([t, total]) => {
      const count = traitCounts[t] || 1;
      return [t, normalizeTo100(total, 1 * count, 5 * count)];
    })
  );

  const facetScores = {};
  for (const t of Object.keys(facetTotals)) {
    facetScores[t] = Object.fromEntries(
      Object.entries(facetTotals[t]).map(([fk, total]) => {
        const count = 1;
        return [fk, normalizeTo100(total, 1 * count, 5 * count)];
      })
    );
  }
  return { traitScores, facetScores };
}

// === Narrative Report helpers ===
function buildTraitParagraph(traitKey, level, lang) {
  const t = i18n[lang];
  const name = t.traits[traitKey];
  let stance;
  if (level >= 70) stance = lang === "fr" ? "élevé" : "high";
  else if (level <= 30) stance = lang === "fr" ? "faible" : "low";
  else stance = lang === "fr" ? "modéré" : "moderate";

  const base =
    level >= 60
      ? t.descriptions[traitKey].high
      : level <= 40
      ? t.descriptions[traitKey].low
      : lang === "fr"
      ? "Score équilibré indiquant une flexibilité contextuelle."
      : "Balanced score indicating contextual flexibility.";

  return `${name} (${stance}) — ${base}`;
}

function buildStrengths(scores, lang) {
  const S = scores.traitScores;
  const out = [];
  if (S.O >= 60)
    out.push(lang === "fr" ? "Curiosité et pensée créative" : "Curiosity and creative thinking");
  if (S.C >= 60)
    out.push(lang === "fr" ? "Organisation et fiabilité" : "Organization and reliability");
  if (S.E >= 60)
    out.push(
      lang === "fr" ? "Énergie sociale et aisance en public" : "Social energy and public ease"
    );
  if (S.A >= 60) out.push(lang === "fr" ? "Empathie et coopération" : "Empathy and cooperation");
  if (S.N <= 40) out.push(lang === "fr" ? "Stabilité émotionnelle" : "Emotional stability");
  return out.length
    ? out
    : [
        lang === "fr"
          ? "Capacités équilibrées et adaptabilité"
          : "Balanced capabilities and adaptability",
      ];
}

function buildGrowth(scores, lang) {
  const S = scores.traitScores;
  const tips = [];
  if (S.C <= 40)
    tips.push(
      lang === "fr"
        ? "Mettre en place des routines (to-do, time-blocking) pour renforcer l'organisation."
        : "Introduce routines (to-dos, time-blocking) to strengthen organization."
    );
  if (S.N >= 60)
    tips.push(
      lang === "fr"
        ? "Pratiquer des techniques de gestion du stress (respiration, journaling, activité physique)."
        : "Practice stress-management (breathing, journaling, regular activity)."
    );
  if (S.E <= 40)
    tips.push(
      lang === "fr"
        ? "Créer des opportunités sociales progressives (petits groupes, objectifs clairs)."
        : "Create gradual social exposures (small groups, clear objectives)."
    );
  if (S.A <= 40)
    tips.push(
      lang === "fr"
        ? "Travailler l'écoute active et la reformulation pour fluidifier les échanges."
        : "Practice active listening and reflection to smooth interactions."
    );
  if (S.O <= 40)
    tips.push(
      lang === "fr"
        ? "Programmer des activités qui stimulent la curiosité (lectures variées, nouvelles expériences)."
        : "Schedule curiosity-sparking activities (varied reading, new experiences)."
    );
  return tips.length
    ? tips
    : [
        lang === "fr"
          ? "Consolider vos forces par des objectifs SMART."
          : "Consolidate current strengths with SMART goals.",
      ];
}

function ReportPanel({ scores, lang }) {
  const S = scores.traitScores;

  const overview = ["N", "E", "O", "A", "C"].map((k) => buildTraitParagraph(k, S[k] || 0, lang));
  const strengths = buildStrengths(scores, lang);
  const growth = buildGrowth(scores, lang);

  return (
    <div className="b5-card" style={{ marginBottom: 16 }}>
      <div className="b5-card-title">
        {lang === "fr" ? "Rapport psychologique détaillé" : "Detailed Psychological Report"}
      </div>
      <div className="b5-card-sub">
        {lang === "fr"
          ? "Synthèse narrative personnalisée basée sur vos réponses."
          : "Personalized narrative summary based on your responses."}
      </div>

      <div className="b5-report">
        <h3>{lang === "fr" ? "Analyse des traits" : "Trait Analysis"}</h3>
        <ul className="b5-report-list">
          {overview.map((p, i) => (
            <li key={i}>{p}</li>
          ))}
        </ul>

        <h3>{lang === "fr" ? "Forces clés" : "Key Strengths"}</h3>
        <ul className="b5-report-list">
          {strengths.map((s, i) => (
            <li key={i}>{s}</li>
          ))}
        </ul>

        <h3>{lang === "fr" ? "Pistes de développement" : "Growth Suggestions"}</h3>
        <ul className="b5-report-list">
          {growth.map((g, i) => (
            <li key={i}>{g}</li>
          ))}
        </ul>

        <h3>{lang === "fr" ? "Style social & professionnel" : "Social & Work Style"}</h3>
        <p className="b5-report-par">
          {lang === "fr"
            ? "Cette synthèse met en évidence vos préférences d'interaction et de travail (rythme, autonomie, échanges)."
            : "This summary highlights your interaction and work preferences (pace, autonomy, collaboration)."}
        </p>
      </div>
    </div>
  );
}

function LikertRow({ q, value, onChange, lang }) {
  const t = i18n[lang];
  return (
    <div className="b5-card">
      <div className="b5-card-title">{q[lang]}</div>
      <div className="b5-card-sub">
        {i18n.en.traits[q.trait]} / {i18n.fr.traits[q.trait]}
      </div>
      <div className="b5-likert">
        {LIKERT.map((n, idx) => (
          <label key={idx} className={`b5-likert-option ${value === n ? "is-selected" : ""}`}>
            <input
              type="radio"
              name={`q-${q.id}`}
              checked={value === n}
              onChange={() => onChange(n)}
            />
            <span>{t.scale[idx]}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

function buildAnswerLines(lang, answers) {
  return QUESTIONS.map((q, i) => {
    const v = answers[q.id];
    return `${i + 1}. ${q[lang]}: ${v ?? "-"}`;
  }).join("\n");
}

function buildLLMPrompt(answersText) {
  return `
You are an expert psychologist. A client completed the Big Five personality test. Their responses (1 = Strongly Disagree, 5 = Strongly Agree) are:

${answersText}

Write a long, detailed psychological report with clear section headings, including:
- Big Five trait analysis
- Strengths and weaknesses
- Cognitive and emotional patterns
- Suggested career paths
- Social behaviors and recommendations

Use professional, clinical language. Be specific and actionable.
`.trim();
}

export default function BigFiveTest() {
  const [step, setStep] = useState(0);

  // --- AI report state ---
  const [aiLoading, setAiLoading] = useState(false);
  const [aiReport, setAiReport] = useState("");
  useEffect(() => {
    if (step > totalPages && !aiReport && !aiLoading) {
      generateAIReport();
    }
  }, [step]);

  // --- call OpenAI directly from the browser ---
  async function generateAIReport() {
    setAiLoading(true);
    setAiReport("");

    const answersText = buildAnswerLines(lang, answers);
    const prompt = buildLLMPrompt(answersText);

    try {
      const res = await fetch("https://api.openai.com/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization:
            "Bearer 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",
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          model: "gpt-4o-mini", // you can change to "gpt-4o" if you prefer
          temperature: 0.7,
          messages: [{ role: "user", content: prompt }],
        }),
      });
      const data = await res.json();
      const text = data?.choices?.[0]?.message?.content || "No response.";
      setAiReport(text);
    } catch (err) {
      setAiReport("Error: " + (err?.message || "Request failed"));
    } finally {
      setAiLoading(false);
    }
  }

  const [lang, setLang] = useState("fr");
  const [answers, setAnswers] = useState({});

  const questionsPerPage = 3;
  const totalPages = Math.ceil(QUESTIONS.length / questionsPerPage);
  const currentPage = Math.min(step, totalPages);
  const percent = Math.round(
    (Math.min(QUESTIONS.length, Object.keys(answers).length) / QUESTIONS.length) * 100
  );

  const t = i18n[lang];
  const scores = useMemo(() => computeScores(answers), [answers]);
  const pageQuestions = QUESTIONS.slice(
    (currentPage - 1) * questionsPerPage,
    currentPage * questionsPerPage
  );
  const canNext = pageQuestions.every((q) => !!answers[q.id]);

  const overviewData = [
    { name: t.traits.N, value: scores.traitScores.N || 0 },
    { name: t.traits.E, value: scores.traitScores.E || 0 },
    { name: t.traits.O, value: scores.traitScores.O || 0 },
    { name: t.traits.A, value: scores.traitScores.A || 0 },
    { name: t.traits.C, value: scores.traitScores.C || 0 },
  ];

  return (
    <div className="b5-page">
      {/* Top Bar */}
      <div className="b5-topbar">
        <div>
          <h1 className="b5-title">{t.appTitle}</h1>
          <div className="b5-progress-label">{t.progress}</div>
        </div>
        <div className="b5-actions" style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <select
            className="b5-select"
            value={lang}
            onChange={(e) => setLang(e.target.value)}
            aria-label="Langue"
          >
            <option value="fr">Français</option>
            <option value="en">English</option>
          </select>
        </div>{" "}
        {/* closes .b5-actions */}
      </div>{" "}
      {/* ✅ closes .b5-topbar */}
      <div className="b5-progress">
        <div className="b5-progress-bar" style={{ width: `${step === 0 ? 0 : percent}%` }} />
      </div>
      {/* Content */}
      <div className="b5-container">
        {step === 0 && (
          <div className="b5-intro">
            <h2>{t.appTitle}</h2>
            <p>
              {lang === "fr"
                ? "Répondez honnêtement à 20 affirmations. Utilisez l'échelle en 5 points, de « Fortement en désaccord » à « Fortement en accord »."
                : "Answer 20 statements honestly. Use the 5-point scale from 'Strongly Disagree' to 'Strongly Agree'."}
            </p>
            <button className="b5-btn primary" onClick={() => setStep(1)}>
              {t.start}
            </button>
          </div>
        )}

        {step > 0 && step <= totalPages && (
          <div>
            <div className="b5-stack">
              {pageQuestions.map((q) => (
                <LikertRow
                  key={q.id}
                  q={q}
                  lang={lang}
                  value={answers[q.id]}
                  onChange={(v) => setAnswers((a) => ({ ...a, [q.id]: v }))}
                />
              ))}
            </div>
            <div className="b5-nav">
              <button
                className="b5-btn ghost"
                onClick={() => setStep((s) => Math.max(1, s - 1))}
                disabled={step === 1}
              >
                <ArrowLeft size={18} /> {t.back}
              </button>

              {step < totalPages ? (
                <button
                  className="b5-btn primary"
                  onClick={() => canNext && setStep((s) => Math.min(totalPages, s + 1))}
                  disabled={!canNext}
                >
                  {t.next} <ArrowRight size={18} />
                </button>
              ) : (
                <button
                  className="b5-btn primary"
                  onClick={() => setStep(totalPages + 1)}
                  disabled={!canNext}
                >
                  {t.submit}
                </button>
              )}
            </div>
          </div>
        )}

        {step > totalPages && (
          <div id="results-root">
            <div className="b5-results-head">
              <h2>{t.resultTitle}</h2>

              <div className="b5-results-actions">
                <button className="b5-btn outline" onClick={downloadResultsAsPDF}>
                  <Download size={18} /> {t.download}
                </button>

                <button
                  className="b5-btn"
                  onClick={() => {
                    setAnswers({});
                    setStep(1);
                  }}
                >
                  <RotateCcw size={18} /> {t.restart}
                </button>
              </div>
            </div>

            {/* 🚀 AI Report goes here, right UNDER the title */}
            {aiLoading && (
              <div className="b5-card b5-ai-report">
                <div className="b5-card-title">{lang === "fr" ? "Rapport IA" : "AI Report"}</div>
                <div className="b5-report">
                  {lang === "fr" ? "Génération en cours..." : "Generating report..."}
                </div>
              </div>
            )}

            {aiReport && (
              <div className="b5-card b5-ai-report">
                <div className="b5-card-title">{lang === "fr" ? "Rapport IA" : "AI Report"}</div>
                <div className="b5-report" style={{ whiteSpace: "pre-wrap" }}>
                  {aiReport}
                </div>
              </div>
            )}

            {/* Narrative Report */}

            <div className="b5-card">
              <div className="b5-card-title">{t.overview}</div>
              <div className="b5-card-sub">
                {t.traits.N}, {t.traits.E}, {t.traits.O}, {t.traits.A}, {t.traits.C}
              </div>
              <div className="b5-chart">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={overviewData}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis domain={[0, 100]} />
                    <Tooltip />
                    <Legend />
                    <Bar dataKey="value" name="Score" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Trait cards */}
            {["N", "E", "O", "A", "C"].map((trait) => {
              const facets = i18n[lang].descriptions[trait].facets;
              const bars = facets.map((f) => ({
                name: f.label,
                value: (scores.facetScores[trait] || {})[f.key] || 0,
              }));
              const level = scores.traitScores[trait] || 0;
              const summary =
                level >= 60
                  ? i18n[lang].descriptions[trait].high
                  : i18n[lang].descriptions[trait].low;

              return (
                <div className="b5-card" key={trait}>
                  <div className="b5-card-title">
                    {i18n[lang].traits[trait]} — {level}
                  </div>
                  <div className="b5-card-sub">{summary}</div>
                  <div className="b5-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={bars}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis
                          dataKey="name"
                          interval={0}
                          angle={-10}
                          textAnchor="end"
                          height={60}
                        />
                        <YAxis domain={[0, 100]} />
                        <Tooltip />
                        <Bar dataKey="value" name="Facet" radius={[8, 8, 0, 0]} />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              );
            })}

            {/* ✅ AI Report block INSIDE results-root */}

            <div className="b5-card">
              <div className="b5-card-title"></div>
              <div className="b5-card-sub">
                {lang === "fr"
                  ? "Généré côté client à partir de vos réponses."
                  : "Generated client-side from your responses."}
              </div>
              <div className="b5-report" style={{ whiteSpace: "pre-wrap" }}></div>
            </div>
          </div>
        )}
      </div>
      <div className="b5-footer">© {new Date().getFullYear()} • DeepMind</div>
    </div>
  );
}
