import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';
import { addWorkout } from '../features/workouts/workoutsSlice';

const emptyExercise = () => ({ name: '', sets: '', reps: '', weight: '0' });

function WorkoutForm({ initialData = null, onSubmit = null, onCancel = null }) {
  const dispatch = useDispatch();

  const [date, setDate] = useState(
    initialData?.date || new Date().toISOString().split('T')[0]
  );
  const [duration, setDuration] = useState(
    initialData?.duration ? String(initialData.duration) : ''
  );
  const [title, setTitle] = useState(initialData?.title || '');
  const [notes, setNotes] = useState(initialData?.notes || '');
  const [exercises, setExercises] = useState(
    initialData?.exercises?.length
      ? initialData.exercises.map((ex) => ({
          name: ex.name,
          sets: String(ex.sets),
          reps: String(ex.reps),
          weight: String(ex.weight ?? 0),
        }))
      : [emptyExercise()]
  );
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (initialData) {
      setDate(initialData.date || '');
      setDuration(String(initialData.duration || ''));
      setTitle(initialData.title || '');
      setNotes(initialData.notes || '');
      setExercises(
        initialData.exercises?.length
          ? initialData.exercises.map((ex) => ({
              name: ex.name,
              sets: String(ex.sets),
              reps: String(ex.reps),
              weight: String(ex.weight ?? 0),
            }))
          : [emptyExercise()]
      );
    }
  }, [initialData]);

  const handleExerciseChange = (index, field, value) => {
    setExercises((prev) =>
      prev.map((ex, i) => (i === index ? { ...ex, [field]: value } : ex))
    );
  };

  const handleAddExercise = () => {
    setExercises((prev) => [...prev, emptyExercise()]);
  };

  const handleRemoveExercise = (index) => {
    if (exercises.length === 1) return;
    setExercises((prev) => prev.filter((_, i) => i !== index));
  };

  const validate = () => {
    const newErrors = {};
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      newErrors.date = 'Вкажіть коректну дату';
    }
    if (!/^[1-9]\d{0,2}$/.test(duration.trim())) {
      newErrors.duration = 'Вкажіть тривалість у хвилинах (1–999)';
    }
    if (title.trim().length < 3) {
      newErrors.title = 'Назва має містити щонайменше 3 символи';
    }

    const hasInvalidExercise = exercises.some(
      (ex) =>
        ex.name.trim().length < 2 ||
        !/^[1-9]\d*$/.test(String(ex.sets).trim()) ||
        !/^[1-9]\d*$/.test(String(ex.reps).trim()) ||
        !/^\d+(\.\d+)?$/.test(String(ex.weight).trim())
    );
    if (hasInvalidExercise) {
      newErrors.exercises = 'Перевірте коректність усіх полів вправ (додатні числа)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const workoutData = {
      date,
      duration: Number(duration),
      title: title.trim(),
      notes: notes.trim(),
      exercises: exercises.map((ex) => ({
        name: ex.name.trim(),
        sets: Number(ex.sets),
        reps: Number(ex.reps),
        weight: Number(ex.weight),
      })),
    };

    if (onSubmit) {
      onSubmit(workoutData);
    } else {
      dispatch(addWorkout(workoutData));
      setTitle('');
      setDuration('');
      setNotes('');
      setExercises([emptyExercise()]);
      setErrors({});
    }
  };

  return (
    <section className="card form-section">
      <h2>{initialData ? '✏️ Редагування тренування' : 'Додати нове тренування'}</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="form-row">
          <div className="form-group">
            <label htmlFor="workout-date">Дата тренування *</label>
            <input
              id="workout-date"
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className={errors.date ? 'invalid' : ''}
            />
            {errors.date && <span className="error-text">{errors.date}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="workout-duration">Тривалість (хв) *</label>
            <input
              id="workout-duration"
              type="number"
              placeholder="Напр. 60"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className={errors.duration ? 'invalid' : ''}
            />
            {errors.duration && <span className="error-text">{errors.duration}</span>}
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="workout-title">Назва / Фокус тренування *</label>
          <input
            id="workout-title"
            type="text"
            placeholder="Напр. Силове: Груди та трицепс"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className={errors.title ? 'invalid' : ''}
          />
          {errors.title && <span className="error-text">{errors.title}</span>}
        </div>

        <div className="exercises-block">
          <div className="exercises-header">
            <label>Виконані вправи *</label>
            <button type="button" className="btn-add-exercise" onClick={handleAddExercise}>
              + Додати вправу
            </button>
          </div>
          {errors.exercises && <span className="error-text">{errors.exercises}</span>}

          {exercises.map((ex, idx) => (
            <div key={idx} className="exercise-row">
              <input
                type="text"
                placeholder="Назва вправи"
                value={ex.name}
                onChange={(e) => handleExerciseChange(idx, 'name', e.target.value)}
              />
              <input
                type="number"
                placeholder="Підходи"
                value={ex.sets}
                onChange={(e) => handleExerciseChange(idx, 'sets', e.target.value)}
              />
              <input
                type="number"
                placeholder="Повторення"
                value={ex.reps}
                onChange={(e) => handleExerciseChange(idx, 'reps', e.target.value)}
              />
              <input
                type="number"
                step="0.5"
                placeholder="Вага (кг)"
                value={ex.weight}
                onChange={(e) => handleExerciseChange(idx, 'weight', e.target.value)}
              />
              {exercises.length > 1 && (
                <button
                  type="button"
                  className="btn-remove-exercise"
                  onClick={() => handleRemoveExercise(idx)}
                >
                  ✕
                </button>
              )}
            </div>
          ))}
        </div>

        <div className="form-group">
          <label htmlFor="workout-notes">Нотатки (самопочуття, пульс тощо)</label>
          <textarea
            id="workout-notes"
            rows="3"
            placeholder="Необов'язковий коментар..."
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          />
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            {initialData ? 'Оновити запис' : 'Зберегти тренування'}
          </button>
          {onCancel && (
            <button type="button" className="btn-secondary" onClick={onCancel}>
              Скасувати
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default WorkoutForm;