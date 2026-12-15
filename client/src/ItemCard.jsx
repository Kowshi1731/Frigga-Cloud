import { claimMessage, day, money } from './utils.js';

export default function ItemCard({ item, onEdit, onDelete, onNotice }) {
  const { daysLeft, status, warrantyMonths } = item;
  const remaining = Math.max(0, Math.min(100, (daysLeft / (warrantyMonths * 30.4)) * 100));

  const copyClaim = () => navigator.clipboard.writeText(claimMessage(item))
    .then(() => onNotice('Claim message copied'), () => onNotice('Could not copy. Allow clipboard access.'));

  return (
    <li className={status}>
      <div className="row">
        <h3>{item.name}</h3>
        <strong>{daysLeft < 0 ? 'Expired' : `${daysLeft} days left`}</strong>
      </div>
      <p>{item.category}, {money(item.price)}{item.store && `, from ${item.store}`}. Covered until {day(item.expiryDate)}.</p>
      <div className="bar" aria-hidden="true"><span style={{ width: `${remaining}%` }} /></div>
      {status !== 'expired' && <button className="quiet" onClick={copyClaim}>Copy claim message</button>}
      <button className="quiet" onClick={() => onEdit(item)}>Edit</button>
      <button className="quiet" onClick={() => onDelete(item)}>Delete</button>
    </li>
  );
}
