import React, { useEffect, useRef } from "react";
import imageProfile from "./../images/foto.png";
import blobImage from "./../images/blob.svg";
import { FiDownload } from "react-icons/fi";

function About() {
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

  return (
    <section id="about">
      <div className="container pt-4">
        <div className="row fade-in" ref={ref}>
          <div className="col-md-6 d-flex flex-column justify-content-center align-items-center text-center">
            <h2>
              Hi I'm{" "}
              <span className="text-primary">Abiyyu Zaky Arinta Putra</span>
            </h2>
            <h2 className="mb-3">A Junior Programmer</h2>
            <p className="px-3">
              I am a backend developer with experience in building and managing
              web applications using PHP, Laravel, and Spring Boot. I enjoy
              developing efficient and scalable systems that make applications
              run smoothly. I’m always eager to learn new technologies and
              improve my skills to create better software solutions.
            </p>
            <a
              href="/cv.pdf"
              download="CV_Abiyyu_Zaky_Arinta_Putra.pdf"
              className="btn btn-primary d-inline-flex align-items-center mt-2"
            >
              <FiDownload className="me-2" size={18} />
              Download CV
            </a>
          </div>

          <div className="col-md-6 text-center position-relative">
            {/* Blob image di belakang */}
            <img
              className="blob-image position-absolute top-50 start-50 translate-middle"
              src={blobImage}
              alt="Blob Background"
            />

            {/* Foto profil di depan */}
            <img
              className="hero-image position-relative img-fluid rounded"
              src={imageProfile}
              alt="Foto Profil"
            />
          </div>
        </div>
      </div>
      <div className="bg-light">
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1440 320">
          <path
            fill="#0d1117"
            fill-opacity="1"
            d="M0,64L48,96C96,128,192,192,288,192C384,192,480,128,576,90.7C672,53,768,43,864,69.3C960,96,1056,160,1152,165.3C1248,171,1344,117,1392,90.7L1440,64L1440,0L1392,0C1344,0,1248,0,1152,0C1056,0,960,0,864,0C768,0,672,0,576,0C480,0,384,0,288,0C192,0,96,0,48,0L0,0Z"
          ></path>
        </svg>
      </div>
    </section>
  );
}

export default About;
