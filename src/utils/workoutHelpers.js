export const VALIDATION_PATTERNS = {
  date: /^20\d{2}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,
  title: /^[A-Za-zА-Яа-яІіЇїЄєҐґ0-9\s\-:(),.]{2,60}$/,
  duration: /^([1-9]\d{0,1}|[1-5]\d{2}|600)$/,
  sets: /^([1-9]|[12]\d|30)$/,
  reps: /^([1-9]\d?|1\d{2}|200)$/,
  weight: /^\d{1,3}([.,]\d{1,2})?$/
};

export function getWorkoutVolume(workout) {
  if (!workout?.exercises) return 0;
  return workout.exercises.reduce(
    (acc, ex) => acc + Number(ex.sets) * Number(ex.reps) * Number(ex.weight),
    0
  );
}

export function getWorkoutSets(workout) {
  if (!workout?.exercises) return 0;
  return workout.exercises.reduce((acc, ex) => acc + Number(ex.sets), 0);
}

export function getInitialWorkouts() {
  const today = new Date().toISOString().split('T')[0];
  return [
    {
      id: 'w-101',
      date: today,
      title: 'Силове: Груди та плечі',
      duration: 65,
      notes: 'Відмінний тонус, робочі ваги збільшено на 2.5 кг.',
      exercises: [
        { name: 'Жим штанги лежачи', sets: 4, reps: 8, weight: 75 },
        { name: 'Армійський жим стоячи', sets: 3, reps: 10, weight: 42.5 },
        { name: 'Віджимання на брусах', sets: 3, reps: 12, weight: 0 }
      ]
    },
    {
      id: 'w-102',
      date: '2026-11-24',
      title: 'День ніг та кору',
      duration: 70,
      notes: 'Інтенсивне тренування, акцент на техніку.',
      exercises: [
        { name: 'Присідання зі штангою', sets: 4, reps: 8, weight: 90 },
        { name: 'Румунська тяга', sets: 3, reps: 10, weight: 70 }
      ]
    }
  ];
}