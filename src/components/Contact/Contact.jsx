import "./Contact.css"
import { Link } from "react-router-dom";
import { useState } from "react";
function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "Where are the offices of BabyZone located?",
      answer: "Currently our office is located in Madurai while the orders are shipped from our warehouses located across India."
    },
    {
      question: "How do I know my order has been confirmed?",
      answer: "After checking out during the payment process, you will get a confirmation that your payment has been processed successfully. You will also get a mail in your registered email id, along with an SMS to your registered mobile number confirming the order."
    },
    {
      question: "Are there any other hidden charges like Octroi or Entry tax?",
      answer: "You will get the final price during check out. Our prices are all inclusive and you need not pay anything extra."
    },
    {
        question:"How long will it take to receive my orders?",
        answer:"For all areas serviced by reputed couriers, the delivery time would be within 3 to 4 business days after dispatch (business days exclude Sundays and other holidays). However items weighing over 2 kilos may take a couple of days longer to reach. For other areas the products will be shipped through Indian Postal Service and may take 1-2 weeks depending on the location."
    },{
        question:"Will my GST amount be refunded on Order Cancellation and Returns?",
        answer:"Yes. GST amount collected will be returned to customer's source method at the time of Cancellation and Returns"
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="faq">
      <h2>FAQ's</h2>

      {faqs.map((item, index) => (
        <div key={index} className="faq-item">
          
          {/* QUESTION */}
          <div 
            className="faq-question"
            onClick={() => toggleFAQ(index)}
          >
            {item.question}
          </div>

          {/* ANSWER */}
          {openIndex === index && (
            <div className="faq-answer">
              {item.answer}
            </div>
          )}

        </div>
      ))}
    </div>
  );
}



function Contact(){

    return(
        <>
        <br />
        <div className="links">
            <Link className="black" to="/">Home</Link>
            <Link className="normal" to="/contact">/Contact</Link>
        </div>

        <div className="contact-container">
            <div className="contact-reach">
                <h3>Reach Us</h3>
                <div className="reachs">
                    <div className="reach-1">
                        
                    <i className="fa-solid fa-phone"></i>
                    <p>+123-456-7890</p>
                    </div>
                    <div className="reach-1">
                        <i className="fa-solid fa-envelope"></i>
                    <p>support@babyzone.com</p>
                    </div>
                </div>
                <div className="reach">
                    <i className="fa-solid fa-truck"></i>
                         <p>Track Order & <br />
                    Cancel Order</p>
               
                </div>
                <div className="reach">
                    <i className="fa-solid fa-right-left"></i> 
                    <p>Exchange and <br />
                    refund policy</p>

                </div>

            <button className="live-chat">
                Live Chat
            </button>
            </div>

            <div className="contact-form">
                
                <h3>Contact Form</h3>
                <br />
                <div className="contact-form-box">
                    <label htmlFor="">Name</label>
                    <input type="text" placeholder="Your Name" />
                    <label htmlFor="">Email ID</label>
                    <input type="email" placeholder="Email Id" />
                    <label htmlFor="">Phone Number</label>
                    <input type="tel" placeholder="Phone Number" />
                    <label htmlFor="">Queries</label>
                    <textarea name="" id="" placeholder="Your Message">

                    </textarea>
                    <button className="send">
                        Send
                    </button>
                </div>
            </div>
        </div>

        <FAQ/>
        <br /><br />
        </>
    )
}

export default Contact;