
import '../styles/about.css';

function About() {
  return (
    <section className="about-section" id="about">
      <div className="about-container">

        <div className="about-heading">
          <span className="section-label">✦ GET TO KNOW ME</span>
          <h2>A little about me.</h2>
        </div>

        <div className="about-content">

          <div className="about-text">
            <h3>Hello, I'm Gülperi Duygu.</h3>

            <p>
              I'm a Computer Engineering graduate with an interest
              in both software development and creative design.
            </p>

            <p>
              I enjoy exploring new ideas, learning new technologies,
              and bringing creativity and technology together
              through meaningful digital experiences.
            </p>

            <div className="about-interests">
              <span>Software Development</span>
              <span>Creative Design</span>
              <span>Continuous Learning</span>
            </div>
          </div>

          <div className="about-side">

            <div className="about-photo">
              <span>Your photo goes here ♡</span>
            </div>

            <div className="about-info-card">
              <h4>Education</h4>
              <p>Atatürk University</p>
              <span>B.Sc. in Computer Engineering · 2026</span>
            </div>

            <div className="about-info-card">
              <h4>Design Tool</h4>
              <p>Canva</p>
            </div>

            <div className="about-info-card">
              <h4>Currently Exploring</h4>
              <div className="about-tags">
                <span>React</span>
                <span>Node.js</span>
              </div>
            </div>

            <div className="about-info-card">
              <h4>Technical Background</h4>
              <div className="about-tags">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>C#</span>
                <span>ASP.NET Core MVC</span>
                <span>Microsoft SQL Server</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
