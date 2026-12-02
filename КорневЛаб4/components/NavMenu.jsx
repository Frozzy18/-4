import { NavLink } from 'react-router-dom';
import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext.js';

export default function NavMenu() {
  const { favoriteIds } = useContext(FavoritesContext);
  
  const getLinkClass = ({ isActive }) => (isActive ? 'active-link' : 'normal-link');

  return (
    <nav style={{ display: 'flex', gap: '15px', marginBottom: '20px' }}>
      <NavLink to="/" end className={getLinkClass}>Главная</NavLink>
      <NavLink to="/page-one" className={getLinkClass}>Каталог</NavLink>
      
    
      <NavLink to="/page-two" className={getLinkClass}>
        Избранное ({favoriteIds.length})
      </NavLink>
      
      <NavLink to="/page-three" className={getLinkClass}>Страница 3</NavLink>
    </nav>
  );
}