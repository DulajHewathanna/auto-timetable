import React from 'react';
import './ContactSection.css';



const Product = () => {
  const contacts = [
    {
      id: 1,
      firstName: "Mrs. Ashanthi",
      lastName: "Kurukulasuriya",
      position: "Head (Galle Campus)",
      phone: "+94 718 359 303",
      email: "asanthi@nibm.lk",
      //image: require("../../assets/images/lecturers/asanthi.jpg")
    },
    {
      id: 2,
      firstName: "Ms. Sandaruwani",
      lastName: "Pathirage",
      position: "Consultant/Lecturer",
      phone: "+94 767 235 151",
      email: "sandaruwani@nibm.lk",
      //image: require("/images/sandaruwani.jpg")
    },
    {
      id: 3,
      firstName: "Ms. Thilini",
      lastName: "Dharmasena",
      position: "Consultant/Lecturer",
      phone: "+94 702 298 113",
      email: "dthilinid@nibm.lk",
      //image: require("/images/thilini.png")
    }
  ];

  return (
    <div className="contact-section">
      <h2 className="section-title">Faculty Contacts</h2>
      <div className="contact-container">
        {contacts.map((contact) => (
          <ContactCard key={contact.id} {...contact} />
        ))}
      </div>
    </div>
  );
};

const ContactCard = ({ firstName, lastName, position, phone, email, image }) => {
  return (
    <div className="contact-card">
      <div className="lecturer-image">
        <img src={image} alt={`${firstName} ${lastName}`} />
      </div>
      <div className="contact-details">
        <div className="name-section">
          <span className="first-name">{firstName}</span>
          <span className="last-name">{lastName}</span>
        </div>
        <div className="position">{position}</div>
        <div className="contact-info">
          <div className="phone">
            <i className="fas fa-phone"></i> {phone}
          </div>
          <div className="email">
            <i className="fas fa-envelope"></i> {email}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Product;