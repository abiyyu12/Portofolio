import React, { useEffect, useRef } from "react";
import {
  FaPhp,
  FaJava,
  FaDatabase,
  FaHtml5,
  FaCss3Alt,
  FaBootstrap,
} from "react-icons/fa";
import { SiSpringboot, SiLaravel } from "react-icons/si";

function Skills() {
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

  const skills = [
    { name: "PHP", icon: <FaPhp size={50} color="#777BB4" /> },
    { name: "Laravel", icon: <SiLaravel size={50} color="#FF2D20" /> },
    { name: "Java", icon: <FaJava size={50} color="#E76F00" /> },
    { name: "Spring Boot", icon: <SiSpringboot size={50} color="#6DB33F" /> },
    { name: "MySQL", icon: <FaDatabase size={50} color="#00758F" /> },
    { name: "HTML", icon: <FaHtml5 size={50} color="#E34F26" /> },
    { name: "CSS", icon: <FaCss3Alt size={50} color="#1572B6" /> },
    { name: "Bootstrap", icon: <FaBootstrap size={50} color="#7952B3" /> },
  ];

  return (
    <section id="skills" className="bg-light">
      <div className="container">
        <h2 className="text-center mb-4">My Skills</h2>
        <div className="row fade-in" ref={ref}>
          {skills.map((skill, index) => (
            <div key={index} className="col-md-3 col-sm-6 mb-4">
              <div className="card h-100 shadow text-center py-4 border-0">
                <div className="mb-3">{skill.icon}</div>
                <h5 className="card-title fw-bold">{skill.name}</h5>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Skills;
