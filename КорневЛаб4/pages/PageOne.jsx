import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext.js';
import { books } from '../data/books.js';

export default function PageOne() {
  const { addFavorite, favoriteIds } = useContext(FavoritesContext);

  return (
    <div>
      <h2>Каталог книг</h2>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {books.map(book => (
          <div key={book.id} style={{ border: '1px solid #ccc', padding: '15px', borderRadius: '8px' }}>
            <h3>{book.title}</h3>
            <p>{book.author}</p>
            <button 
              onClick={() => addFavorite(book.id)}
              disabled={favoriteIds.includes(book.id)}
            >
              {favoriteIds.includes(book.id) ? 'Уже в избранном' : 'В избранное'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}