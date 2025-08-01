import React, { useRef } from 'react';
import { Parallax, ParallaxLayer } from '@react-spring/parallax';
import pink1 from '../assets/pinkcoral1.png';
import pink2 from '../assets/pinkcoral2.png';
import pink3 from '../assets/pinkcoral3.png';
import TextPressure from './TextPressure';
import ScrambledText from './ScrambledText';
import '../index.css';
import img1 from '../assets/jelly1.jpeg';
import img2 from '../assets/jelly2.jpeg';
import img3 from '../assets/jelly3.jpeg';
import img4 from '../assets/jelly4.jpeg';
import img5 from '../assets/jelly5.jpeg';
import img6 from '../assets/jelly6.jpeg';
import img7 from '../assets/jelly7.jpeg';
import img8 from '../assets/jelly8.jpeg';
import img9 from '../assets/jelly9.jpeg';
import imgj from '../assets/jelly.jpeg';
import quote from '../assets/quote.jpeg';

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9];

/**
 * HoverReveal:
 * - Displays a base image (`src`).
 * - On hover, reveals another image (`revealSrc`) through a noisy, random-radius mask.
 */
function HoverReveal({ src, revealSrc, size = 300, revealRadius = 80 }) {
  const containerRef = useRef(null);

  const handleMouseMove = (e) => {
    const rect = containerRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    // random jitter for radius
    const jitter = (Math.random() - 0.5) * 30; 
    const r = revealRadius + jitter;
    containerRef.current.style.setProperty('--mx', `${x}px`);
    containerRef.current.style.setProperty('--my', `${y}px`);
    containerRef.current.style.setProperty('--r', `${r}px`);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      style={{
        position: 'relative',
        width: size,
        height: size,
        margin: '1rem',
        overflow: 'hidden',
        borderRadius: '1rem',
        boxShadow: '0 0 20px rgba(242,72,156,0.5)',
        // initialize radius CSS variable
        '--r': `${revealRadius}px`,
      }}
    >
      {/* base image */}
      <img
        src={src}
        alt="base"
        style={{ width: '100%', height: '100%', objectFit: 'cover' }}
      />

      {/* revealed image */}
      <img
        src={revealSrc || src}
        alt="reveal"
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: '100%',
          objectFit: 'cover',
          // apply mask with variable radius
          clipPath: 'circle(var(--r) at var(--mx) var(--my))',
          transition: 'clip-path 0.1s ease-out',
          pointerEvents: 'none',
        }}
      />
    </div>
  );
}


export default function DottedLanding() {
  return (
    <div style={{ position: 'relative', width: '100vw', height: '100vh', overflow: 'hidden' }}>
      <div className="dots-global" />

      <Parallax pages={2.7} style={{ backgroundColor: '#000' }}>
        {/* Coral Layers */}
        <ParallaxLayer offset={0} speed={0.6} style={{ pointerEvents: 'none' }}>
          <img src={pink1} alt="Top Coral" className="overlay-image" />
        </ParallaxLayer>
        <ParallaxLayer offset={0} speed={0.8} style={{ pointerEvents: 'none' }}>
          <img src={pink2} alt="Middle Coral" className="overlay-image" />
        </ParallaxLayer>
        <ParallaxLayer offset={0} speed={1} style={{ pointerEvents: 'none' }}>
          <img src={pink3} alt="Bottom Coral" className="overlay-image" />
        </ParallaxLayer>

        {/* Landing Text */}
        <ParallaxLayer offset={0} speed={0.3}>
          <div className="landing">
            <h1>Jelly</h1>
            <h2>⋆｡°✩⋆｡°✩⋆｡°✩⋆｡°✩</h2>
          </div>
        </ParallaxLayer>

        {/* Page 2: TextPressure + Marquee + ScrambledText */}
        <ParallaxLayer offset={0.93} speed={0.5}>
          <div className="page-content">
            <div style={{ height: '200px', marginBottom: '3vh' }}>
              <TextPressure
                text="JELLYFISH!!"
                flex
                alpha={false}
                stroke={false}
                width
                weight
                italic
                textColor="#f2489c"
                strokeColor="#ff0000"
                minFontSize={36}
              />
            </div>

            <div className="marquee-container">
              <div className="marquee-track">
                {[...images, ...images].map((src, idx) => (
                  <img key={idx} src={src} alt={`logo-${idx}`} className="marquee-image" />
                ))}
              </div>
            </div>

            <div style={{ marginTop: '3vh', maxWidth: '1000px', margin: '0 auto' }}>
              <ScrambledText
                className="scrambled-text"
                radius={80}
                duration={1.6}
                speed={0.4}
                scrambleChars="."
              >
                the ocean does not want you back.
                she just forgot to notice you left.

                you hover three feet above the sand
                trailing thoughts like jellyfish
                all sting, no structure.

                someone said "go with the flow"
                so you dissolved.

                no pulse, just rhythm.
                no home, just salt.
                no spine, just light.

                in a past life you were a moon
                now you’re just the reflection.

                everything hurts less underwater
                but only because nothing listens.
              </ScrambledText>
            </div>
          </div>
        </ParallaxLayer>

        {/* Page 3: HoverReveal with two images */}
        <ParallaxLayer offset={1.45} speed={0.5}>
          <div
            className="page-content"
            style={{
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              height: '100%',
            }}
          >
            <HoverReveal src={imgj} revealSrc={quote} size={450} revealRadius={100} />
          </div>
        </ParallaxLayer>
               {/* ───────────────────────── footer ───────────────────────── */}
        <ParallaxLayer offset={2.2} speed={0.2}>
          <footer className="footer">
            <h3>Contact Us</h3>
            <a href="https://www.linkedin.com/in/rajat-masanagi/"  target="_blank" rel="noopener noreferrer">Rajat Masanagi ↗</a>
           <a href="https://www.linkedin.com/in/taherafsar/"      target="_blank" rel="noopener noreferrer">Taher Afsar ↗</a>
          </footer>
        </ParallaxLayer>

      </Parallax>
    </div>
  );
}