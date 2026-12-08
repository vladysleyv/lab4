import { Link } from 'react-router-dom';

function NotFoundPage() {
  return (
    <main className="container" style={{ marginBottom: '32px' }}>
      <div className="card empty-state">
        <h2 style={{ fontSize: '2.2rem', marginBottom: '8px' }}>404</h2>
        <h3>Сторінку не знайдено</h3>
        <p style={{ margin: '10px 0 20px' }}>
          Запитаний маршрут не існує в застосунку FitDiary.
        </p>
        <Link to="/" className="btn btn-primary">
          На головну сторінку
        </Link>
      </div>
    </main>
  );
}

export default NotFoundPage;