import { createSlice, createAsyncThunk, createSelector } from '@reduxjs/toolkit';

const API_URL = 'http://localhost:3001/workouts';

// 1. Отримання списку тренувань (GET /workouts)
export const fetchWorkouts = createAsyncThunk(
  'workouts/fetchWorkouts',
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error(`Помилка сервера: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message || 'Не вдалося завантажити тренування');
    }
  }
);

// 2. Додавання нового тренування (POST /workouts)
export const addWorkout = createAsyncThunk(
  'workouts/addWorkout',
  async (newWorkoutData, { rejectWithValue }) => {
    try {
      const newEntry = {
        ...newWorkoutData,
        id: crypto.randomUUID(),
        createdAt: new Date().toISOString(),
      };
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newEntry),
      });
      if (!response.ok) {
        throw new Error(`Помилка додавання: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message || 'Не вдалося зберегти тренування');
    }
  }
);

// 3. Редагування тренування (PUT /workouts/:id)
export const updateWorkout = createAsyncThunk(
  'workouts/updateWorkout',
  async ({ id, updatedData }, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...updatedData, id }),
      });
      if (!response.ok) {
        throw new Error(`Помилка оновлення: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      return rejectWithValue(error.message || 'Не вдалося оновити тренування');
    }
  }
);

// 4. Видалення тренування (DELETE /workouts/:id)
export const deleteWorkout = createAsyncThunk(
  'workouts/deleteWorkout',
  async (id, { rejectWithValue }) => {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: 'DELETE',
      });
      if (!response.ok) {
        throw new Error(`Помилка видалення: ${response.status}`);
      }
      return id;
    } catch (error) {
      return rejectWithValue(error.message || 'Не вдалося видалити тренування');
    }
  }
);

const initialState = {
  items: [],
  status: 'idle', // 'idle' | 'loading' | 'succeeded' | 'failed'
  error: null,
  searchQuery: '', // Додаткове завдання (Варіант 7)
  weeklyGoal: 3,
};

const workoutsSlice = createSlice({
  name: 'workouts',
  initialState,
  reducers: {
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    setWeeklyGoal(state, action) {
      state.weeklyGoal = action.payload;
    },
  },
  extraReducers: (builder) => {
    builder
      // fetchWorkouts
      .addCase(fetchWorkouts.pending, (state) => {
        state.status = 'loading';
        state.error = null;
      })
      .addCase(fetchWorkouts.fulfilled, (state, action) => {
        state.status = 'succeeded';
        state.items = action.payload;
      })
      .addCase(fetchWorkouts.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload;
      })
      // addWorkout
      .addCase(addWorkout.pending, (state) => {
        state.error = null;
      })
      .addCase(addWorkout.fulfilled, (state, action) => {
        state.items.unshift(action.payload);
      })
      .addCase(addWorkout.rejected, (state, action) => {
        state.error = action.payload;
      })
      // updateWorkout
      .addCase(updateWorkout.fulfilled, (state, action) => {
        const index = state.items.findIndex((w) => w.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload;
        }
      })
      .addCase(updateWorkout.rejected, (state, action) => {
        state.error = action.payload;
      })
      // deleteWorkout
      .addCase(deleteWorkout.fulfilled, (state, action) => {
        state.items = state.items.filter((w) => w.id !== action.payload);
      })
      .addCase(deleteWorkout.rejected, (state, action) => {
        state.error = action.payload;
      });
  },
});

export const { setSearchQuery, setWeeklyGoal } = workoutsSlice.actions;

// Базові селектори
export const selectAllWorkouts = (state) => state.workouts.items;
export const selectWorkoutsStatus = (state) => state.workouts.status;
export const selectWorkoutsError = (state) => state.workouts.error;
export const selectSearchQuery = (state) => state.workouts.searchQuery;
export const selectWeeklyGoal = (state) => state.workouts.weeklyGoal;

// Мемоізовані селектори через createSelector (Додаткове завдання, Варіант 3)
export const selectWorkoutsStats = createSelector([selectAllWorkouts], (items) => {
  const totalCount = items.length;
  const totalDuration = items.reduce((sum, w) => sum + Number(w.duration || 0), 0);
  const totalSets = items.reduce(
    (sum, w) => sum + (w.exercises || []).reduce((s, ex) => s + Number(ex.sets || 0), 0),
    0
  );
  const totalTonnage = items.reduce(
    (sum, w) =>
      sum +
      (w.exercises || []).reduce(
        (s, ex) => s + Number(ex.sets || 0) * Number(ex.reps || 0) * Number(ex.weight || 0),
        0
      ),
    0
  );
  return { totalCount, totalDuration, totalSets, totalTonnage };
});

export const selectSearchedWorkouts = createSelector(
  [selectAllWorkouts, selectSearchQuery],
  (items, query) => {
    const trimmed = query.trim().toLowerCase();
    if (!trimmed) return items;
    return items.filter(
      (w) =>
        w.title.toLowerCase().includes(trimmed) ||
        (w.exercises || []).some((ex) => ex.name.toLowerCase().includes(trimmed))
    );
  }
);

export default workoutsSlice.reducer;