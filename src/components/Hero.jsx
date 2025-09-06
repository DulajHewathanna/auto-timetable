import { useNavigate } from "react-router-dom";

const Hero = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/login"); // ✅ go to login page
  };

  const handleLearnMore = () => {
    navigate("/login"); // also go to login page
  };

  const handleContact = () => {
     navigate("/login");
  };

  return (
    <section className="hero">
      <div className="hero-container">
        <div className="hero-content">
          <h2>
            Learning Today,<br />Leading Tomorrow
          </h2>
          <p>Make your work in technology more enjoyable and productive</p>
          
          <div className="button-container">
            <button className="cta-button primary" onClick={handleGetStarted}>
              Student
            </button>
            <button className="cta-button outline" onClick={handleLearnMore}>
              Lectures
            </button>
            <button className="cta-button outline" onClick={handleContact}>
              Staff
            </button>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="/images/hero-side.png"
            alt="Tech Collaboration"
            className="side-image"
          />
        </div>
      </div>
    </section>
  );
};

export default Hero;
