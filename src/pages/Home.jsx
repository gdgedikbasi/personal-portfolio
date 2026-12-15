
import '../styles/home.css';

function Home() {
  return (
    <main>
      <section className="hero" id="home">
        <div className="hero-content">
          <span className="hero-label">
            ✦ WELCOME TO MY CREATIVE SPACE
          </span>

          <h1>
            Turning ideas into
            <span> meaningful experiences.</span>
          </h1>

          <p className="hero-description">
            Hello, I'm Gülperi Duygu. A computer engineer who loves
            creating, exploring and bringing ideas to life
            through design and code.
          </p>

          <div className="hero-buttons">
            <a href="#development" className="primary-button">
              Explore my work ↗
            </a>

            <a href="#about" className="secondary-button">
              More about me
            </a>
          </div>

        </div>

        <div className="hero-visual">
          <div className="visual-circle circle-one"></div>
          <div className="visual-circle circle-two"></div>

          <div className="visual-card">
            <span className="visual-star">✳</span>
            <p>A little bit of creativity,</p>
            <p>a little bit of code.</p>
            <span className="visual-signature">— G.</span>
          </div>

          <span className="floating-item floating-one">✦</span>
          <span className="floating-item floating-two">✧</span>
          <span className="floating-item floating-three">✳</span>
        </div>
      </section>
    </main>
  );
}

export default Home;
