import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container">
      <div className="career-container">
        <h2>
          My Education <span>&</span>
          <br /> Achievements
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>B.Tech in Computer Science</h4>
                <h5>Amrita Vishwa Vidyapeetam, Bengaluru</h5>
              </div>
              <h3>2022 – 2026</h3>
            </div>
            <p>
              CGPA: 6.38. Building a strong foundation in software development, visualization, and AI systems. Passionate about solving real-world problems through innovative technology.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Higher Secondary Education</h4>
                <h5>NewVision Junior College, Khammam</h5>
              </div>
              <h3>2020 – 2022</h3>
            </div>
            <p>
              Board of Intermediate Education, Telangana. Graduated with an outstanding academic percentage of 88.8%.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Secondary Education</h4>
                <h5>Sri Chaitanya International High School, Khammam</h5>
              </div>
              <h3>2018 – 2020</h3>
            </div>
            <p>
              Board of Intermediate Education, Telangana. Achieved a perfect CGPA of 10.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Hackathon Achiever</h4>
                <h5>SIH & SLAC Hackathons</h5>
              </div>
              <h3>2023 – 24</h3>
            </div>
            <p>
              Qualified for the prestigious Smart India Hackathon (SIH) and SLAC Hackathon, demonstrating problem-solving skills and innovation through large-scale national coding competitions. Led and collaborated in tech events as Hackathon Team Lead.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
