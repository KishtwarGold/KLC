import { FaCheck } from "react-icons/fa";
import laundryImg from "../assets/image.png";
import "./WhyChooseUs.css";

export default function WhyChooseUs() {
  return (
    <section className="why-section">
      <div className="why-content">
        <span className="line"></span>

        <h2>Why Choose Us?</h2>

        <p>
          Experience premium laundry services with fast delivery,
          affordable pricing and exceptional garment care.
        </p>

        <ul>
          <li><FaCheck /> Free Pickup & Delivery</li>
          <li><FaCheck /> Affordable Pricing</li>
          <li><FaCheck /> Same Day Service</li>
          <li><FaCheck /> Eco-Friendly Cleaning</li>
          <li><FaCheck /> 100% Customer Satisfaction</li>
        </ul>
      </div>

      <div className="why-image">
        <img src={laundryImg} alt="Laundry Service" />
      </div>
    </section>
  );
}