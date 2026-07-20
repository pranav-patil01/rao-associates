import { useRef } from 'react';
import Icon from './Icon.jsx';
import founderPhoto from '../assets/founder-photo.jpg';

/**
 * A tactile "3D poster" style card for the founder photo — tilts toward the
 * cursor using a CSS perspective transform, with a gold plaque frame and
 * badge to match the brand's navy/gold identity.
 */
export default function FounderPhoto() {
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.transform = `rotateY(${x * 24}deg) rotateX(${-y * 24}deg) translateZ(14px)`;
  };

  const handleMouseLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.transform = 'rotateY(0deg) rotateX(0deg) translateZ(0)';
  };

  return (
    <div className="founder-photo" onMouseMove={handleMouseMove} onMouseLeave={handleMouseLeave}>
      <div className="founder-photo__card" ref={cardRef}>
        <img
          className="founder-photo__img"
          src={founderPhoto}
          alt="Raosaheb Patil, Founder and Principal Consultant at Rao Associates"
        />
        <div className="founder-photo__shine" />
        <div className="founder-photo__frame" />
        <div className="founder-photo__badge">
          <Icon name="badge" />
        </div>
      </div>
    </div>
  );
}
