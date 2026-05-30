import React, { useState, useEffect, useRef } from 'react';
import {
  LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, ReferenceLine
} from 'recharts';
import {
  Home, Target, Calendar, BookOpen, CheckSquare, BarChart3,
  Plus, Trash2, ChevronRight, Check, Flame, Quote, TrendingUp,
  Clock, Sparkles, X, Award, AlertCircle, Brain, Heart,
  Play, Pause, RotateCcw, Timer, Trophy, Lightbulb, Zap,
  MessageCircle, Users, Bell, Smartphone, Activity, Coffee,
  BookMarked, GraduationCap, Star, Crown, Medal, ShieldCheck
} from 'lucide-react';

// =====================================================
// КОНСТАНТЫ
// =====================================================
const SUBJECTS = {
  math: { name: 'Математика', short: 'Матем', color: '#007AFF', bgLight: '#E5F1FF', icon: '∫' },
  russian: { name: 'Русский', short: 'Русск', color: '#34C759', bgLight: '#E3F8E8', icon: 'А' },
  social: { name: 'Общество', short: 'Общ', color: '#AF52DE', bgLight: '#F4E8FB', icon: '⚖' }
};

const EXAM_DATE = new Date('2027-05-28');
const START_DATE = new Date('2026-06-01');

const QUOTES = [
  { text: "Подготовка — это марафон, а не спринт.", author: "Фонд «Путёвка в жизнь»" },
  { text: "Каждая решённая задача — шаг к цели.", author: "" },
  { text: "Математика — это язык, на котором написана природа.", author: "Галилей" },
  { text: "Дисциплина важнее мотивации.", author: "" },
  { text: "Маленькие шаги ведут к большим результатам.", author: "" },
  { text: "Не сравнивай себя с другими — сравнивай с собой вчерашним.", author: "" },
  { text: "Усталость пройдёт, а результат останется.", author: "" },
  { text: "Лучшее время начать — сегодня.", author: "" },
  { text: "Каждый эксперт когда-то был новичком.", author: "" },
  { text: "Знания — это сила, а подготовка — это путь к ней.", author: "" },
  { text: "Не бойся медленного движения, бойся остановки.", author: "" },
  { text: "Цель без плана — это просто желание.", author: "Антуан де Сент-Экзюпери" },
  { text: "Сложно — не значит невозможно.", author: "" },
  { text: "Будь терпелив. Большие вещи требуют времени.", author: "" },
  { text: "Твоё будущее создаётся тем, что ты делаешь сегодня.", author: "" }
];

const DEFAULT_TOPICS = {
  math: [
    { id: 'm1', name: 'Простейшие задачи (1)', done: false, toggleCount: 0 },
    { id: 'm2', name: 'Стереометрия — простые (2)', done: false, toggleCount: 0 },
    { id: 'm3', name: 'Вероятности (4)', done: false, toggleCount: 0 },
    { id: 'm4', name: 'Простейшие уравнения (5)', done: false, toggleCount: 0 },
    { id: 'm5', name: 'Планиметрия (6)', done: false, toggleCount: 0 },
    { id: 'm6', name: 'Производная и первообразная (7)', done: false, toggleCount: 0 },
    { id: 'm7', name: 'Текстовые задачи (8)', done: false, toggleCount: 0 },
    { id: 'm8', name: 'Графики функций (9)', done: false, toggleCount: 0 },
    { id: 'm9', name: 'Вычисления (10)', done: false, toggleCount: 0 },
    { id: 'm10', name: 'Прикладная задача (11)', done: false, toggleCount: 0 },
    { id: 'm11', name: 'Иссл. функции (12)', done: false, toggleCount: 0 },
    { id: 'm12', name: 'Уравнения (13)', done: false, toggleCount: 0 },
    { id: 'm13', name: 'Стереометрия (14)', done: false, toggleCount: 0 },
    { id: 'm14', name: 'Неравенства (15)', done: false, toggleCount: 0 },
    { id: 'm15', name: 'Экономическая задача (16)', done: false, toggleCount: 0 },
    { id: 'm16', name: 'Планиметрия (17)', done: false, toggleCount: 0 },
    { id: 'm17', name: 'Параметр (18)', done: false, toggleCount: 0 },
    { id: 'm18', name: 'Теория чисел (19)', done: false, toggleCount: 0 }
  ],
  russian: [
    { id: 'r1', name: 'Информационная обработка (1-3)', done: false, toggleCount: 0 },
    { id: 'r2', name: 'Лексические нормы (4-6)', done: false, toggleCount: 0 },
    { id: 'r3', name: 'Морфологические нормы (7-8)', done: false, toggleCount: 0 },
    { id: 'r4', name: 'Орфография: корни (9)', done: false, toggleCount: 0 },
    { id: 'r5', name: 'Орфография: приставки (10)', done: false, toggleCount: 0 },
    { id: 'r6', name: 'Орфография: суффиксы (11)', done: false, toggleCount: 0 },
    { id: 'r7', name: 'Окончания глаголов (12)', done: false, toggleCount: 0 },
    { id: 'r8', name: 'НЕ и НИ (13)', done: false, toggleCount: 0 },
    { id: 'r9', name: 'Слитно/раздельно (14)', done: false, toggleCount: 0 },
    { id: 'r10', name: 'Н и НН (15)', done: false, toggleCount: 0 },
    { id: 'r11', name: 'Знаки в ССП (16)', done: false, toggleCount: 0 },
    { id: 'r12', name: 'Обособленные члены (17)', done: false, toggleCount: 0 },
    { id: 'r13', name: 'Вводные слова (18)', done: false, toggleCount: 0 },
    { id: 'r14', name: 'Знаки в СПП (19)', done: false, toggleCount: 0 },
    { id: 'r15', name: 'Сложные предложения (20-21)', done: false, toggleCount: 0 },
    { id: 'r16', name: 'Текст: содержание (22-26)', done: false, toggleCount: 0 },
    { id: 'r17', name: 'Сочинение: проблема (27)', done: false, toggleCount: 0 },
    { id: 'r18', name: 'Сочинение: комментарий (27)', done: false, toggleCount: 0 },
    { id: 'r19', name: 'Сочинение: позиция автора (27)', done: false, toggleCount: 0 },
    { id: 'r20', name: 'Сочинение: аргументация (27)', done: false, toggleCount: 0 }
  ],
  social: [
    { id: 's1', name: 'Человек и общество', done: false, toggleCount: 0 },
    { id: 's2', name: 'Познание и истина', done: false, toggleCount: 0 },
    { id: 's3', name: 'Мировоззрение', done: false, toggleCount: 0 },
    { id: 's4', name: 'Экономика: рынок', done: false, toggleCount: 0 },
    { id: 's5', name: 'Экономика: фирма', done: false, toggleCount: 0 },
    { id: 's6', name: 'Экономика: финансы', done: false, toggleCount: 0 },
    { id: 's7', name: 'Социальная сфера', done: false, toggleCount: 0 },
    { id: 's8', name: 'Соц. группы и стратификация', done: false, toggleCount: 0 },
    { id: 's9', name: 'Политика: власть', done: false, toggleCount: 0 },
    { id: 's10', name: 'Политика: формы правления', done: false, toggleCount: 0 },
    { id: 's11', name: 'Право: основы', done: false, toggleCount: 0 },
    { id: 's12', name: 'Право: гражданское', done: false, toggleCount: 0 },
    { id: 's13', name: 'Право: семейное и трудовое', done: false, toggleCount: 0 },
    { id: 's14', name: 'Право: конституционное', done: false, toggleCount: 0 },
    { id: 's15', name: 'Работа с текстом (17-19)', done: false, toggleCount: 0 },
    { id: 's16', name: 'Понятия и примеры (20-22)', done: false, toggleCount: 0 },
    { id: 's17', name: 'Анализ ситуации (23-24)', done: false, toggleCount: 0 },
    { id: 's18', name: 'Мини-сочинение (25)', done: false, toggleCount: 0 }
  ]
};

const DEFAULT_GOALS = {
  minimum: {
    title: 'Минимум: Финуниверситет',
    items: ['Математика 75+ (подтверждение олимпиады)', 'Русский 70+ (медаль)', 'Общество стабильно']
  },
  maximum: {
    title: 'Максимум: ВШЭ',
    items: ['Математика 90+', 'Русский 90+', 'Общество 90+', 'Медаль']
  }
};

const DEFAULT_WEEKLY = [
  { day: 'Пн', items: [
    { time: '8:00-14:30', activity: 'Школа', subject: null, color: 'school' },
    { time: '16:00-16:20', activity: '🐕 Прогулка', subject: null, color: 'dog' },
    { time: '16:30-19:45', activity: 'Школково — 2 блока', subject: 'math', color: 'math' },
    { time: '20:45-22:15', activity: 'Русский (ЕГЭленд)', subject: 'russian', color: 'russian' }
  ]},
  { day: 'Вт', items: [
    { time: '8:00-14:30', activity: 'Школа', subject: null, color: 'school' },
    { time: '16:00-16:20', activity: '🐕 Прогулка', subject: null, color: 'dog' },
    { time: '16:30-18:00', activity: 'Общество (ЕГЭленд)', subject: 'social', color: 'social' },
    { time: '19:00-20:30', activity: 'Тренировка', subject: null, color: 'training' }
  ]},
  { day: 'Ср', items: [
    { time: '8:00-14:30', activity: 'Школа', subject: null, color: 'school' },
    { time: '16:00-16:20', activity: '🐕 Прогулка', subject: null, color: 'dog' },
    { time: '16:30-19:45', activity: 'Школково — 2 блока', subject: 'math', color: 'math' },
    { time: '20:45-22:15', activity: 'Общество (ЕГЭленд)', subject: 'social', color: 'social' }
  ]},
  { day: 'Чт', items: [
    { time: '8:00-14:30', activity: 'Школа', subject: null, color: 'school' },
    { time: '16:00-16:20', activity: '🐕 Прогулка', subject: null, color: 'dog' },
    { time: '16:30-18:00', activity: 'Русский (ЕГЭленд)', subject: 'russian', color: 'russian' },
    { time: '19:00-20:30', activity: 'Тренировка', subject: null, color: 'training' }
  ]},
  { day: 'Пт', items: [
    { time: '8:00-14:30', activity: 'Школа', subject: null, color: 'school' },
    { time: '16:00-16:20', activity: '🐕 Прогулка', subject: null, color: 'dog' },
    { time: '16:30-18:00', activity: 'Математика — добивка', subject: 'math', color: 'math' },
    { time: '18:15-19:45', activity: 'Русский/общество — долги', subject: null, color: 'mixed' }
  ]},
  { day: 'Сб', items: [
    { time: 'до 15:00', activity: 'Священное утро отдыха', subject: null, color: 'rest' },
    { time: '15:00-16:00', activity: 'Олимп. математика', subject: 'math', color: 'math' },
    { time: '16:00-16:20', activity: '🐕 Прогулка', subject: null, color: 'dog' },
    { time: '19:00-20:30', activity: 'Тренировка', subject: null, color: 'training' }
  ]},
  { day: 'Вс', items: [
    { time: '11:00-15:00', activity: 'Пробник (раз в 2 нед)', subject: null, color: 'test' },
    { time: '17:00-17:20', activity: '🐕 Прогулка', subject: null, color: 'dog' },
    { time: '22:00-22:45', activity: '✎ Планирование недели', subject: null, color: 'plan' }
  ]}
];

const DEFAULT_YEAR_PLAN = [
  { month: 'Июнь', stage: 'Диагностика', tasks: '3 пробника, анализ дыр', progress: 0 },
  { month: 'Июль', stage: 'Фундамент', tasks: 'Закрытие критичных дыр + неделя отпуска', progress: 0 },
  { month: 'Август', stage: 'Выход на курсы', tasks: 'Регистрация на платформах', progress: 0 },
  { month: 'Сентябрь', stage: 'Старт курсов', tasks: 'Адаптация, мягкий вход', progress: 0 },
  { month: 'Октябрь', stage: 'Тестовая часть', tasks: 'Матем 1-11, рус 1-26, общ 1-16', progress: 0 },
  { month: 'Ноябрь', stage: 'Тестовая часть', tasks: 'Критерии сочинения', progress: 0 },
  { month: 'Декабрь', stage: 'Вторая часть', tasks: 'Параметры, сочинение', progress: 0 },
  { month: 'Январь', stage: 'Вторая часть', tasks: 'Каникулы: баланс', progress: 0 },
  { month: 'Февраль', stage: 'Нарешка', tasks: 'Полные варианты', progress: 0 },
  { month: 'Март', stage: 'Шлифовка', tasks: 'Следим за выгоранием', progress: 0 },
  { month: 'Апрель', stage: 'Повторение', tasks: 'Тайминг', progress: 0 },
  { month: 'Май', stage: 'Финиш', tasks: 'Лёгкая нарешка', progress: 0 }
];

const DEFAULT_CHECKPOINTS = [
  { id: 'cp1', date: '2026-06-30', title: 'Диагностический пробник матем.', done: false, type: 'test' },
  { id: 'cp2', date: '2026-07-31', title: 'Контрольный пробник', done: false, type: 'test' },
  { id: 'cp3', date: '2026-09-01', title: 'Старт курсов', done: false, type: 'event' },
  { id: 'cp4', date: '2026-10-31', title: 'Пробник по матем.', done: false, type: 'test' }
];

const ACHIEVEMENTS = [
  { id: 'first_topic', name: 'Первая тема', desc: 'Закрой свою первую тему', icon: 'star', color: '#FFD60A',
    check: (s) => s.totalDoneTopics >= 1 },
  { id: 'streak_3', name: 'Три дня подряд', desc: '3 дня подряд в приложении', icon: 'flame', color: '#FF9500',
    check: (s) => s.streak >= 3 },
  { id: 'streak_7', name: 'Неделя!', desc: '7 дней подряд', icon: 'flame', color: '#FF3B30',
    check: (s) => s.streak >= 7 },
  { id: 'streak_30', name: 'Месяц без срывов', desc: '30 дней подряд', icon: 'crown', color: '#AF52DE',
    check: (s) => s.streak >= 30 },
  { id: 'topics_10', name: 'Десятка', desc: 'Закрыто 10 тем', icon: 'medal', color: '#34C759',
    check: (s) => s.totalDoneTopics >= 10 },
  { id: 'topics_25', name: 'Четверть пути', desc: 'Закрыто 25 тем', icon: 'shield', color: '#007AFF',
    check: (s) => s.totalDoneTopics >= 25 },
  { id: 'test_1', name: 'Первый пробник', desc: 'Записан первый балл', icon: 'brain', color: '#5856D6',
    check: (s) => s.totalTests >= 1 },
  { id: 'test_5', name: 'Серьёзный подход', desc: '5 пробников', icon: 'brain', color: '#FF2D55',
    check: (s) => s.totalTests >= 5 },
  { id: 'pomodoro_1', name: 'Первый Pomodoro', desc: 'Завершена сессия', icon: 'timer', color: '#FF9500',
    check: (s) => s.totalSessions >= 1 },
  { id: 'pomodoro_10', name: '10 сессий', desc: 'Pomodoro 10 раз', icon: 'timer', color: '#34C759',
    check: (s) => s.totalSessions >= 10 },
  { id: 'hours_10', name: '10 часов учёбы', desc: 'Накоплено 10 ч', icon: 'clock', color: '#007AFF',
    check: (s) => s.totalHours >= 10 },
  { id: 'hours_50', name: '50 часов учёбы', desc: 'Полсотни часов', icon: 'clock', color: '#AF52DE',
    check: (s) => s.totalHours >= 50 },
  { id: 'reflection_3', name: 'Рефлексия', desc: '3 записи в дневнике', icon: 'heart', color: '#FF2D55',
    check: (s) => s.totalReflections >= 3 },
  { id: 'task_10', name: 'Делатель', desc: 'Закрыто 10 задач', icon: 'check', color: '#34C759',
    check: (s) => s.doneTasksCount >= 10 }
];

const TEACHER_QUOTES = [
  { text: "Математика — это не про формулы, это про умение мыслить.", author: "М. Коваль, Школково" },
  { text: "Сочинение пишется по чётким критериям. Сначала структура, потом красота.", author: "Ася, ЕГЭленд" },
  { text: "В обществе важны не определения, а примеры. На каждый термин — свой пример.", author: "Саша, ЕГЭленд" },
  { text: "Не бойтесь параметров. Бойтесь не разобрать их.", author: "М. Коваль, Школково" }
];

// =====================================================
// УТИЛИТЫ
// =====================================================
// ✅ Адаптировано для Vercel: используем localStorage вместо window.storage
const storage = {
  async get(key, defaultValue) {
    try {
      const val = localStorage.getItem(key);
      return val !== null ? JSON.parse(val) : defaultValue;
    } catch { return defaultValue; }
  },
  async set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); }
    catch (e) { console.error('Storage error:', e); }
  }
};

const daysBetween = (d1, d2) => Math.ceil((d2 - d1) / 86400000);
const formatDate = (d) => d.toLocaleDateString('ru-RU', { day: 'numeric', month: 'short' });
const formatMinutes = (m) => {
  const h = Math.floor(m / 60);
  const min = Math.round(m % 60);
  return h > 0 ? `${h}ч ${min}м` : `${min}м`;
};

// =====================================================
// БАЗОВЫЕ КОМПОНЕНТЫ
// =====================================================
const Card = ({ children, style = {}, onClick }) => (
  <div onClick={onClick} style={{
    background: 'white', borderRadius: 16, padding: 16, marginBottom: 12,
    boxShadow: '0 1px 3px rgba(0,0,0,0.04)',
    cursor: onClick ? 'pointer' : 'default', ...style
  }}>
    {children}
  </div>
);

const Section = ({ title, right, children }) => (
  <div style={{ marginBottom: 24 }}>
    <div style={{
      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
      marginBottom: 12, padding: '0 4px'
    }}>
      <h3 style={{ fontSize: 13, fontWeight: 600, color: '#6E6E73', textTransform: 'uppercase', letterSpacing: 0.5, margin: 0 }}>
        {title}
      </h3>
      {right}
    </div>
    {children}
  </div>
);

const IconBtn = ({ children, onClick, color = '#007AFF', size = 32 }) => (
  <button onClick={onClick} style={{
    width: size, height: size, borderRadius: size / 2,
    background: 'transparent', border: 'none',
    display: 'flex', alignItems: 'center', justifyContent: 'center',
    cursor: 'pointer', color, padding: 0
  }}>{children}</button>
);

const ProgressRing = ({ progress, size = 80, strokeWidth = 8, color = '#007AFF' }) => {
  const radius = (size - strokeWidth) / 2;
  const circ = radius * 2 * Math.PI;
  const offset = circ - (progress / 100) * circ;
  return (
    <div style={{ position: 'relative', width: size, height: size }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <circle cx={size/2} cy={size/2} r={radius} stroke="#F2F2F7" strokeWidth={strokeWidth} fill="none" />
        <circle cx={size/2} cy={size/2} r={radius} stroke={color} strokeWidth={strokeWidth} fill="none"
          strokeDasharray={circ} strokeDashoffset={offset} strokeLinecap="round"
          style={{ transition: 'stroke-dashoffset 0.5s ease' }} />
      </svg>
      <div style={{
        position: 'absolute', top: 0, left: 0, width: size, height: size,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: size / 4, fontWeight: 600, color: '#1C1C1E'
      }}>{Math.round(progress)}%</div>
    </div>
  );
};

const getAchievementIcon = (icon, size = 22, color = 'white') => {
  const props = { size, color, strokeWidth: 2 };
  const map = {
    star: <Star {...props} />, flame: <Flame {...props} />,
    crown: <Crown {...props} />, medal: <Medal {...props} />,
    shield: <ShieldCheck {...props} />, brain: <Brain {...props} />,
    timer: <Timer {...props} />, clock: <Clock {...props} />,
    heart: <Heart {...props} />, check: <Check {...props} />
  };
  return map[icon] || <Award {...props} />;
};

// =====================================================
// ЭКРАН: ДАШБОРД
// =====================================================
const Dashboard = ({ topics, tasks, checkpoints, streak, achievements, totalHours, onAddTask, onShowAI }) => {
  const today = new Date();
  const daysToExam = daysBetween(today, EXAM_DATE);
  const totalDays = daysBetween(START_DATE, EXAM_DATE);
  const journeyProgress = Math.max(0, Math.min(100, ((totalDays - daysToExam) / totalDays) * 100));
  const dayIdx = today.getDate() % QUOTES.length;
  const quote = QUOTES[dayIdx];
  const useTeacherQuote = today.getDate() % 4 === 0;
  const displayQuote = useTeacherQuote ? TEACHER_QUOTES[today.getDate() % TEACHER_QUOTES.length] : quote;

  const subjectProgress = Object.keys(SUBJECTS).map(key => {
    const list = topics[key] || [];
    const done = list.filter(t => t.done).length;
    return { key, ...SUBJECTS[key], progress: list.length ? (done / list.length) * 100 : 0, done, total: list.length };
  });

  const upcomingTasks = (tasks || []).filter(t => !t.done).slice(0, 3);
  const upcomingCheckpoints = (checkpoints || [])
    .filter(c => !c.done && new Date(c.date) >= today)
    .sort((a, b) => new Date(a.date) - new Date(b.date))
    .slice(0, 3);

  const earned = ACHIEVEMENTS.filter(a => achievements.includes(a.id)).slice(-3);

  return (
    <div>
      {/* Шапка */}
      <div style={{
        background: 'linear-gradient(135deg, #007AFF 0%, #5856D6 100%)',
        borderRadius: 20, padding: 20, marginBottom: 16, color: 'white'
      }}>
        <div style={{ fontSize: 13, opacity: 0.85, marginBottom: 4 }}>До экзамена</div>
        <div style={{ fontSize: 44, fontWeight: 700, lineHeight: 1, marginBottom: 8 }}>
          {daysToExam} <span style={{ fontSize: 18, fontWeight: 500, opacity: 0.85 }}>дней</span>
        </div>
        <div style={{
          marginTop: 12, padding: 10, background: 'rgba(255,255,255,0.18)', borderRadius: 10,
          display: 'flex', alignItems: 'flex-start', gap: 10
        }}>
          <Quote size={16} style={{ flexShrink: 0, marginTop: 2, opacity: 0.85 }} />
          <div style={{ fontSize: 13, lineHeight: 1.4 }}>
            <div style={{ fontStyle: 'italic' }}>{displayQuote.text}</div>
            {displayQuote.author && (
              <div style={{ fontSize: 11, opacity: 0.75, marginTop: 4 }}>— {displayQuote.author}</div>
            )}
          </div>
        </div>
      </div>

      {/* AI-куратор */}
      <Card onClick={onShowAI} style={{
        background: 'linear-gradient(135deg, #FFE5EC 0%, #E5F1FF 100%)',
        cursor: 'pointer'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{
            width: 44, height: 44, borderRadius: 22,
            background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <Sparkles size={22} color="#AF52DE" />
          </div>
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 15, fontWeight: 600, color: '#1C1C1E' }}>AI-куратор</div>
            <div style={{ fontSize: 12, color: '#6E6E73' }}>Спроси про любую тему ЕГЭ</div>
          </div>
          <ChevronRight size={20} color="#8E8E93" />
        </div>
      </Card>

      {/* Прогресс по предметам */}
      <Section title="Прогресс по предметам">
        <Card>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
            {subjectProgress.map(s => (
              <div key={s.key} style={{ textAlign: 'center' }}>
                <ProgressRing progress={s.progress} color={s.color} size={70} strokeWidth={6} />
                <div style={{ fontSize: 12, fontWeight: 600, marginTop: 8, color: '#1C1C1E' }}>{s.short}</div>
                <div style={{ fontSize: 11, color: '#8E8E93' }}>{s.done}/{s.total}</div>
              </div>
            ))}
          </div>
        </Card>
      </Section>

      {/* Стат-карты */}
      <Section title="Статистика">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Card style={{ padding: 14, marginBottom: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <Flame size={16} color="#FF9500" />
              <span style={{ fontSize: 12, color: '#8E8E93', fontWeight: 500 }}>СЕРИЯ</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#1C1C1E' }}>
              {streak}<span style={{ fontSize: 13, fontWeight: 500, color: '#8E8E93' }}> дн.</span>
            </div>
          </Card>
          <Card style={{ padding: 14, marginBottom: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <Clock size={16} color="#007AFF" />
              <span style={{ fontSize: 12, color: '#8E8E93', fontWeight: 500 }}>ВСЕГО</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#1C1C1E' }}>
              {Math.round(totalHours)}<span style={{ fontSize: 13, fontWeight: 500, color: '#8E8E93' }}> ч</span>
            </div>
          </Card>
          <Card style={{ padding: 14, marginBottom: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <Trophy size={16} color="#FFD60A" />
              <span style={{ fontSize: 12, color: '#8E8E93', fontWeight: 500 }}>ДОСТИЖ.</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#1C1C1E' }}>
              {achievements.length}<span style={{ fontSize: 13, fontWeight: 500, color: '#8E8E93' }}>/{ACHIEVEMENTS.length}</span>
            </div>
          </Card>
          <Card style={{ padding: 14, marginBottom: 0 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 4 }}>
              <TrendingUp size={16} color="#34C759" />
              <span style={{ fontSize: 12, color: '#8E8E93', fontWeight: 500 }}>ПУТЬ</span>
            </div>
            <div style={{ fontSize: 24, fontWeight: 700, color: '#1C1C1E' }}>
              {Math.round(journeyProgress)}<span style={{ fontSize: 13, fontWeight: 500, color: '#8E8E93' }}>%</span>
            </div>
          </Card>
        </div>
      </Section>

      {/* Последние достижения */}
      {earned.length > 0 && (
        <Section title="Последние достижения">
          <Card>
            <div style={{ display: 'flex', gap: 12, overflow: 'auto' }}>
              {earned.map(a => (
                <div key={a.id} style={{
                  display: 'flex', flexDirection: 'column', alignItems: 'center',
                  minWidth: 80, flex: 1
                }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: 28,
                    background: a.color, display: 'flex', alignItems: 'center', justifyContent: 'center',
                    marginBottom: 6
                  }}>
                    {getAchievementIcon(a.icon, 26)}
                  </div>
                  <div style={{ fontSize: 11, fontWeight: 600, color: '#1C1C1E', textAlign: 'center' }}>{a.name}</div>
                </div>
              ))}
            </div>
          </Card>
        </Section>
      )}

      {/* Контрольные точки */}
      {upcomingCheckpoints.length > 0 && (
        <Section title="Контрольные точки">
          <Card>
            {upcomingCheckpoints.map((cp, i) => (
              <div key={cp.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                paddingTop: i === 0 ? 0 : 10, paddingBottom: 10,
                borderBottom: i < upcomingCheckpoints.length - 1 ? '0.5px solid #F2F2F7' : 'none'
              }}>
                <div style={{
                  width: 40, height: 40, borderRadius: 10,
                  background: cp.type === 'test' ? '#FFE5E7' : '#E5F1FF',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  color: cp.type === 'test' ? '#FF3B30' : '#007AFF'
                }}>
                  {cp.type === 'test' ? <Brain size={20} /> : <Award size={20} />}
                </div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: '#1C1C1E' }}>{cp.title}</div>
                  <div style={{ fontSize: 12, color: '#8E8E93' }}>
                    через {daysBetween(today, new Date(cp.date))} дн.
                  </div>
                </div>
              </div>
            ))}
          </Card>
        </Section>
      )}

      {/* Задачи */}
      <Section title="Текущие задачи" right={
        <button onClick={onAddTask} style={{
          background: 'none', border: 'none', color: '#007AFF', fontSize: 14, fontWeight: 500, cursor: 'pointer'
        }}>+ Добавить</button>
      }>
        {upcomingTasks.length === 0 ? (
          <Card>
            <div style={{ textAlign: 'center', padding: 20, color: '#8E8E93' }}>
              <CheckSquare size={28} style={{ marginBottom: 8, opacity: 0.5 }} />
              <div style={{ fontSize: 13 }}>Нет активных задач</div>
            </div>
          </Card>
        ) : (
          <Card>
            {upcomingTasks.map((task, i) => (
              <div key={task.id} style={{
                display: 'flex', alignItems: 'center', gap: 12,
                paddingTop: i === 0 ? 0 : 10, paddingBottom: 10,
                borderBottom: i < upcomingTasks.length - 1 ? '0.5px solid #F2F2F7' : 'none'
              }}>
                <div style={{
                  width: 6, height: 32, borderRadius: 3,
                  background: task.priority === 'high' ? '#FF3B30' : task.priority === 'medium' ? '#FF9500' : '#34C759'
                }} />
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 14, fontWeight: 500, color: '#1C1C1E' }}>{task.title}</div>
                  {task.subject && (
                    <div style={{ fontSize: 12, color: SUBJECTS[task.subject]?.color }}>
                      {SUBJECTS[task.subject]?.name}
                    </div>
                  )}
                </div>
              </div>
            ))}
          </Card>
        )}
      </Section>
    </div>
  );
};

// =====================================================
// AI-КУРАТОР (модалка)
// =====================================================
const AIModal = ({ onClose }) => {
  const [copied, setCopied] = React.useState(null);
  const askQuestions = [
    { topic: 'Параметры', q: 'Объясни мне задачу с параметром на ЕГЭ по математике' },
    { topic: 'Сочинение', q: 'Помоги написать комментарий в сочинении ЕГЭ по русскому' },
    { topic: 'Право', q: 'Расскажи кратко основы права для ЕГЭ по обществу' },
    { topic: 'Стереометрия', q: 'Помоги разобрать задачу 14 по стереометрии' },
    { topic: 'Экономика', q: 'Объясни блок «Экономика» в обществе с примерами' },
    { topic: 'Тонкие моменты', q: 'Какие тонкие моменты в моём графике стоит проконтролировать на этой неделе?' }
  ];

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
      background: 'rgba(0,0,0,0.5)', zIndex: 100,
      display: 'flex', alignItems: 'flex-end',
      paddingBottom: 'env(safe-area-inset-bottom)'
    }} onClick={onClose}>
      <div onClick={e => e.stopPropagation()} style={{
        width: '100%', background: 'white',
        borderTopLeftRadius: 20, borderTopRightRadius: 20,
        padding: 20, maxHeight: '85%', overflow: 'auto'
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <div>
            <div style={{ fontSize: 20, fontWeight: 700, color: '#1C1C1E' }}>AI-куратор</div>
            <div style={{ fontSize: 13, color: '#8E8E93', marginTop: 2 }}>Спроси Claude про любую тему</div>
          </div>
          <IconBtn onClick={onClose} color="#8E8E93">
            <X size={20} />
          </IconBtn>
        </div>

        <div style={{
          padding: 12, background: '#F2F2F7', borderRadius: 12, marginBottom: 16,
          display: 'flex', alignItems: 'flex-start', gap: 10
        }}>
          <Sparkles size={16} color="#AF52DE" style={{ flexShrink: 0, marginTop: 2 }} />
          <div style={{ fontSize: 13, color: '#1C1C1E', lineHeight: 1.4 }}>
            Нажми на любой вопрос — он отправится в чат и я подробно отвечу.
          </div>
        </div>

        <div style={{ fontSize: 13, fontWeight: 600, color: '#6E6E73', marginBottom: 10, textTransform: 'uppercase', letterSpacing: 0.5 }}>
          Популярные темы
        </div>

        {askQuestions.map(q => (
          <div key={q.topic} onClick={() => {
            // ✅ Адаптировано для Vercel: копируем вопрос в буфер обмена
            if (navigator.clipboard) {
              navigator.clipboard.writeText(q.q).catch(() => {});
            }
            setCopied(q.topic);
            setTimeout(() => setCopied(null), 2000);
            onClose();
          }} style={{
            padding: 14, background: '#F2F2F7', borderRadius: 12, marginBottom: 8,
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 12
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: 18,
              background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: '#AF52DE'
            }}>
              <Lightbulb size={18} />
            </div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 500, color: '#1C1C1E' }}>{q.topic}</div>
              <div style={{ fontSize: 12, color: '#8E8E93', marginTop: 2 }}>{q.q}</div>
            </div>
          </div>
        ))}

        <div style={{ marginTop: 16, padding: 14, background: '#FFF4E5', borderRadius: 12 }}>
          <div style={{ fontSize: 12, color: '#8E5500', lineHeight: 1.4 }}>
            <strong>Подсказка:</strong> можно также написать любой свой вопрос в обычном чате — я разберу задачу, объясню тему или помогу со стратегией.
          </div>
        </div>
      </div>
    </div>
  );
};

// =====================================================
// ЭКРАН: ЦЕЛИ
// =====================================================
const Goals = ({ goals, setGoals }) => {
  const updateGoal = (key, field, value) => {
    setGoals({ ...goals, [key]: { ...goals[key], [field]: value } });
  };
  const addItem = (key) => {
    setGoals({ ...goals, [key]: { ...goals[key], items: [...(goals[key].items || []), 'Новая цель'] } });
  };
  const removeItem = (key, idx) => {
    setGoals({ ...goals, [key]: { ...goals[key], items: goals[key].items.filter((_, i) => i !== idx) } });
  };
  const updateItem = (key, idx, value) => {
    const items = [...goals[key].items];
    items[idx] = value;
    setGoals({ ...goals, [key]: { ...goals[key], items } });
  };

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #FF9500 0%, #FF3B30 100%)',
        borderRadius: 20, padding: 20, marginBottom: 16, color: 'white'
      }}>
        <Target size={28} style={{ marginBottom: 8 }} />
        <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Две планки целей</div>
        <div style={{ fontSize: 13, opacity: 0.9, lineHeight: 1.4 }}>
          Принцип SMART: измеримые и достижимые
        </div>
      </div>

      {['minimum', 'maximum'].map(key => (
        <Card key={key}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 12 }}>
            <div style={{
              width: 32, height: 32, borderRadius: 8,
              background: key === 'minimum' ? '#E5F1FF' : '#FFE5EC',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: key === 'minimum' ? '#007AFF' : '#FF3B30'
            }}>
              {key === 'minimum' ? <Check size={18} /> : <Award size={18} />}
            </div>
            <input value={goals[key]?.title || ''} onChange={(e) => updateGoal(key, 'title', e.target.value)}
              style={{ flex: 1, border: 'none', fontSize: 16, fontWeight: 600,
                color: '#1C1C1E', background: 'transparent', outline: 'none' }} />
          </div>
          {(goals[key]?.items || []).map((item, idx) => (
            <div key={idx} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '8px 0', borderTop: idx === 0 ? '0.5px solid #F2F2F7' : 'none',
              borderBottom: '0.5px solid #F2F2F7'
            }}>
              <div style={{
                width: 6, height: 6, borderRadius: 3,
                background: key === 'minimum' ? '#007AFF' : '#FF3B30', flexShrink: 0
              }} />
              <input value={item} onChange={(e) => updateItem(key, idx, e.target.value)}
                style={{ flex: 1, border: 'none', fontSize: 14, color: '#1C1C1E',
                  background: 'transparent', outline: 'none' }} />
              <IconBtn onClick={() => removeItem(key, idx)} color="#FF3B30" size={28}>
                <Trash2 size={14} />
              </IconBtn>
            </div>
          ))}
          <button onClick={() => addItem(key)} style={{
            marginTop: 10, background: 'none', border: 'none',
            color: key === 'minimum' ? '#007AFF' : '#FF3B30',
            fontSize: 14, fontWeight: 500, cursor: 'pointer',
            display: 'flex', alignItems: 'center', gap: 4
          }}>
            <Plus size={14} /> Добавить пункт
          </button>
        </Card>
      ))}
    </div>
  );
};

// =====================================================
// ЭКРАН: РАСПИСАНИЕ + КАЛЕНДАРЬ
// =====================================================
const Schedule = ({ weekly, setWeekly, yearPlan, setYearPlan, checkpoints, onStartTimer }) => {
  const [view, setView] = useState('week');
  const [editingDay, setEditingDay] = useState(null);

  const colorMap = {
    school: '#FFE9B3', math: '#C9E4FF', russian: '#D4F4DC', social: '#EFE0F7',
    mixed: '#FFE5D9', training: '#FFCCCC', dog: '#D9F2D0',
    rest: '#F2E6FF', test: '#FFE5E7', plan: '#FFE0B3'
  };

  const updateActivity = (di, ii, f, v) => {
    const nw = [...weekly]; nw[di].items[ii][f] = v; setWeekly(nw);
  };
  const addActivity = (di) => {
    const nw = [...weekly];
    nw[di].items.push({ time: '00:00-00:00', activity: 'Новое', subject: null, color: 'rest' });
    setWeekly(nw);
  };
  const removeActivity = (di, ii) => {
    const nw = [...weekly]; nw[di].items = nw[di].items.filter((_, i) => i !== ii); setWeekly(nw);
  };
  const updateYearProgress = (idx, v) => {
    const np = [...yearPlan]; np[idx].progress = v; setYearPlan(np);
  };

  // Календарь — текущий месяц
  const today = new Date();
  const monthStart = new Date(today.getFullYear(), today.getMonth(), 1);
  const monthEnd = new Date(today.getFullYear(), today.getMonth() + 1, 0);
  const daysInMonth = monthEnd.getDate();
  const firstDayWeekday = (monthStart.getDay() + 6) % 7; // пн = 0
  const calendarDays = [];
  for (let i = 0; i < firstDayWeekday; i++) calendarDays.push(null);
  for (let i = 1; i <= daysInMonth; i++) calendarDays.push(i);

  const cpByDate = {};
  checkpoints.forEach(cp => {
    const d = new Date(cp.date);
    if (d.getMonth() === today.getMonth() && d.getFullYear() === today.getFullYear()) {
      cpByDate[d.getDate()] = cp;
    }
  });

  return (
    <div>
      <div style={{
        display: 'flex', background: '#F2F2F7', borderRadius: 10,
        padding: 3, marginBottom: 16
      }}>
        {[
          { key: 'week', label: 'Неделя' },
          { key: 'calendar', label: 'Календарь' },
          { key: 'year', label: 'Год' }
        ].map(opt => (
          <button key={opt.key} onClick={() => setView(opt.key)} style={{
            flex: 1, padding: '8px 0',
            background: view === opt.key ? 'white' : 'transparent',
            border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 500,
            color: view === opt.key ? '#1C1C1E' : '#8E8E93',
            boxShadow: view === opt.key ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
            cursor: 'pointer', transition: 'all 0.2s'
          }}>{opt.label}</button>
        ))}
      </div>

      {view === 'week' && (
        <div>
          {weekly.map((day, dayIdx) => (
            <Card key={day.day}>
              <div style={{
                display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                marginBottom: 12
              }}>
                <div style={{ fontSize: 17, fontWeight: 600, color: '#1C1C1E' }}>
                  {{Пн:'Понедельник',Вт:'Вторник',Ср:'Среда',Чт:'Четверг',Пт:'Пятница',Сб:'Суббота',Вс:'Воскресенье'}[day.day]}
                </div>
                <button onClick={() => setEditingDay(editingDay === dayIdx ? null : dayIdx)} style={{
                  background: 'none', border: 'none', color: '#007AFF',
                  fontSize: 14, fontWeight: 500, cursor: 'pointer'
                }}>{editingDay === dayIdx ? 'Готово' : 'Изм.'}</button>
              </div>
              {day.items.map((item, itemIdx) => (
                <div key={itemIdx} style={{
                  display: 'flex', alignItems: 'center', gap: 10,
                  padding: '8px 10px', marginBottom: 6,
                  background: colorMap[item.color] || '#F2F2F7', borderRadius: 10
                }}>
                  {editingDay === dayIdx ? (
                    <>
                      <input value={item.time} onChange={(e) => updateActivity(dayIdx, itemIdx, 'time', e.target.value)}
                        style={{ width: 80, border: 'none', background: 'rgba(255,255,255,0.7)',
                          borderRadius: 6, padding: '4px 6px', fontSize: 12, fontWeight: 500 }} />
                      <input value={item.activity} onChange={(e) => updateActivity(dayIdx, itemIdx, 'activity', e.target.value)}
                        style={{ flex: 1, border: 'none', background: 'rgba(255,255,255,0.7)',
                          borderRadius: 6, padding: '4px 6px', fontSize: 13 }} />
                      <IconBtn onClick={() => removeActivity(dayIdx, itemIdx)} color="#FF3B30" size={24}>
                        <X size={14} />
                      </IconBtn>
                    </>
                  ) : (
                    <>
                      <div style={{ fontSize: 12, fontWeight: 600, color: '#1C1C1E', minWidth: 80 }}>
                        {item.time}
                      </div>
                      <div style={{ flex: 1, fontSize: 13, color: '#1C1C1E' }}>{item.activity}</div>
                      {item.subject && (
                        <IconBtn onClick={() => onStartTimer(item.subject)}
                          color={SUBJECTS[item.subject]?.color} size={28}>
                          <Play size={14} />
                        </IconBtn>
                      )}
                    </>
                  )}
                </div>
              ))}
              {editingDay === dayIdx && (
                <button onClick={() => addActivity(dayIdx)} style={{
                  width: '100%', marginTop: 8, padding: '10px',
                  background: '#F2F2F7', border: 'none', borderRadius: 10,
                  color: '#007AFF', fontSize: 13, fontWeight: 500, cursor: 'pointer'
                }}>
                  <Plus size={14} style={{ verticalAlign: 'middle', marginRight: 4 }} />
                  Добавить активность
                </button>
              )}
            </Card>
          ))}
        </div>
      )}

      {view === 'calendar' && (
        <Card>
          <div style={{ fontSize: 17, fontWeight: 600, marginBottom: 12, color: '#1C1C1E', textAlign: 'center' }}>
            {today.toLocaleDateString('ru-RU', { month: 'long', year: 'numeric' })}
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 4 }}>
            {['Пн','Вт','Ср','Чт','Пт','Сб','Вс'].map(d => (
              <div key={d} style={{ textAlign: 'center', fontSize: 11, fontWeight: 600,
                color: '#8E8E93', padding: '6px 0' }}>{d}</div>
            ))}
            {calendarDays.map((d, i) => {
              if (d === null) return <div key={i} />;
              const isToday = d === today.getDate();
              const cp = cpByDate[d];
              return (
                <div key={i} style={{
                  aspectRatio: '1', borderRadius: 8,
                  background: isToday ? '#007AFF' : cp ? (cp.type === 'test' ? '#FFE5E7' : '#E5F1FF') : 'transparent',
                  display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center',
                  fontSize: 14, fontWeight: 500,
                  color: isToday ? 'white' : cp ? (cp.type === 'test' ? '#FF3B30' : '#007AFF') : '#1C1C1E',
                  position: 'relative'
                }}>
                  {d}
                  {cp && !isToday && (
                    <div style={{
                      width: 4, height: 4, borderRadius: 2,
                      background: cp.type === 'test' ? '#FF3B30' : '#007AFF',
                      marginTop: 2
                    }} />
                  )}
                </div>
              );
            })}
          </div>
          <div style={{ marginTop: 16, fontSize: 12, color: '#8E8E93', display: 'flex', gap: 12, justifyContent: 'center' }}>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 8, height: 8, borderRadius: 4, background: '#FF3B30' }} /> Пробник
            </span>
            <span style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
              <span style={{ width: 8, height: 8, borderRadius: 4, background: '#007AFF' }} /> Событие
            </span>
          </div>
        </Card>
      )}

      {view === 'year' && (
        <div>
          <Card>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
              {yearPlan.map((m, idx) => (
                <div key={m.month} style={{
                  padding: 10, borderRadius: 10,
                  background: m.progress >= 70 ? '#E3F8E8' : m.progress >= 30 ? '#FFF4E5' : '#F2F2F7'
                }}>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#1C1C1E' }}>{m.month}</div>
                  <div style={{ fontSize: 11, color: '#6E6E73', marginTop: 2, marginBottom: 6 }}>{m.stage}</div>
                  <div style={{ height: 4, background: 'rgba(0,0,0,0.06)', borderRadius: 2, overflow: 'hidden' }}>
                    <div style={{
                      height: '100%', width: `${m.progress}%`,
                      background: m.progress >= 70 ? '#34C759' : m.progress >= 30 ? '#FF9500' : '#007AFF'
                    }} />
                  </div>
                  <div style={{ fontSize: 11, color: '#8E8E93', marginTop: 4 }}>{m.progress}%</div>
                </div>
              ))}
            </div>
          </Card>
          {yearPlan.map((m, idx) => (
            <Card key={`detail-${m.month}`}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                <div>
                  <div style={{ fontSize: 15, fontWeight: 600, color: '#1C1C1E' }}>{m.month}</div>
                  <div style={{ fontSize: 12, color: '#8E8E93' }}>{m.stage}</div>
                </div>
                <div style={{ fontSize: 13, fontWeight: 600, color: '#1C1C1E' }}>{m.progress}%</div>
              </div>
              <div style={{ fontSize: 13, color: '#6E6E73', marginBottom: 10 }}>{m.tasks}</div>
              <input type="range" min="0" max="100" step="5" value={m.progress}
                onChange={(e) => updateYearProgress(idx, parseInt(e.target.value))}
                style={{ width: '100%' }} />
            </Card>
          ))}
        </div>
      )}
    </div>
  );
};

// =====================================================
// ЭКРАН: ТЕМЫ ЕГЭ + СЛАБЫЕ ТЕМЫ
// =====================================================
const Topics = ({ topics, setTopics }) => {
  const [activeSubject, setActiveSubject] = useState('math');
  const [newTopic, setNewTopic] = useState('');

  const toggleTopic = (id) => {
    setTopics({
      ...topics,
      [activeSubject]: topics[activeSubject].map(t =>
        t.id === id ? { ...t, done: !t.done, toggleCount: (t.toggleCount || 0) + 1 } : t
      )
    });
  };

  const addTopic = () => {
    if (!newTopic.trim()) return;
    setTopics({
      ...topics,
      [activeSubject]: [...topics[activeSubject], {
        id: `${activeSubject}_${Date.now()}`, name: newTopic, done: false, toggleCount: 0
      }]
    });
    setNewTopic('');
  };

  const removeTopic = (id) => {
    setTopics({ ...topics, [activeSubject]: topics[activeSubject].filter(t => t.id !== id) });
  };

  const updateTopicName = (id, name) => {
    setTopics({
      ...topics,
      [activeSubject]: topics[activeSubject].map(t => t.id === id ? { ...t, name } : t)
    });
  };

  const subj = SUBJECTS[activeSubject];
  const list = topics[activeSubject] || [];
  const doneCount = list.filter(t => t.done).length;
  const progress = list.length ? (doneCount / list.length) * 100 : 0;

  // Слабые темы — те, что переключались 3+ раз (тыкал туда-сюда)
  const weakTopics = list.filter(t => (t.toggleCount || 0) >= 3);

  return (
    <div>
      <div style={{ display: 'flex', gap: 6, marginBottom: 16, overflow: 'auto', paddingBottom: 4 }}>
        {Object.entries(SUBJECTS).map(([key, s]) => (
          <button key={key} onClick={() => setActiveSubject(key)} style={{
            flex: 1, minWidth: 0, padding: '10px',
            background: activeSubject === key ? s.color : 'white',
            color: activeSubject === key ? 'white' : '#1C1C1E',
            border: 'none', borderRadius: 12,
            fontSize: 13, fontWeight: 500, cursor: 'pointer', transition: 'all 0.2s',
            boxShadow: activeSubject === key ? `0 4px 12px ${s.color}40` : 'none'
          }}>{s.short}</button>
        ))}
      </div>

      <Card style={{ background: subj.bgLight }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <ProgressRing progress={progress} color={subj.color} size={64} strokeWidth={6} />
          <div style={{ flex: 1 }}>
            <div style={{ fontSize: 17, fontWeight: 600, color: '#1C1C1E' }}>{subj.name}</div>
            <div style={{ fontSize: 13, color: '#6E6E73', marginTop: 2 }}>
              Пройдено {doneCount} из {list.length}
            </div>
          </div>
        </div>
      </Card>

      {weakTopics.length > 0 && (
        <Card style={{ background: '#FFF4E5', borderLeft: '3px solid #FF9500' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 8 }}>
            <AlertCircle size={18} color="#FF9500" />
            <div style={{ fontSize: 14, fontWeight: 600, color: '#8E5500' }}>
              Слабые темы — {weakTopics.length}
            </div>
          </div>
          <div style={{ fontSize: 12, color: '#8E5500', marginBottom: 8 }}>
            Эти темы вы переключали несколько раз — стоит вернуться:
          </div>
          {weakTopics.map(t => (
            <div key={t.id} style={{
              padding: '6px 10px', background: 'white', borderRadius: 8, marginBottom: 4,
              fontSize: 13, color: '#1C1C1E'
            }}>
              • {t.name}
            </div>
          ))}
        </Card>
      )}

      <Card>
        <div style={{ display: 'flex', gap: 8 }}>
          <input value={newTopic} onChange={(e) => setNewTopic(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && addTopic()}
            placeholder="Новая тема..."
            style={{ flex: 1, padding: '10px 12px', background: '#F2F2F7',
              border: 'none', borderRadius: 10, fontSize: 14, outline: 'none' }} />
          <button onClick={addTopic} style={{
            padding: '0 16px', background: subj.color, color: 'white',
            border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500, cursor: 'pointer'
          }}>+</button>
        </div>
      </Card>

      <Card>
        {list.length === 0 ? (
          <div style={{ textAlign: 'center', padding: 30, color: '#8E8E93' }}>
            <BookOpen size={28} style={{ marginBottom: 8, opacity: 0.5 }} />
            <div style={{ fontSize: 13 }}>Добавь первую тему сверху</div>
          </div>
        ) : list.map((t, i) => (
          <div key={t.id} style={{
            display: 'flex', alignItems: 'center', gap: 12,
            padding: '12px 0',
            borderBottom: i < list.length - 1 ? '0.5px solid #F2F2F7' : 'none'
          }}>
            <div onClick={() => toggleTopic(t.id)} style={{
              width: 24, height: 24, borderRadius: 12,
              border: `2px solid ${t.done ? subj.color : '#E5E5EA'}`,
              background: t.done ? subj.color : 'transparent',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              cursor: 'pointer', flexShrink: 0, transition: 'all 0.2s'
            }}>
              {t.done && <Check size={14} color="white" strokeWidth={3} />}
            </div>
            <input value={t.name} onChange={(e) => updateTopicName(t.id, e.target.value)}
              style={{ flex: 1, border: 'none', background: 'transparent',
                fontSize: 14, outline: 'none',
                color: t.done ? '#8E8E93' : '#1C1C1E',
                textDecoration: t.done ? 'line-through' : 'none' }} />
            {(t.toggleCount || 0) >= 3 && !t.done && (
              <AlertCircle size={14} color="#FF9500" />
            )}
            <IconBtn onClick={() => removeTopic(t.id)} color="#FF3B30" size={28}>
              <Trash2 size={14} />
            </IconBtn>
          </div>
        ))}
      </Card>
    </div>
  );
};

// =====================================================
// ЭКРАН: ЗАДАЧИ
// =====================================================
const Tasks = ({ tasks, setTasks, checkpoints, setCheckpoints }) => {
  const [view, setView] = useState('tasks');
  const [showForm, setShowForm] = useState(false);
  const [newTask, setNewTask] = useState({ title: '', subject: 'math', priority: 'medium' });
  const [newCp, setNewCp] = useState({ title: '', date: '', type: 'task' });

  const addTask = () => {
    if (!newTask.title.trim()) return;
    setTasks([...tasks, { id: `t_${Date.now()}`, ...newTask, done: false, createdAt: Date.now() }]);
    setNewTask({ title: '', subject: 'math', priority: 'medium' });
    setShowForm(false);
  };
  const toggleTask = (id) => setTasks(tasks.map(t => t.id === id ? { ...t, done: !t.done } : t));
  const removeTask = (id) => setTasks(tasks.filter(t => t.id !== id));

  const addCp = () => {
    if (!newCp.title.trim() || !newCp.date) return;
    setCheckpoints([...checkpoints, { id: `cp_${Date.now()}`, ...newCp, done: false }]);
    setNewCp({ title: '', date: '', type: 'task' });
    setShowForm(false);
  };
  const toggleCp = (id) => setCheckpoints(checkpoints.map(c => c.id === id ? { ...c, done: !c.done } : c));
  const removeCp = (id) => setCheckpoints(checkpoints.filter(c => c.id !== id));

  const activeTasks = tasks.filter(t => !t.done);
  const doneTasks = tasks.filter(t => t.done);
  const sortedCp = [...checkpoints].sort((a, b) => new Date(a.date) - new Date(b.date));

  return (
    <div>
      <div style={{
        display: 'flex', background: '#F2F2F7', borderRadius: 10,
        padding: 3, marginBottom: 16
      }}>
        {[{ key: 'tasks', label: 'Задачи' }, { key: 'cp', label: 'Контр. точки' }].map(opt => (
          <button key={opt.key} onClick={() => setView(opt.key)} style={{
            flex: 1, padding: '8px 0',
            background: view === opt.key ? 'white' : 'transparent',
            border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 500,
            color: view === opt.key ? '#1C1C1E' : '#8E8E93',
            boxShadow: view === opt.key ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
            cursor: 'pointer'
          }}>{opt.label}</button>
        ))}
      </div>

      {!showForm && (
        <button onClick={() => setShowForm(true)} style={{
          width: '100%', padding: 14, marginBottom: 16,
          background: '#007AFF', color: 'white',
          border: 'none', borderRadius: 12,
          fontSize: 15, fontWeight: 500, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
        }}>
          <Plus size={18} />
          {view === 'tasks' ? 'Новая задача' : 'Новая точка'}
        </button>
      )}

      {showForm && view === 'tasks' && (
        <Card>
          <input value={newTask.title} onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
            placeholder="Что нужно сделать?" autoFocus
            style={{ width: '100%', padding: 10, marginBottom: 10, background: '#F2F2F7',
              border: 'none', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            {Object.entries(SUBJECTS).map(([k, s]) => (
              <button key={k} onClick={() => setNewTask({ ...newTask, subject: k })} style={{
                flex: 1, padding: '8px 4px',
                background: newTask.subject === k ? s.color : '#F2F2F7',
                color: newTask.subject === k ? 'white' : '#1C1C1E',
                border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: 'pointer'
              }}>{s.short}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            {['low', 'medium', 'high'].map(p => (
              <button key={p} onClick={() => setNewTask({ ...newTask, priority: p })} style={{
                flex: 1, padding: '8px 4px',
                background: newTask.priority === p ?
                  (p === 'high' ? '#FF3B30' : p === 'medium' ? '#FF9500' : '#34C759') : '#F2F2F7',
                color: newTask.priority === p ? 'white' : '#1C1C1E',
                border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: 'pointer'
              }}>{p === 'high' ? 'Выс' : p === 'medium' ? 'Ср' : 'Низ'}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setShowForm(false)} style={{
              flex: 1, padding: 10, background: '#F2F2F7',
              border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500, color: '#1C1C1E', cursor: 'pointer'
            }}>Отмена</button>
            <button onClick={addTask} style={{
              flex: 1, padding: 10, background: '#007AFF', color: 'white',
              border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500, cursor: 'pointer'
            }}>Добавить</button>
          </div>
        </Card>
      )}

      {showForm && view === 'cp' && (
        <Card>
          <input value={newCp.title} onChange={(e) => setNewCp({ ...newCp, title: e.target.value })}
            placeholder="Название" autoFocus
            style={{ width: '100%', padding: 10, marginBottom: 10, background: '#F2F2F7',
              border: 'none', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
          <input type="date" value={newCp.date} onChange={(e) => setNewCp({ ...newCp, date: e.target.value })}
            style={{ width: '100%', padding: 10, marginBottom: 10, background: '#F2F2F7',
              border: 'none', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
          <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
            {[{ key: 'test', label: 'Пробник', c: '#FF3B30' },
              { key: 'event', label: 'Событие', c: '#007AFF' },
              { key: 'task', label: 'Задача', c: '#FF9500' }].map(t => (
              <button key={t.key} onClick={() => setNewCp({ ...newCp, type: t.key })} style={{
                flex: 1, padding: '8px 4px',
                background: newCp.type === t.key ? t.c : '#F2F2F7',
                color: newCp.type === t.key ? 'white' : '#1C1C1E',
                border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: 'pointer'
              }}>{t.label}</button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setShowForm(false)} style={{
              flex: 1, padding: 10, background: '#F2F2F7',
              border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500, color: '#1C1C1E', cursor: 'pointer'
            }}>Отмена</button>
            <button onClick={addCp} style={{
              flex: 1, padding: 10, background: '#007AFF', color: 'white',
              border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500, cursor: 'pointer'
            }}>Добавить</button>
          </div>
        </Card>
      )}

      {view === 'tasks' && (
        <>
          {activeTasks.length > 0 && (
            <Section title={`Активные • ${activeTasks.length}`}>
              <Card>
                {activeTasks.map((task, i) => (
                  <div key={task.id} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '12px 0',
                    borderBottom: i < activeTasks.length - 1 ? '0.5px solid #F2F2F7' : 'none'
                  }}>
                    <div onClick={() => toggleTask(task.id)} style={{
                      width: 24, height: 24, borderRadius: 12,
                      border: '2px solid #E5E5EA', background: 'transparent',
                      cursor: 'pointer', flexShrink: 0
                    }} />
                    <div style={{
                      width: 6, height: 32, borderRadius: 3,
                      background: task.priority === 'high' ? '#FF3B30' : task.priority === 'medium' ? '#FF9500' : '#34C759'
                    }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500, color: '#1C1C1E' }}>{task.title}</div>
                      {task.subject && (
                        <div style={{ fontSize: 12, color: SUBJECTS[task.subject]?.color }}>
                          {SUBJECTS[task.subject]?.name}
                        </div>
                      )}
                    </div>
                    <IconBtn onClick={() => removeTask(task.id)} color="#FF3B30" size={28}>
                      <Trash2 size={14} />
                    </IconBtn>
                  </div>
                ))}
              </Card>
            </Section>
          )}
          {doneTasks.length > 0 && (
            <Section title={`Выполнено • ${doneTasks.length}`}>
              <Card>
                {doneTasks.slice(0, 5).map((task, i) => (
                  <div key={task.id} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
                    borderBottom: i < Math.min(4, doneTasks.length - 1) ? '0.5px solid #F2F2F7' : 'none'
                  }}>
                    <div onClick={() => toggleTask(task.id)} style={{
                      width: 24, height: 24, borderRadius: 12,
                      border: '2px solid #34C759', background: '#34C759',
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      cursor: 'pointer', flexShrink: 0
                    }}>
                      <Check size={14} color="white" strokeWidth={3} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, color: '#8E8E93', textDecoration: 'line-through' }}>{task.title}</div>
                    </div>
                    <IconBtn onClick={() => removeTask(task.id)} color="#FF3B30" size={28}>
                      <Trash2 size={14} />
                    </IconBtn>
                  </div>
                ))}
              </Card>
            </Section>
          )}
        </>
      )}

      {view === 'cp' && (
        sortedCp.length === 0 ? (
          <Card>
            <div style={{ textAlign: 'center', padding: 30, color: '#8E8E93' }}>
              <Brain size={28} style={{ marginBottom: 8, opacity: 0.5 }} />
              <div style={{ fontSize: 13 }}>Контрольных точек нет</div>
            </div>
          </Card>
        ) : (
          <Card>
            {sortedCp.map((cp, i) => {
              const isPast = new Date(cp.date) < new Date();
              return (
                <div key={cp.id} style={{
                  display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0',
                  borderBottom: i < sortedCp.length - 1 ? '0.5px solid #F2F2F7' : 'none',
                  opacity: cp.done ? 0.5 : 1
                }}>
                  <div onClick={() => toggleCp(cp.id)} style={{
                    width: 24, height: 24, borderRadius: 12,
                    border: `2px solid ${cp.done ? '#34C759' : '#E5E5EA'}`,
                    background: cp.done ? '#34C759' : 'transparent',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', flexShrink: 0
                  }}>
                    {cp.done && <Check size={14} color="white" strokeWidth={3} />}
                  </div>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: cp.type === 'test' ? '#FFE5E7' : cp.type === 'event' ? '#E5F1FF' : '#FFF4E5',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: cp.type === 'test' ? '#FF3B30' : cp.type === 'event' ? '#007AFF' : '#FF9500'
                  }}>
                    {cp.type === 'test' ? <Brain size={20} /> : cp.type === 'event' ? <Award size={20} /> : <CheckSquare size={20} />}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 500,
                      color: cp.done ? '#8E8E93' : '#1C1C1E',
                      textDecoration: cp.done ? 'line-through' : 'none'
                    }}>{cp.title}</div>
                    <div style={{ fontSize: 12, color: '#8E8E93' }}>
                      {formatDate(new Date(cp.date))}
                      {!cp.done && !isPast && ` • через ${daysBetween(new Date(), new Date(cp.date))} дн.`}
                    </div>
                  </div>
                  <IconBtn onClick={() => removeCp(cp.id)} color="#FF3B30" size={28}>
                    <Trash2 size={14} />
                  </IconBtn>
                </div>
              );
            })}
          </Card>
        )
      )}
    </div>
  );
};

// =====================================================
// ЭКРАН: АНАЛИТИКА (журнал баллов + таймер + время)
// =====================================================
const Analytics = ({ scores, setScores, timeLog, pomodoros, setPomodoros, timerSubject, setTimerSubject, addTimeToLog }) => {
  const [tab, setTab] = useState('scores');
  const [showForm, setShowForm] = useState(false);
  const [newScore, setNewScore] = useState({ date: new Date().toISOString().split('T')[0], subject: 'math', score: 60 });

  // Pomodoro состояние
  const [duration, setDuration] = useState(90); // минуты
  const [remaining, setRemaining] = useState(90 * 60); // секунды
  const [running, setRunning] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setRemaining(r => {
          if (r <= 1) {
            clearInterval(intervalRef.current);
            setRunning(false);
            // Уведомление
            if ('Notification' in window && Notification.permission === 'granted') {
              new Notification('Pomodoro завершён!', {
                body: `Сессия по ${SUBJECTS[timerSubject]?.name} закончена. Сделай перерыв.`,
                icon: '/icon.png'
              });
            }
            // Сохраняем сессию
            addTimeToLog(timerSubject, duration);
            setPomodoros((p) => p + 1);
            return duration * 60;
          }
          return r - 1;
        });
      }, 1000);
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => intervalRef.current && clearInterval(intervalRef.current);
  }, [running, duration, timerSubject, addTimeToLog, setPomodoros]);

  useEffect(() => { setRemaining(duration * 60); }, [duration]);

  const addScore = () => {
    if (newScore.score < 0 || newScore.score > 100) return;
    setScores([...scores, { id: `s_${Date.now()}`, ...newScore }]);
    setNewScore({ date: new Date().toISOString().split('T')[0], subject: 'math', score: 60 });
    setShowForm(false);
  };
  const removeScore = (id) => setScores(scores.filter(s => s.id !== id));

  // График баллов
  const chartData = (() => {
    const dates = [...new Set(scores.map(s => s.date))].sort();
    return dates.map(date => {
      const obj = { date: formatDate(new Date(date)) };
      Object.keys(SUBJECTS).forEach(sub => {
        const found = scores.filter(s => s.date === date && s.subject === sub);
        if (found.length) obj[sub] = Math.round(found.reduce((a, b) => a + b.score, 0) / found.length);
      });
      return obj;
    });
  })();

  // Прогноз балла — линейная регрессия по последним 5 пробникам
  const predictions = {};
  Object.keys(SUBJECTS).forEach(sub => {
    const subScores = scores.filter(s => s.subject === sub).slice(-5);
    if (subScores.length >= 2) {
      const last = subScores[subScores.length - 1].score;
      const first = subScores[0].score;
      const trend = (last - first) / (subScores.length - 1);
      const predict = Math.min(100, Math.max(0, Math.round(last + trend * 3)));
      predictions[sub] = { current: last, predict, trend };
    } else if (subScores.length === 1) {
      predictions[sub] = { current: subScores[0].score, predict: subScores[0].score, trend: 0 };
    }
  });

  // Аналитика времени — последние 7 дней
  const today = new Date();
  const weekAgo = new Date(today); weekAgo.setDate(weekAgo.getDate() - 7);
  const last7Days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date(today); d.setDate(d.getDate() - i);
    last7Days.push(d.toISOString().split('T')[0]);
  }
  const timeChartData = last7Days.map(date => {
    const day = { date: new Date(date).toLocaleDateString('ru-RU', { weekday: 'short' }) };
    Object.keys(SUBJECTS).forEach(sub => {
      const entries = (timeLog || []).filter(t => t.date === date && t.subject === sub);
      day[sub] = Math.round(entries.reduce((a, b) => a + b.minutes, 0) / 60 * 10) / 10;
    });
    return day;
  });

  const totalBySubject = {};
  Object.keys(SUBJECTS).forEach(sub => {
    totalBySubject[sub] = Math.round((timeLog || []).filter(t => t.subject === sub)
      .reduce((a, b) => a + b.minutes, 0) / 60 * 10) / 10;
  });

  const mm = Math.floor(remaining / 60);
  const ss = remaining % 60;

  return (
    <div>
      <div style={{
        display: 'flex', background: '#F2F2F7', borderRadius: 10,
        padding: 3, marginBottom: 16
      }}>
        {[
          { key: 'scores', label: 'Баллы' },
          { key: 'time', label: 'Время' },
          { key: 'timer', label: 'Таймер' }
        ].map(opt => (
          <button key={opt.key} onClick={() => setTab(opt.key)} style={{
            flex: 1, padding: '8px 0',
            background: tab === opt.key ? 'white' : 'transparent',
            border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 500,
            color: tab === opt.key ? '#1C1C1E' : '#8E8E93',
            boxShadow: tab === opt.key ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
            cursor: 'pointer'
          }}>{opt.label}</button>
        ))}
      </div>

      {tab === 'scores' && (
        <div>
          {/* Прогноз балла */}
          {Object.keys(predictions).length > 0 && (
            <Section title="Прогноз балла на ЕГЭ">
              <Card>
                {Object.entries(predictions).map(([sub, p]) => (
                  <div key={sub} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
                    borderBottom: '0.5px solid #F2F2F7'
                  }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: SUBJECTS[sub].bgLight,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: SUBJECTS[sub].color, fontSize: 18, fontWeight: 600
                    }}>{SUBJECTS[sub].icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500, color: '#1C1C1E' }}>{SUBJECTS[sub].name}</div>
                      <div style={{ fontSize: 12, color: '#8E8E93' }}>
                        Сейчас {p.current} • Прогноз {p.predict}
                      </div>
                    </div>
                    <div style={{
                      fontSize: 13, fontWeight: 600,
                      color: p.trend > 0 ? '#34C759' : p.trend < 0 ? '#FF3B30' : '#8E8E93',
                      display: 'flex', alignItems: 'center', gap: 2
                    }}>
                      {p.trend > 0 ? <TrendingUp size={14} /> : null}
                      {p.trend > 0 ? '+' : ''}{Math.round(p.trend)}
                    </div>
                  </div>
                ))}
                <div style={{ fontSize: 11, color: '#8E8E93', marginTop: 8 }}>
                  Прогноз — экстраполяция последних пробников. Чем больше данных, тем точнее.
                </div>
              </Card>
            </Section>
          )}

          {/* График */}
          {chartData.length > 0 && (
            <Section title="Динамика баллов">
              <Card>
                <div style={{ height: 220, marginLeft: -16 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={chartData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#F2F2F7" />
                      <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#8E8E93' }} />
                      <YAxis domain={[0, 100]} tick={{ fontSize: 11, fill: '#8E8E93' }} />
                      <Tooltip contentStyle={{ background: 'white', border: '0.5px solid #E5E5EA', borderRadius: 10, fontSize: 12 }} />
                      <ReferenceLine y={70} stroke="#FF9500" strokeDasharray="3 3" label={{ value: '70', fill: '#FF9500', fontSize: 10 }} />
                      <ReferenceLine y={90} stroke="#34C759" strokeDasharray="3 3" label={{ value: '90', fill: '#34C759', fontSize: 10 }} />
                      <Line type="monotone" dataKey="math" stroke="#007AFF" strokeWidth={2} dot={{ r: 3 }} connectNulls />
                      <Line type="monotone" dataKey="russian" stroke="#34C759" strokeWidth={2} dot={{ r: 3 }} connectNulls />
                      <Line type="monotone" dataKey="social" stroke="#AF52DE" strokeWidth={2} dot={{ r: 3 }} connectNulls />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
                <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 8 }}>
                  {Object.entries(SUBJECTS).map(([k, s]) => (
                    <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#8E8E93' }}>
                      <div style={{ width: 10, height: 10, borderRadius: 2, background: s.color }} />
                      {s.short}
                    </div>
                  ))}
                </div>
              </Card>
            </Section>
          )}

          {/* Форма */}
          {!showForm && (
            <button onClick={() => setShowForm(true)} style={{
              width: '100%', padding: 14, marginBottom: 16,
              background: '#007AFF', color: 'white',
              border: 'none', borderRadius: 12,
              fontSize: 15, fontWeight: 500, cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
            }}>
              <Plus size={18} /> Записать балл
            </button>
          )}

          {showForm && (
            <Card>
              <input type="date" value={newScore.date} onChange={(e) => setNewScore({ ...newScore, date: e.target.value })}
                style={{ width: '100%', padding: 10, marginBottom: 10, background: '#F2F2F7',
                  border: 'none', borderRadius: 10, fontSize: 14, outline: 'none', boxSizing: 'border-box' }} />
              <div style={{ display: 'flex', gap: 6, marginBottom: 10 }}>
                {Object.entries(SUBJECTS).map(([k, s]) => (
                  <button key={k} onClick={() => setNewScore({ ...newScore, subject: k })} style={{
                    flex: 1, padding: '8px 4px',
                    background: newScore.subject === k ? s.color : '#F2F2F7',
                    color: newScore.subject === k ? 'white' : '#1C1C1E',
                    border: 'none', borderRadius: 8, fontSize: 12, fontWeight: 500, cursor: 'pointer'
                  }}>{s.short}</button>
                ))}
              </div>
              <div style={{ fontSize: 13, fontWeight: 500, color: '#6E6E73', marginBottom: 6 }}>
                Балл: {newScore.score}
              </div>
              <input type="range" min="0" max="100" step="1" value={newScore.score}
                onChange={(e) => setNewScore({ ...newScore, score: parseInt(e.target.value) })}
                style={{ width: '100%', marginBottom: 12 }} />
              <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => setShowForm(false)} style={{
                  flex: 1, padding: 10, background: '#F2F2F7',
                  border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500, color: '#1C1C1E', cursor: 'pointer'
                }}>Отмена</button>
                <button onClick={addScore} style={{
                  flex: 1, padding: 10, background: '#007AFF', color: 'white',
                  border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500, cursor: 'pointer'
                }}>Сохранить</button>
              </div>
            </Card>
          )}

          {/* История */}
          {scores.length > 0 && (
            <Section title={`История • ${scores.length}`}>
              <Card>
                {[...scores].reverse().map((s, i) => (
                  <div key={s.id} style={{
                    display: 'flex', alignItems: 'center', gap: 12, padding: '10px 0',
                    borderBottom: i < scores.length - 1 ? '0.5px solid #F2F2F7' : 'none'
                  }}>
                    <div style={{
                      width: 40, height: 40, borderRadius: 10,
                      background: SUBJECTS[s.subject].bgLight,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      color: SUBJECTS[s.subject].color, fontSize: 18, fontWeight: 600
                    }}>{SUBJECTS[s.subject].icon}</div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 14, fontWeight: 500, color: '#1C1C1E' }}>{SUBJECTS[s.subject].name}</div>
                      <div style={{ fontSize: 12, color: '#8E8E93' }}>{formatDate(new Date(s.date))}</div>
                    </div>
                    <div style={{
                      fontSize: 22, fontWeight: 700,
                      color: s.score >= 90 ? '#34C759' : s.score >= 70 ? '#FF9500' : s.score >= 40 ? '#007AFF' : '#FF3B30'
                    }}>{s.score}</div>
                    <IconBtn onClick={() => removeScore(s.id)} color="#FF3B30" size={28}>
                      <Trash2 size={14} />
                    </IconBtn>
                  </div>
                ))}
              </Card>
            </Section>
          )}
        </div>
      )}

      {tab === 'time' && (
        <div>
          <Section title="Всего часов по предметам">
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
              {Object.entries(SUBJECTS).map(([k, s]) => (
                <Card key={k} style={{ padding: 12, marginBottom: 0, textAlign: 'center' }}>
                  <div style={{ fontSize: 11, color: '#8E8E93', fontWeight: 500, marginBottom: 4 }}>
                    {s.short}
                  </div>
                  <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>
                    {totalBySubject[k]}<span style={{ fontSize: 11, color: '#8E8E93' }}>ч</span>
                  </div>
                </Card>
              ))}
            </div>
          </Section>

          <Section title="За последние 7 дней">
            <Card>
              <div style={{ height: 200, marginLeft: -16 }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={timeChartData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#F2F2F7" />
                    <XAxis dataKey="date" tick={{ fontSize: 11, fill: '#8E8E93' }} />
                    <YAxis tick={{ fontSize: 11, fill: '#8E8E93' }} unit="ч" />
                    <Tooltip contentStyle={{ background: 'white', border: '0.5px solid #E5E5EA', borderRadius: 10, fontSize: 12 }} />
                    <Bar dataKey="math" stackId="a" fill="#007AFF" />
                    <Bar dataKey="russian" stackId="a" fill="#34C759" />
                    <Bar dataKey="social" stackId="a" fill="#AF52DE" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
              <div style={{ display: 'flex', justifyContent: 'center', gap: 12, marginTop: 8 }}>
                {Object.entries(SUBJECTS).map(([k, s]) => (
                  <div key={k} style={{ display: 'flex', alignItems: 'center', gap: 4, fontSize: 11, color: '#8E8E93' }}>
                    <div style={{ width: 10, height: 10, borderRadius: 2, background: s.color }} />
                    {s.short}
                  </div>
                ))}
              </div>
            </Card>
          </Section>

          <Section title="Сводка">
            <Card>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0' }}>
                <span style={{ fontSize: 13, color: '#6E6E73' }}>Pomodoro-сессий</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1C1E' }}>{pomodoros}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: '0.5px solid #F2F2F7' }}>
                <span style={{ fontSize: 13, color: '#6E6E73' }}>Всего часов</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1C1E' }}>
                  {Object.values(totalBySubject).reduce((a, b) => a + b, 0).toFixed(1)} ч
                </span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderTop: '0.5px solid #F2F2F7' }}>
                <span style={{ fontSize: 13, color: '#6E6E73' }}>Записей в журнале</span>
                <span style={{ fontSize: 14, fontWeight: 600, color: '#1C1C1E' }}>{(timeLog || []).length}</span>
              </div>
            </Card>
          </Section>
        </div>
      )}

      {tab === 'timer' && (
        <div>
          <Card style={{
            background: `linear-gradient(135deg, ${SUBJECTS[timerSubject]?.color}DD 0%, ${SUBJECTS[timerSubject]?.color} 100%)`,
            color: 'white', padding: 24, textAlign: 'center'
          }}>
            <div style={{ fontSize: 14, opacity: 0.9, marginBottom: 8 }}>
              {SUBJECTS[timerSubject]?.name}
            </div>
            <div style={{ fontSize: 72, fontWeight: 700, lineHeight: 1, marginBottom: 16,
              fontFamily: 'SF Mono, monospace', letterSpacing: -2 }}>
              {String(mm).padStart(2, '0')}:{String(ss).padStart(2, '0')}
            </div>
            <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
              <button onClick={() => setRunning(!running)} style={{
                width: 60, height: 60, borderRadius: 30,
                background: 'rgba(255,255,255,0.25)', border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', cursor: 'pointer'
              }}>
                {running ? <Pause size={28} /> : <Play size={28} fill="white" />}
              </button>
              <button onClick={() => { setRunning(false); setRemaining(duration * 60); }} style={{
                width: 60, height: 60, borderRadius: 30,
                background: 'rgba(255,255,255,0.15)', border: 'none',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                color: 'white', cursor: 'pointer'
              }}>
                <RotateCcw size={24} />
              </button>
            </div>
          </Card>

          <Section title="Предмет">
            <Card>
              <div style={{ display: 'flex', gap: 6 }}>
                {Object.entries(SUBJECTS).map(([k, s]) => (
                  <button key={k} onClick={() => setTimerSubject(k)} style={{
                    flex: 1, padding: '12px 4px',
                    background: timerSubject === k ? s.color : '#F2F2F7',
                    color: timerSubject === k ? 'white' : '#1C1C1E',
                    border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 500, cursor: 'pointer'
                  }}>{s.short}</button>
                ))}
              </div>
            </Card>
          </Section>

          <Section title="Длительность">
            <Card>
              <div style={{ display: 'flex', gap: 6, marginBottom: 8 }}>
                {[
                  { mins: 25, label: '25 мин', sub: 'Классика' },
                  { mins: 45, label: '45 мин', sub: 'Урок' },
                  { mins: 90, label: '90 мин', sub: 'Блок' }
                ].map(d => (
                  <button key={d.mins} onClick={() => { setDuration(d.mins); setRunning(false); }} style={{
                    flex: 1, padding: '12px 4px',
                    background: duration === d.mins ? SUBJECTS[timerSubject]?.color : '#F2F2F7',
                    color: duration === d.mins ? 'white' : '#1C1C1E',
                    border: 'none', borderRadius: 10, cursor: 'pointer'
                  }}>
                    <div style={{ fontSize: 14, fontWeight: 600 }}>{d.label}</div>
                    <div style={{ fontSize: 10, opacity: 0.8, marginTop: 2 }}>{d.sub}</div>
                  </button>
                ))}
              </div>
              <button onClick={() => { setDuration(45); setRunning(true); setTimerSubject('math'); }} style={{
                width: '100%', padding: 12, marginTop: 8,
                background: '#FFF4E5', color: '#8E5500',
                border: 'none', borderRadius: 10, fontSize: 13, fontWeight: 500, cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
              }}>
                <Coffee size={16} />
                Бот на непрофильных (45 мин)
              </button>
            </Card>
          </Section>
        </div>
      )}
    </div>
  );
};

// =====================================================
// ЭКРАН: ДОСТИЖЕНИЯ + ЛИДЕРБОРД (демо) + ЧЕЛЛЕНДЖИ
// =====================================================
const Trophies = ({ achievements, stats }) => {
  const [view, setView] = useState('achievements');

  // Демо-лидерборд
  const leaderboard = [
    { name: 'Ты', score: stats.totalHours, you: true },
    { name: 'Аня М.', score: 47.5 },
    { name: 'Игорь К.', score: 38.2 },
    { name: 'Маша П.', score: 32.0 },
    { name: 'Дима С.', score: 24.5 }
  ].sort((a, b) => b.score - a.score);

  // Демо-челленджи
  const challenges = [
    { id: 'c1', name: '7 дней без пропусков', progress: Math.min(stats.streak, 7), target: 7, icon: 'flame', color: '#FF9500' },
    { id: 'c2', name: 'Закрыть 30 тем', progress: stats.totalDoneTopics, target: 30, icon: 'medal', color: '#34C759' },
    { id: 'c3', name: '20 часов учёбы', progress: Math.round(stats.totalHours), target: 20, icon: 'clock', color: '#007AFF' },
    { id: 'c4', name: 'Написать 5 пробников', progress: stats.totalTests, target: 5, icon: 'brain', color: '#AF52DE' }
  ];

  return (
    <div>
      <div style={{
        display: 'flex', background: '#F2F2F7', borderRadius: 10,
        padding: 3, marginBottom: 16
      }}>
        {[
          { key: 'achievements', label: 'Награды' },
          { key: 'challenges', label: 'Челленджи' },
          { key: 'leaderboard', label: 'Рейтинг' }
        ].map(opt => (
          <button key={opt.key} onClick={() => setView(opt.key)} style={{
            flex: 1, padding: '8px 0',
            background: view === opt.key ? 'white' : 'transparent',
            border: 'none', borderRadius: 8, fontSize: 13, fontWeight: 500,
            color: view === opt.key ? '#1C1C1E' : '#8E8E93',
            boxShadow: view === opt.key ? '0 1px 3px rgba(0,0,0,0.08)' : 'none',
            cursor: 'pointer'
          }}>{opt.label}</button>
        ))}
      </div>

      {view === 'achievements' && (
        <>
          <Card style={{
            background: 'linear-gradient(135deg, #FFD60A 0%, #FF9500 100%)',
            color: 'white', textAlign: 'center'
          }}>
            <Trophy size={36} style={{ marginBottom: 8 }} />
            <div style={{ fontSize: 28, fontWeight: 700, lineHeight: 1 }}>
              {achievements.length}<span style={{ fontSize: 16, opacity: 0.85 }}>/{ACHIEVEMENTS.length}</span>
            </div>
            <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>достижений открыто</div>
          </Card>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            {ACHIEVEMENTS.map(a => {
              const earned = achievements.includes(a.id);
              return (
                <Card key={a.id} style={{
                  padding: 16, marginBottom: 0, textAlign: 'center',
                  opacity: earned ? 1 : 0.5
                }}>
                  <div style={{
                    width: 60, height: 60, borderRadius: 30,
                    background: earned ? a.color : '#E5E5EA',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    margin: '0 auto 10px'
                  }}>
                    {getAchievementIcon(a.icon, 28)}
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#1C1C1E', marginBottom: 2 }}>
                    {a.name}
                  </div>
                  <div style={{ fontSize: 11, color: '#8E8E93' }}>{a.desc}</div>
                </Card>
              );
            })}
          </div>
        </>
      )}

      {view === 'challenges' && (
        <>
          <Card style={{
            background: 'linear-gradient(135deg, #34C759 0%, #30B0C7 100%)',
            color: 'white'
          }}>
            <Zap size={28} style={{ marginBottom: 8 }} />
            <div style={{ fontSize: 18, fontWeight: 700 }}>Активные челленджи</div>
            <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>
              Заверши, чтобы получить очки опыта
            </div>
          </Card>

          {challenges.map(ch => {
            const pct = Math.min(100, (ch.progress / ch.target) * 100);
            const done = ch.progress >= ch.target;
            return (
              <Card key={ch.id} style={{ opacity: done ? 0.7 : 1 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 10 }}>
                  <div style={{
                    width: 40, height: 40, borderRadius: 10,
                    background: done ? '#34C759' : ch.color + '33',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    color: done ? 'white' : ch.color
                  }}>
                    {done ? <Check size={22} /> : getAchievementIcon(ch.icon, 20, ch.color)}
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 14, fontWeight: 600, color: '#1C1C1E' }}>{ch.name}</div>
                    <div style={{ fontSize: 12, color: '#8E8E93' }}>
                      {ch.progress}/{ch.target}{done && ' • готово!'}
                    </div>
                  </div>
                </div>
                <div style={{ height: 6, background: '#F2F2F7', borderRadius: 3, overflow: 'hidden' }}>
                  <div style={{
                    height: '100%', width: `${pct}%`,
                    background: done ? '#34C759' : ch.color,
                    transition: 'width 0.3s'
                  }} />
                </div>
              </Card>
            );
          })}

          <Card style={{ background: '#FFF4E5' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
              <Users size={20} color="#FF9500" style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: 13, color: '#8E5500', lineHeight: 1.4 }}>
                <strong>Совместные челленджи</strong> и реальное соревнование с друзьями появятся после хостинга на сервере.
              </div>
            </div>
          </Card>
        </>
      )}

      {view === 'leaderboard' && (
        <>
          <Card style={{
            background: 'linear-gradient(135deg, #5856D6 0%, #AF52DE 100%)',
            color: 'white'
          }}>
            <Users size={28} style={{ marginBottom: 8 }} />
            <div style={{ fontSize: 18, fontWeight: 700 }}>Рейтинг (демо)</div>
            <div style={{ fontSize: 13, opacity: 0.9, marginTop: 4 }}>
              Реальный рейтинг — после хостинга
            </div>
          </Card>

          <Card>
            {leaderboard.map((p, i) => (
              <div key={i} style={{
                display: 'flex', alignItems: 'center', gap: 12, padding: '12px 0',
                borderBottom: i < leaderboard.length - 1 ? '0.5px solid #F2F2F7' : 'none',
                background: p.you ? '#E5F1FF' : 'transparent',
                marginLeft: -16, marginRight: -16,
                paddingLeft: 16, paddingRight: 16,
                borderRadius: p.you ? 8 : 0
              }}>
                <div style={{
                  width: 32, height: 32, borderRadius: 16,
                  background: i === 0 ? '#FFD60A' : i === 1 ? '#C7C7CC' : i === 2 ? '#FF9500' : '#F2F2F7',
                  color: i < 3 ? 'white' : '#8E8E93',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 13, fontWeight: 700
                }}>{i + 1}</div>
                <div style={{ flex: 1, fontSize: 14, fontWeight: p.you ? 600 : 500, color: '#1C1C1E' }}>
                  {p.name}
                </div>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#007AFF' }}>
                  {p.score.toFixed(1)} ч
                </div>
              </div>
            ))}
          </Card>
        </>
      )}
    </div>
  );
};

// =====================================================
// ЭКРАН: ДНЕВНИК
// =====================================================
const Reflections = ({ reflections, setReflections, topics, tasks }) => {
  const [showForm, setShowForm] = useState(false);
  const [newR, setNewR] = useState({ wentWell: '', toImprove: '', mood: 3, energy: 3 });

  const addReflection = () => {
    if (!newR.wentWell.trim() && !newR.toImprove.trim()) return;
    setReflections([{ id: `r_${Date.now()}`, date: new Date().toISOString().split('T')[0], ...newR }, ...reflections]);
    setNewR({ wentWell: '', toImprove: '', mood: 3, energy: 3 });
    setShowForm(false);
  };
  const removeReflection = (id) => setReflections(reflections.filter(r => r.id !== id));

  const totalDoneTopics = Object.values(topics).flat().filter(t => t.done).length;
  const totalDoneTasks = tasks.filter(t => t.done).length;

  return (
    <div>
      <div style={{
        background: 'linear-gradient(135deg, #5856D6 0%, #AF52DE 100%)',
        borderRadius: 20, padding: 20, marginBottom: 16, color: 'white'
      }}>
        <Heart size={28} style={{ marginBottom: 8 }} />
        <div style={{ fontSize: 20, fontWeight: 700, marginBottom: 4 }}>Рефлексия</div>
        <div style={{ fontSize: 13, opacity: 0.9, lineHeight: 1.4 }}>
          Регулярная самонастройка — не выгореть и держать курс
        </div>
      </div>

      <Section title="Сводка">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
          <Card style={{ padding: 14, marginBottom: 0 }}>
            <div style={{ fontSize: 12, color: '#8E8E93', marginBottom: 4, fontWeight: 500 }}>ТЕМЫ</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#1C1C1E' }}>{totalDoneTopics}</div>
          </Card>
          <Card style={{ padding: 14, marginBottom: 0 }}>
            <div style={{ fontSize: 12, color: '#8E8E93', marginBottom: 4, fontWeight: 500 }}>ЗАДАЧ</div>
            <div style={{ fontSize: 22, fontWeight: 700, color: '#1C1C1E' }}>{totalDoneTasks}</div>
          </Card>
        </div>
      </Section>

      {!showForm && (
        <button onClick={() => setShowForm(true)} style={{
          width: '100%', padding: 14, marginBottom: 16,
          background: '#5856D6', color: 'white',
          border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 500, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6
        }}>
          <Plus size={18} /> Новая запись
        </button>
      )}

      {showForm && (
        <Card>
          <div style={{ fontSize: 13, fontWeight: 600, color: '#6E6E73', marginBottom: 6 }}>Что прошло хорошо?</div>
          <textarea value={newR.wentWell} onChange={(e) => setNewR({ ...newR, wentWell: e.target.value })}
            placeholder="Например: закрыл параметры..." rows={3}
            style={{ width: '100%', padding: 10, marginBottom: 14, background: '#F2F2F7',
              border: 'none', borderRadius: 10, fontSize: 14, outline: 'none',
              resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' }} />

          <div style={{ fontSize: 13, fontWeight: 600, color: '#6E6E73', marginBottom: 6 }}>Что улучшить?</div>
          <textarea value={newR.toImprove} onChange={(e) => setNewR({ ...newR, toImprove: e.target.value })}
            placeholder="Например: лёг поздно..." rows={3}
            style={{ width: '100%', padding: 10, marginBottom: 14, background: '#F2F2F7',
              border: 'none', borderRadius: 10, fontSize: 14, outline: 'none',
              resize: 'vertical', boxSizing: 'border-box', fontFamily: 'inherit' }} />

          <div style={{ fontSize: 13, fontWeight: 600, color: '#6E6E73', marginBottom: 6 }}>
            Настроение: {['😞','😐','🙂','😊','🤩'][newR.mood - 1]}
          </div>
          <input type="range" min="1" max="5" value={newR.mood}
            onChange={(e) => setNewR({ ...newR, mood: parseInt(e.target.value) })}
            style={{ width: '100%', marginBottom: 14 }} />

          <div style={{ fontSize: 13, fontWeight: 600, color: '#6E6E73', marginBottom: 6 }}>
            Энергия: {newR.energy}/5
          </div>
          <input type="range" min="1" max="5" value={newR.energy}
            onChange={(e) => setNewR({ ...newR, energy: parseInt(e.target.value) })}
            style={{ width: '100%', marginBottom: 14 }} />

          <div style={{ display: 'flex', gap: 8 }}>
            <button onClick={() => setShowForm(false)} style={{
              flex: 1, padding: 10, background: '#F2F2F7',
              border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500, color: '#1C1C1E', cursor: 'pointer'
            }}>Отмена</button>
            <button onClick={addReflection} style={{
              flex: 1, padding: 10, background: '#5856D6', color: 'white',
              border: 'none', borderRadius: 10, fontSize: 14, fontWeight: 500, cursor: 'pointer'
            }}>Сохранить</button>
          </div>
        </Card>
      )}

      {reflections.length === 0 ? (
        <Card>
          <div style={{ textAlign: 'center', padding: 30, color: '#8E8E93' }}>
            <Heart size={28} style={{ marginBottom: 8, opacity: 0.5 }} />
            <div style={{ fontSize: 13 }}>Сделай первую запись — это поможет</div>
          </div>
        </Card>
      ) : reflections.map(r => (
        <Card key={r.id}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: '#1C1C1E' }}>
              {new Date(r.date).toLocaleDateString('ru-RU', { day: 'numeric', month: 'long', weekday: 'short' })}
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
              <span style={{ fontSize: 18 }}>{['😞','😐','🙂','😊','🤩'][r.mood - 1]}</span>
              <span style={{ fontSize: 13, color: '#8E8E93' }}>⚡{r.energy}/5</span>
              <IconBtn onClick={() => removeReflection(r.id)} color="#FF3B30" size={24}>
                <Trash2 size={14} />
              </IconBtn>
            </div>
          </div>
          {r.wentWell && (
            <div style={{ padding: 10, background: '#E3F8E8', borderRadius: 10,
              fontSize: 13, color: '#1C1C1E', lineHeight: 1.4, marginBottom: 8 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#34C759', marginBottom: 4 }}>ХОРОШО</div>
              {r.wentWell}
            </div>
          )}
          {r.toImprove && (
            <div style={{ padding: 10, background: '#FFE5D9', borderRadius: 10,
              fontSize: 13, color: '#1C1C1E', lineHeight: 1.4 }}>
              <div style={{ fontSize: 11, fontWeight: 600, color: '#FF9500', marginBottom: 4 }}>УЛУЧШИТЬ</div>
              {r.toImprove}
            </div>
          )}
        </Card>
      ))}
    </div>
  );
};

// =====================================================
// УВЕДОМЛЕНИЯ
// =====================================================
const NotifPrompt = ({ onAllow, onClose }) => (
  <div style={{
    position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
    background: 'rgba(0,0,0,0.5)', zIndex: 100,
    display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20
  }} onClick={onClose}>
    <div onClick={e => e.stopPropagation()} style={{
      background: 'white', borderRadius: 20, padding: 24, maxWidth: 320, textAlign: 'center'
    }}>
      <div style={{
        width: 60, height: 60, borderRadius: 30, background: '#FFE5EC',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        margin: '0 auto 16px'
      }}>
        <Bell size={28} color="#FF3B30" />
      </div>
      <div style={{ fontSize: 18, fontWeight: 700, color: '#1C1C1E', marginBottom: 8 }}>
        Включить уведомления?
      </div>
      <div style={{ fontSize: 13, color: '#6E6E73', marginBottom: 20, lineHeight: 1.4 }}>
        Напоминания о тренировках, прогулке, окончании Pomodoro и контрольных точках
      </div>
      <button onClick={onAllow} style={{
        width: '100%', padding: 12, background: '#007AFF', color: 'white',
        border: 'none', borderRadius: 12, fontSize: 15, fontWeight: 500, cursor: 'pointer',
        marginBottom: 8
      }}>Включить</button>
      <button onClick={onClose} style={{
        width: '100%', padding: 12, background: 'transparent', color: '#8E8E93',
        border: 'none', fontSize: 14, cursor: 'pointer'
      }}>Позже</button>
    </div>
  </div>
);

// =====================================================
// ГЛАВНЫЙ КОМПОНЕНТ
// =====================================================
export default function App() {
  const [tab, setTab] = useState('dashboard');
  const [loaded, setLoaded] = useState(false);
  const [showAI, setShowAI] = useState(false);
  const [showNotif, setShowNotif] = useState(false);

  const [topics, setTopics] = useState(DEFAULT_TOPICS);
  const [goals, setGoals] = useState(DEFAULT_GOALS);
  const [weekly, setWeekly] = useState(DEFAULT_WEEKLY);
  const [yearPlan, setYearPlan] = useState(DEFAULT_YEAR_PLAN);
  const [tasks, setTasks] = useState([]);
  const [checkpoints, setCheckpoints] = useState(DEFAULT_CHECKPOINTS);
  const [reflections, setReflections] = useState([]);
  const [scores, setScores] = useState([]);
  const [timeLog, setTimeLog] = useState([]);
  const [pomodoros, setPomodoros] = useState(0);
  const [timerSubject, setTimerSubject] = useState('math');
  const [streak, setStreak] = useState(0);
  const [achievements, setAchievements] = useState([]);

  useEffect(() => {
    const load = async () => {
      const [t, g, w, yp, tk, cp, r, sc, tl, p, ts, s, lv, ach] = await Promise.all([
        storage.get('topics', DEFAULT_TOPICS),
        storage.get('goals', DEFAULT_GOALS),
        storage.get('weekly', DEFAULT_WEEKLY),
        storage.get('yearPlan', DEFAULT_YEAR_PLAN),
        storage.get('tasks', []),
        storage.get('checkpoints', DEFAULT_CHECKPOINTS),
        storage.get('reflections', []),
        storage.get('scores', []),
        storage.get('timeLog', []),
        storage.get('pomodoros', 0),
        storage.get('timerSubject', 'math'),
        storage.get('streak', 0),
        storage.get('lastVisit', null),
        storage.get('achievements', [])
      ]);
      setTopics(t); setGoals(g); setWeekly(w); setYearPlan(yp);
      setTasks(tk); setCheckpoints(cp); setReflections(r);
      setScores(sc); setTimeLog(tl); setPomodoros(p); setTimerSubject(ts);
      setAchievements(ach);

      const today = new Date().toISOString().split('T')[0];
      if (lv !== today) {
        const y = new Date(); y.setDate(y.getDate() - 1);
        const yStr = y.toISOString().split('T')[0];
        const newS = lv === yStr ? s + 1 : 1;
        setStreak(newS);
        await storage.set('streak', newS);
        await storage.set('lastVisit', today);
      } else setStreak(s);

      setLoaded(true);
    };
    load();
  }, []);

  // Авто-сохранение
  useEffect(() => { if (loaded) storage.set('topics', topics); }, [topics, loaded]);
  useEffect(() => { if (loaded) storage.set('goals', goals); }, [goals, loaded]);
  useEffect(() => { if (loaded) storage.set('weekly', weekly); }, [weekly, loaded]);
  useEffect(() => { if (loaded) storage.set('yearPlan', yearPlan); }, [yearPlan, loaded]);
  useEffect(() => { if (loaded) storage.set('tasks', tasks); }, [tasks, loaded]);
  useEffect(() => { if (loaded) storage.set('checkpoints', checkpoints); }, [checkpoints, loaded]);
  useEffect(() => { if (loaded) storage.set('reflections', reflections); }, [reflections, loaded]);
  useEffect(() => { if (loaded) storage.set('scores', scores); }, [scores, loaded]);
  useEffect(() => { if (loaded) storage.set('timeLog', timeLog); }, [timeLog, loaded]);
  useEffect(() => { if (loaded) storage.set('pomodoros', pomodoros); }, [pomodoros, loaded]);
  useEffect(() => { if (loaded) storage.set('timerSubject', timerSubject); }, [timerSubject, loaded]);
  useEffect(() => { if (loaded) storage.set('achievements', achievements); }, [achievements, loaded]);

  // Проверка достижений
  useEffect(() => {
    if (!loaded) return;
    const totalHours = (timeLog || []).reduce((a, b) => a + b.minutes, 0) / 60;
    const stats = {
      streak,
      totalDoneTopics: Object.values(topics).flat().filter(t => t.done).length,
      totalTests: scores.length,
      totalSessions: pomodoros,
      totalHours,
      totalReflections: reflections.length,
      doneTasksCount: tasks.filter(t => t.done).length
    };
    const newAch = [...achievements];
    ACHIEVEMENTS.forEach(a => {
      if (!newAch.includes(a.id) && a.check(stats)) {
        newAch.push(a.id);
      }
    });
    if (newAch.length !== achievements.length) setAchievements(newAch);
  }, [loaded, streak, topics, scores, pomodoros, timeLog, reflections, tasks]);

  // Запрос уведомлений после первого визита
  useEffect(() => {
    if (!loaded) return;
    if ('Notification' in window && Notification.permission === 'default') {
      setTimeout(() => setShowNotif(true), 2000);
    }
  }, [loaded]);

  const handleAllowNotif = () => {
    if ('Notification' in window) {
      Notification.requestPermission().then(() => setShowNotif(false));
    } else setShowNotif(false);
  };

  const addTimeToLog = (subject, minutes) => {
    setTimeLog([...timeLog, {
      id: `tl_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      subject,
      minutes
    }]);
  };

  const handleStartTimer = (subject) => {
    setTimerSubject(subject);
    setTab('analytics');
  };

  const totalHours = (timeLog || []).reduce((a, b) => a + b.minutes, 0) / 60;
  const stats = {
    streak,
    totalDoneTopics: Object.values(topics).flat().filter(t => t.done).length,
    totalTests: scores.length,
    totalSessions: pomodoros,
    totalHours
  };

  const tabs = [
    { key: 'dashboard', label: 'Главная', icon: Home },
    { key: 'schedule', label: 'План', icon: Calendar },
    { key: 'topics', label: 'Темы', icon: BookOpen },
    { key: 'analytics', label: 'Анализ', icon: BarChart3 },
    { key: 'trophies', label: 'Награды', icon: Trophy },
    { key: 'tasks', label: 'Задачи', icon: CheckSquare }
  ];

  if (!loaded) {
    return (
      <div style={{ height: 600, display: 'flex', alignItems: 'center', justifyContent: 'center', background: '#F2F2F7' }}>
        <div style={{ color: '#8E8E93' }}>Загрузка...</div>
      </div>
    );
  }

  return (
    <div style={{
      maxWidth: 380, margin: '0 auto', background: '#F2F2F7', minHeight: '100vh',
      fontFamily: '-apple-system, BlinkMacSystemFont, "SF Pro Display", "Inter", sans-serif',
      color: '#1C1C1E', position: 'relative'
    }}>
      <div style={{
        padding: '20px 16px 12px', background: '#F2F2F7',
        position: 'sticky', top: 0, zIndex: 10
      }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
          <h1 style={{ fontSize: 28, fontWeight: 700, margin: 0, color: '#1C1C1E' }}>
            {tabs.find(t => t.key === tab)?.label || 'Главная'}
          </h1>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            {achievements.length > 0 && (
              <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#FFD60A' }}>
                <Trophy size={14} />
                <span style={{ fontSize: 13, fontWeight: 600 }}>{achievements.length}</span>
              </div>
            )}
            <div style={{ display: 'flex', alignItems: 'center', gap: 4, color: '#FF9500' }}>
              <Flame size={16} />
              <span style={{ fontSize: 14, fontWeight: 600 }}>{streak}</span>
            </div>
          </div>
        </div>
      </div>

      <div style={{ padding: '0 16px 100px' }}>
        {tab === 'dashboard' && <Dashboard
          topics={topics} tasks={tasks} checkpoints={checkpoints}
          streak={streak} achievements={achievements}
          totalHours={totalHours}
          onAddTask={() => setTab('tasks')}
          onShowAI={() => setShowAI(true)}
        />}
        {tab === 'schedule' && <Schedule
          weekly={weekly} setWeekly={setWeekly}
          yearPlan={yearPlan} setYearPlan={setYearPlan}
          checkpoints={checkpoints}
          onStartTimer={handleStartTimer}
        />}
        {tab === 'topics' && <Topics topics={topics} setTopics={setTopics} />}
        {tab === 'analytics' && <Analytics
          scores={scores} setScores={setScores}
          timeLog={timeLog} pomodoros={pomodoros} setPomodoros={setPomodoros}
          timerSubject={timerSubject} setTimerSubject={setTimerSubject}
          addTimeToLog={addTimeToLog}
        />}
        {tab === 'trophies' && <Trophies achievements={achievements} stats={stats} />}
        {tab === 'tasks' && <Tasks
          tasks={tasks} setTasks={setTasks}
          checkpoints={checkpoints} setCheckpoints={setCheckpoints}
        />}
      </div>

      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: 'rgba(255,255,255,0.92)', backdropFilter: 'blur(20px)',
        borderTop: '0.5px solid #E5E5EA',
        padding: '8px 4px calc(8px + env(safe-area-inset-bottom))',
        display: 'flex', justifyContent: 'space-around',
        maxWidth: 380, margin: '0 auto'
      }}>
        {tabs.map(t => {
          const Icon = t.icon;
          const active = tab === t.key;
          return (
            <button key={t.key} onClick={() => setTab(t.key)} style={{
              background: 'none', border: 'none',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2,
              padding: '6px 4px', cursor: 'pointer',
              color: active ? '#007AFF' : '#8E8E93', flex: 1
            }}>
              <Icon size={20} />
              <span style={{ fontSize: 10, fontWeight: 500 }}>{t.label}</span>
            </button>
          );
        })}
      </div>

      {showAI && <AIModal onClose={() => setShowAI(false)} />}
      {showNotif && <NotifPrompt onAllow={handleAllowNotif} onClose={() => setShowNotif(false)} />}
    </div>
  );
}
