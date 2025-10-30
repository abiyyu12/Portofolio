import React, { useEffect, useRef } from "react";

function Projects() {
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

  const projects = [
    {
      title: "Project Laundry Website",
      desc: "Application Laundry Booking using codeigniter 4",
      link: "https://github.com/abiyyu12/Project-Laundry-Web-Codeigniter",
      img: "https://images.unsplash.com/photo-1545173168-9f1947eebb7f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171",
    },
    {
      title: "Cinema Project Using Java",
      desc: "Application booking cinema ticket using spring boot java.",
      link: "https://github.com/abiyyu12/Java_Web_Bioskop",
      img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1025",
    },
    {
      title: "Expert System for Stunting Diagnosis",
      desc: "Application Expert System for Stunting Diagnosis Using Spring boot",
      link: "https://github.com/abiyyu12/Sistem-Pakar-Diagnosis-Stunting-Java",
      img: "https://plus.unsplash.com/premium_photo-1658506671316-0b293df7c72b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170",
    },
    {
      title: "Internet Of Things for monitoring fuel tank",
      desc: "IoT-Based Fuel Tank and Consumption Monitoring System for Ships (PHP Backend, React Frontend, ESP32)",
      link: "https://github.com/abiyyu12/frontend_fuel_tank_iot",
      img: "https://images.unsplash.com/photo-1524522173746-f628baad3644?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1231",
    },
  ];

  return (
    <section id="projects" className="py-5">
      <div className="container">
        <h2 className="text-center mb-4">Projects</h2>
        <div className="row fade-in" ref={ref}>
          {projects.map((project, index) => (
            <div key={index} className="col-md-4 mb-4">
              <div className="card h-100 shadow">
                <img
                  src={project.img}
                  className="card-img-top"
                  alt={project.title}
                />
                <div className="card-body">
                  <h5 className="card-title">{project.title}</h5>
                  <p className="card-text">{project.desc}</p>
                  <a href={project.link} className="btn btn-primary">
                    Details
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Projects;
