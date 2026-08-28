import { Link } from 'react-router-dom';
import './notfound.css';

export default function NotFound() {
  return (
    <div className="m-404">
      <div className="m-404__ghost"><span>404</span></div>
      <div className="m-404__body">
        <div className="m-404__k">/ signal lost</div>
        <h1 className="m-404__title">This route doesn&apos;t exist.</h1>
        <p className="m-404__msg">You wandered off the map. No exploit here — just a dead link. Pick a way back in.</p>
        <div className="m-404__actions">
          <Link to="/" className="m-404__btn m-404__btn--solid">↩ Back to the gate</Link>
          <Link to="/all" className="m-404__btn">Full profile</Link>
        </div>
      </div>
    </div>
  );
}
