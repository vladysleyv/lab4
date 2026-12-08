export const loggerMiddleware = (store) => (next) => (action) => {
  console.group(`Redux Action: ${action.type}`);
  console.log('Попередній стан:', store.getState());
  console.log('Payload:', action.payload);
  const result = next(action);
  console.log('Новий стан:', store.getState());
  console.groupEnd();
  return result;
};