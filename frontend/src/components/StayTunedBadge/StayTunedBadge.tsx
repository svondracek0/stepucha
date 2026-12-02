import { wedding } from '../../content/wedding';
import './StayTunedBadge.css';

export function StayTunedBadge() {
  if (!wedding.stayTuned) {
    return null;
  }

  return (
    <aside id="stay-tuned-badge" className="stay-tuned" aria-label={wedding.stayTuned}>
      <span className="stay-tuned__dot" aria-hidden="true" />
      <span className="stay-tuned__text">{wedding.stayTuned}</span>
    </aside>
  );
}

export default StayTunedBadge;
