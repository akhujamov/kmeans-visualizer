import { useState, useCallback, useEffect, useRef } from 'react';
import {
  generateRandomPoints,
  initializeCentroids,
  assignPoints,
  updateCentroids,
  calculateSSE,
  hasConverged,
} from '../utils/kmeans';

export const PHASE = {
  IDLE: 'idle',
  INITIALIZED: 'initialized',
  ASSIGN: 'assign',
  UPDATE: 'update',
  CONVERGED: 'converged',
};

export const STEP_INFO = {
  [PHASE.IDLE]: {
    title: 'Готов к работе',
    desc: 'Сгенерируйте точки и нажмите Start, чтобы начать пошаговую визуализацию алгоритма K-Means.',
    color: 'text-slate-400',
    badge: 'Ожидание',
  },
  [PHASE.INITIALIZED]: {
    title: 'Инициализация (K-Means++)',
    desc: 'Начальные центроиды размещены с помощью алгоритма K-Means++. Первый центроид выбирается случайно, каждый следующий — пропорционально квадрату расстояния до ближайшего.',
    color: 'text-amber-400',
    badge: 'Шаг 0',
  },
  [PHASE.ASSIGN]: {
    title: 'E-шаг: Назначение точек',
    desc: 'Каждая точка назначается ближайшему центроиду по Евклидову расстоянию. Точки окрашиваются в цвет своего кластера.',
    color: 'text-cyan-400',
    badge: 'E-шаг',
  },
  [PHASE.UPDATE]: {
    title: 'M-шаг: Пересчёт центроидов',
    desc: 'Каждый центроид перемещается в геометрический центр (среднее арифметическое) всех точек своего кластера. Стрелки показывают направление движения.',
    color: 'text-violet-400',
    badge: 'M-шаг',
  },
  [PHASE.CONVERGED]: {
    title: 'Алгоритм сошёлся!',
    desc: 'Центроиды перестали значительно перемещаться — алгоритм достиг локального минимума функции потерь SSE. Кластеризация завершена.',
    color: 'text-emerald-400',
    badge: 'Готово',
  },
};

export function useKMeans(canvasWidth, canvasHeight) {
  const [k, setK] = useState(3);
  const [numPoints, setNumPoints] = useState(80);
  const [speed, setSpeed] = useState(1.5);
  const [showDistances, setShowDistances] = useState(false);

  const [phase, setPhase] = useState(PHASE.IDLE);
  const [iteration, setIteration] = useState(0);
  const [points, setPoints] = useState([]);
  const [centroids, setCentroids] = useState([]);
  const [prevCentroids, setPrevCentroids] = useState([]);
  const [assignments, setAssignments] = useState([]);
  const [sseHistory, setSseHistory] = useState([]);
  const [isRunning, setIsRunning] = useState(false);

  const kRef = useRef(k);
  useEffect(() => { kRef.current = k; }, [k]);

  const generatePoints = useCallback(() => {
    setIsRunning(false);
    const pts = generateRandomPoints(numPoints, canvasWidth, canvasHeight);
    setPoints(pts);
    setCentroids([]);
    setPrevCentroids([]);
    setAssignments([]);
    setSseHistory([]);
    setIteration(0);
    setPhase(PHASE.IDLE);
  }, [numPoints, canvasWidth, canvasHeight]);

  const reset = useCallback(() => {
    setIsRunning(false);
    setCentroids([]);
    setPrevCentroids([]);
    setAssignments([]);
    setSseHistory([]);
    setIteration(0);
    setPhase(points.length > 0 ? PHASE.IDLE : PHASE.IDLE);
  }, [points.length]);

  const doInitialize = useCallback((currentPoints, currentK) => {
    const newCentroids = initializeCentroids(currentK, currentPoints);
    const newAssignments = assignPoints(currentPoints, newCentroids);
    const sse = calculateSSE(currentPoints, newAssignments, newCentroids);

    setCentroids(newCentroids);
    setPrevCentroids(newCentroids);
    setAssignments(newAssignments);
    setSseHistory([sse]);
    setIteration(1);
    setPhase(PHASE.ASSIGN);
    return { newCentroids, newAssignments };
  }, []);

  const start = useCallback(() => {
    if (points.length === 0) return;

    if (phase === PHASE.IDLE || phase === PHASE.CONVERGED) {
      doInitialize(points, k);
    }
    setIsRunning(true);
  }, [points, phase, k, doInitialize]);

  const pause = useCallback(() => {
    setIsRunning(false);
  }, []);

  // Auto-advance timer
  useEffect(() => {
    if (!isRunning) return;
    if (phase === PHASE.IDLE || phase === PHASE.CONVERGED) {
      setIsRunning(false);
      return;
    }

    const delay = Math.max(300, 1800 / speed);
    const timer = setTimeout(() => {
      if (phase === PHASE.ASSIGN) {
        // M-step: update centroids
        setPhase(prev => {
          const newC = updateCentroids(points, assignments, kRef.current, centroids);
          const converged = hasConverged(centroids, newC);
          setPrevCentroids([...centroids]);
          setCentroids(newC);
          return converged ? PHASE.CONVERGED : PHASE.UPDATE;
        });
      } else if (phase === PHASE.UPDATE) {
        // E-step: assign points
        const newAssign = assignPoints(points, centroids);
        const sse = calculateSSE(points, newAssign, centroids);
        setAssignments(newAssign);
        setSseHistory(prev => [...prev, sse]);
        setIteration(prev => prev + 1);
        setPhase(PHASE.ASSIGN);
      }
    }, delay);

    return () => clearTimeout(timer);
  }, [isRunning, phase, points, assignments, centroids, speed]);

  const stepForward = useCallback(() => {
    if (points.length === 0) return;

    if (phase === PHASE.IDLE || phase === PHASE.CONVERGED) {
      doInitialize(points, k);
      return;
    }

    if (phase === PHASE.ASSIGN) {
      const newC = updateCentroids(points, assignments, k, centroids);
      const converged = hasConverged(centroids, newC);
      setPrevCentroids([...centroids]);
      setCentroids(newC);
      setPhase(converged ? PHASE.CONVERGED : PHASE.UPDATE);
    } else if (phase === PHASE.UPDATE) {
      const newAssign = assignPoints(points, centroids);
      const sse = calculateSSE(points, newAssign, centroids);
      setAssignments(newAssign);
      setSseHistory(prev => [...prev, sse]);
      setIteration(prev => prev + 1);
      setPhase(PHASE.ASSIGN);
    }
  }, [phase, points, assignments, centroids, k, doInitialize]);

  return {
    // Settings
    k, setK,
    numPoints, setNumPoints,
    speed, setSpeed,
    showDistances, setShowDistances,
    // State
    phase,
    iteration,
    points,
    centroids,
    prevCentroids,
    assignments,
    sseHistory,
    isRunning,
    // Actions
    generatePoints,
    start,
    pause,
    reset,
    stepForward,
  };
}
