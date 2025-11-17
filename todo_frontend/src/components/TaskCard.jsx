// src/components/TaskCard.js
import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { faPencil } from "@fortawesome/free-solid-svg-icons";

function formatDate(createdAt) {
  if (!createdAt) return "";

  // Remove fractional seconds and timezone
  const cleaned = createdAt.split(".")[0]; // "2025-10-24 21:34:18"

  // Convert space to 'T' for ISO format
  const isoString = cleaned.replace(" ", "T");

  const date = new Date(isoString);

  const day = String(date.getDate()).padStart(2, "0");
  const monthNames = ["January", "Febuary", "March", "April", "May", "June",
    "July", "August", "September", "Octomber", "November", "December"];
  const month = monthNames[date.getMonth()]; // getMonth() returns 0-11
  const year = date.getFullYear();

  return `${day} ${month} ${year}`;
}
function capitalizeFirstLetter(str) {
  if (!str) return "";
  return str.charAt(0).toUpperCase() + str.slice(1);
}
const STATUS_MAP = {
  0: { text: 'Pending', colorClass: 'red-circle' },
  1: { text: 'Pending', colorClass: 'red-circle' },
  2: { text: 'In Progress', colorClass: 'yellow-circle' },
  3: { text: 'Completed', colorClass: 'green-circle' },
}

const TaskCard = ({ task, onEdit, onDelete }) => {
  return (
    <div className="task-card" onClick={() => onEdit(task)}>

      <div className='data-container' style={{display:'flex'  }}>
      <div className='first-letter' >{task.title.charAt(0)}</div>
        <div  style={{ marginLeft:'10px'}}>
          <h2>{task.title} Lorem Ipsum</h2>
        <p>{task.description}</p>
        <h6>{formatDate(task.created_at)}</h6>
        </div>
      </div>
      <div>
        <span className='status'>
        <div className={STATUS_MAP[task.status]?.colorClass}></div>
        {STATUS_MAP[task.status]?.text}
        </span>
        <span className="task-actions">
          <FontAwesomeIcon
            icon={faPencil}
            className="edit-icon"
            onClick={(e) => {
              e.stopPropagation();
              onEdit(task);
            }}
          />
          <FontAwesomeIcon
            icon={faTrash}
            className="delete-icon"
            onClick={(e) => {
              e.stopPropagation();
              onDelete(task.id);
            }}
          />
        </span>
      </div>
      </div>
  );
};

export default TaskCard;
