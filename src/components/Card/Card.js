import styles from './Card.module.css';

const Card = ({ title, children }) => (
      <div className="card">
        <h3>{title}</h3>
        <div className="mutedCard">{children}</div>
      </div>
    );

export default Card;
