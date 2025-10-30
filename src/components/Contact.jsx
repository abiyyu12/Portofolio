import React, { useEffect, useRef } from "react";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaGithub,
} from "react-icons/fa";

function Contact() {
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      },
      { threshold: 0.1 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  const contactInfo = [
    {
      icon: <FaPhoneAlt className="text-primary fs-3" />,
      title: "Phone",
      value: "+62 812-9508-3442",
    },
    {
      icon: <FaEnvelope className="text-primary fs-3" />,
      title: "Email",
      value: "abiyyuzaky1312@gmail.com",
    },
    {
      icon: <FaMapMarkerAlt className="text-primary fs-3" />,
      title: "Address",
      value: "Bekasi, Indonesia",
    },
    {
      icon: <FaGithub className="text-primary fs-3" />,
      title: "GitHub",
      value: "github.com/abiyyu12",
    },
  ];

  return (
    <section id="contact" className="py-5 bg-light fade-in" ref={ref}>
      <div className="container text-center">
        <h2 className="mb-4 fw-bold">Contact Information</h2>
        <p className="text-muted mb-5">
          Feel free to reach out to me through any of the platforms below.
        </p>
        <div className="row justify-content-center">
          {contactInfo.map((item, index) => (
            <div key={index} className="col-md-4 col-lg-3 mb-4">
              <div className="card shadow-sm border-0 rounded-4 p-4 h-100 hover-card">
                <div className="d-flex flex-column align-items-center">
                  {item.icon}
                  <h5 className="mt-3 mb-1 fw-semibold">{item.title}</h5>
                  <p className="text-muted mb-0">{item.value}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Contact;
