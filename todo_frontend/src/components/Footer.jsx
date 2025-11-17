// src/components/Footer.js
import { faPlus } from '@fortawesome/free-solid-svg-icons';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import React from 'react';
import "../components/CSS/fotter.css"

const Footer = ({ onAdd }) => (
  <footer >
    <div className="app-footer add-task-btn" onClick={onAdd}>
      <span>
<FontAwesomeIcon icon={faPlus} />
      {/* <FontAwesomeIcon icon={'plus'} style={{color:'white'}}/> */}
      </span>
    </div>
  </footer>
);

export default Footer;
