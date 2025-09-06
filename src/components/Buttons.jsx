import { useNavigate } from "react-router-dom";

const Buttons = () => {
  const navigate = useNavigate();

  const handleGetStarted = () => {
    navigate("/login"); // this will go to Login.jsx
  };

  return (
    <div className="button-container">
      <button className="cta-button primary" onClick={handleGetStarted}>
        Student
      </button>
      <button className="cta-button secondary">Learn More</button>
      <button className="cta-button outline">Contact Us</button>
    </div>
  );
};

export default Buttons;
