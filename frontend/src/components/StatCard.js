import React from 'react';
import { CheckCircle, Clock, Activity, ListTodo } from 'lucide-react';

const iconMap = {
  tasks: ListTodo,
  completed: CheckCircle,
  progress: Activity,
  time: Clock,
};

const stylesByTone = {
  brand: "stat-card__icon-box stat-card__icon-box--brand",
  green: "stat-card__icon-box stat-card__icon-box--green",
  amber: "stat-card__icon-box stat-card__icon-box--amber",
  purple: "stat-card__icon-box stat-card__icon-box--purple",
};

const StatCard = ({ title, value, icon, tone = "brand" }) => {
  const IconComponent = iconMap[icon] || ListTodo;
  const wrapperClass = stylesByTone[tone] || stylesByTone.brand;

  return (
    <div className="stat-card content-panel">
      <div className={wrapperClass}>
        <IconComponent className="stat-card__icon" />
      </div>
      <div>
        <p className="stat-card__label">{title}</p>
        <h3 className="stat-card__value">{value}</h3>
      </div>
    </div>
  );
};

export default StatCard;
