import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import "./BookingForm.css";


const BookingForm = () => {


  const form = useRef();


  const [message, setMessage] = useState("");



  const sendEmail = (e) => {

    e.preventDefault();



    // Show message instantly after clicking button

    setMessage(
      "Your booking request has been submitted successfully. We will contact you shortly."
    );

    // hide message after 1 minute
  setTimeout(() => {
    setMessage("");
  }, 1500);



    emailjs

      .sendForm(
        "service_xbbjn5k",
        "template_t3u6svc",
        form.current,
        "GfUERTE-rp0KUvuOK"
      )

      .then(() => {


        form.current.reset();


      })


      .catch((error) => {


        console.log("Email Error:", error);



        setMessage(
          "Something went wrong. Please try again."
        );


      });


  };





  return (

    <section className="booking-section">


      <div className="booking-container">



        {/* Left Content */}


        <div className="booking-content">


          <span className="sub-title">
            PREMIUM LAUNDRY SERVICE
          </span>



          <h2>

            Fresh, Clean Clothes

            <br />

            Delivered To Your Door

          </h2>




          <p>

            We provide professional laundry, dry cleaning,
            ironing, and garment care services with convenient
            pickup and delivery.
            Schedule a pickup today and let us handle the rest.

          </p>




          <a href="/" className="learn-more">

            Learn More →

          </a>



        </div>







        {/* Form */}



        <div className="booking-form-card">


          <h3>
            Schedule Pickup
          </h3>





          <form ref={form} onSubmit={sendEmail}>




            <div className="form-group">


              <label>
                Full Name
              </label>


              <input

                type="text"

                name="user_name"

                placeholder="Enter your full name"

                required

              />


            </div>







            <div className="form-group">


              <label>
                Email Address
              </label>


              <input

                type="email"

                name="user_email"

                placeholder="Enter your email"

                required

              />


            </div>







            <div className="form-group">


              <label>
                Phone Number
              </label>



              <input

                type="tel"

                name="user_phone"

                placeholder="Enter your phone number"

                required

              />


            </div>








            <div className="form-group">


              <label>
                Laundry Service
              </label>




              <select

                name="user_service"

                required

              >


                <option value="">
                  Select a Service
                </option>


                <option>
                  Wash & Fold
                </option>


                <option>
                  Dry Cleaning
                </option>


                <option>
                  Ironing Service
                </option>


                <option>
                  Express Laundry
                </option>


                <option>
                  Pickup & Delivery
                </option>


              </select>



            </div>








            {message && (

              <div className="success-message">

                {message}

              </div>

            )}








            <button

              type="submit"

              className="submit-btn"

            >

              BOOK NOW


            </button>





          </form>




        </div>




      </div>



    </section>


  );

};



export default BookingForm;