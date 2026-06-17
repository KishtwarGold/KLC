import {
  FaTshirt,
  FaSoap,
  FaSteam,
  FaTruck,
} from "react-icons/fa";

import "./ServicesSection.css";

const services = [
  {
    icon: <FaSoap />,
    title: "Wash & Fold",
    desc: "Professional washing and folding service for all types of clothes.",
  },
  {
    icon: <FaTshirt />,
    title: "Dry Cleaning",
    desc: "Premium dry cleaning to keep your garments fresh and spotless.",
  },
  {
    icon: <FaSteam />,
    title: "Ironing",
    desc: "Expert ironing service for wrinkle-free and crisp clothing.",
  },
  {
    icon: <FaTruck />,
    title: "Pickup & Delivery",
    desc: "Convenient doorstep pickup and delivery at your preferred time.",
  },
];

export default function ServicesSection() {
  return (
    <section className="services-section">
      <div className="container">
        <h2 className="section-title">Our Services</h2>

        <div className="services-grid">
          {services.map((service, index) => (
            <div className="service-card" key={index}>
              <div className="service-icon">
                {service.icon}
              </div>

              <h3>{service.title}</h3>

              <p>{service.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}