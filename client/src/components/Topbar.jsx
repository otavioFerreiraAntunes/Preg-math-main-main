import { useEffect, useState, useContext, useRef } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import './Topbar.css';

const themeOptions = ['FRAÇÃO', 'PORCENTAGEM', 'RAZÃO E PROPORÇÃO', 'REGRA DE 3'];
const vestibularOptions = ['ENEM', 'PUC', 'FUVEST'];
const themeSlugs = {
  'FRAÇÃO': 'FRACAO',
  PORCENTAGEM: 'PORCENTAGEM',
  'RAZÃO E PROPORÇÃO': 'RAZAO E PROPORCAO',
  'REGRA DE 3': 'REGRA DE 3',
};

export default function Topbar() {
  const [openMenu, setOpenMenu] = useState(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [darkMode, setDarkMode] = useState(() => localStorage.getItem('pregmath_theme') === 'dark');
  const [profileOpen, setProfileOpen] = useState(false);
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const topbarRef = useRef(null);

  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    document.documentElement.dataset.theme = darkMode ? 'dark' : 'light'; //Define o atributo data-theme para controle de tema via CSS
    localStorage.setItem('pregmath_theme', darkMode ? 'dark' : 'light'); //Armazena a preferência do usuário no localStorage para mudanças entre sessões
  }, [darkMode]);
  //Grava a nova preferência de volta no localStorage. Isso garante que a escolha persista mesmo após recarregar a página.

  // Fecha menus ao clicar fora do Topbar
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (topbarRef.current && !topbarRef.current.contains(event.target)) {
        setOpenMenu(null);
        setProfileOpen(false);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const closeAllMenus = () => {
    setOpenMenu(null);
    setProfileOpen(false);
    setMobileOpen(false);
  };

  const handleThemeSelect = (tipo, tema) => {
    closeAllMenus();
    navigate(`/temas?tipo=${encodeURIComponent(tipo)}&tema=${encodeURIComponent(themeSlugs[tema] || tema)}`);
  };

  const handleLogout = () => {
    closeAllMenus();
    logout();
    navigate('/login');
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/busca?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      closeAllMenus();
    }
  };

  return (
    <header className="topbar" ref={topbarRef}>
      <div className="topbar-main-row">
        <div className="brand-group">
          <NavLink to="/" className="brand-mark" onClick={closeAllMenus}>
            <span>Preg</span>
            <strong>Math</strong>
          </NavLink>
          {/* Botão de alternância entre tema claro e escuro */}
          <button
            type="button"
            className="theme-toggle"
            aria-label="Alternar tema claro e escuro"
            aria-pressed={darkMode}
            onClick={() => setDarkMode((value) => !value)}
          >
            <span />
          </button>
        </div>

        {/* Botão hambúrguer visível apenas em telas menores */}
        <button
          type="button"
          className="mobile-menu-toggle"
          aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? '✕' : '☰'}
        </button>
      </div>

      <div className={`topbar-collapse ${mobileOpen ? 'is-open' : ''}`}>
        {/* Menu principal de navegação */}
        <nav className="nav-links">
          <NavLink to="/simulado" onClick={closeAllMenus}>SIMULADO ▾</NavLink>
          {/* Geração dinâmica dos menus de vestibulares */}
          {vestibularOptions.map((tipo) => (
            <div className="dropdown" key={tipo}>
              <button
                type="button"
                className="dropdown-trigger"
                aria-expanded={openMenu === tipo}
                onClick={() => setOpenMenu(openMenu === tipo ? null : tipo)}
              >
                {tipo} {openMenu === tipo ? '▴' : '▾'}
              </button>
              {/* Exibe temas somente quando o menu estiver aberto */}
              {openMenu === tipo && (
                <div className="dropdown-menu">
                  {themeOptions.map((tema) => (
                    <button key={tema} type="button" className="dropdown-item" onClick={() => handleThemeSelect(tipo, tema)}>
                      {tema}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}
          <NavLink to="/video-aulas" onClick={closeAllMenus}>VIDEO-AULAS ▾</NavLink>
        </nav>

        <div className="topbar-right">
          {/* Formulário de busca de questões */}
          <form className="search-form" onSubmit={handleSearchSubmit}>
            <input
              type="text"
              className="search-input"
              placeholder="Buscar..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
            <button type="submit" className="search-button" aria-label="Buscar">
              Buscar
            </button>
          </form>

          {/* Área de perfil e botão de login */}
          {user && user.role !== 'guest' ? (
            <div className="profile-section">
              <button
                type="button"
                className="profile-button"
                onClick={() => setProfileOpen(!profileOpen)}
                aria-label="Abrir menu de perfil"
              >
                {user.name || user.email}
              </button>
              {/* Menu do perfil */}
              {profileOpen && (
                <div className="profile-menu">
                  <div className="profile-info">
                    <p><strong>{user.name}</strong></p>
                    <p>{user.email}</p>
                  </div>
                  <button type="button" className="logout-btn" onClick={handleLogout}>
                    Sair
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="guest-auth-section">
              <NavLink to="/login" className="topbar-login-btn" onClick={closeAllMenus}>
                🔑 Entrar
              </NavLink>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
