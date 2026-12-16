import React from 'react';
import './Header.css';

const Header = () => (
  <header className="header">
    <div className="header-content">
      <div className="header-title">
        <h1>Movie Recommendation System</h1>
      </div>
      <a
        href="https://github.com/kartikbhai23"
        target="_blank"
        rel="noopener noreferrer"
        title="Visit kartikbhai23 on GitHub"
        className="created-by floating-created-by"
      >
        ― created by
        <img
          src="https://github.com/kartikbhai23.png"
          alt="kartikbhai23 GitHub Avatar"
          className="github-avatar-img"
        />
        <span className="created-by-name">Kartik Pandey</span>
      </a>
    </div>
  </header>
);

export default Header;
