import "./styles/Career.css";

const Career = () => {
  return (
    <div className="career-section section-container" id="career">
      <div className="career-container">
        <h2>
          My career <span>&</span>
          <br /> experience
        </h2>
        <div className="career-info">
          <div className="career-timeline">
            <div className="career-dot"></div>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Senior Analyst (Gen AI)</h4>
                <h5>Accenture</h5>
              </div>
              <h3>Sept 2025–Present</h3>
            </div>
            <p>
              Architecting enterprise Generative AI platforms for banking clients; designing agentic workflows using LangChain, LangGraph, AutoGen, and n8n.
            </p>
          </div>
          <div className="career-info-box">
            <div className="career-info-in">
              <div className="career-role">
                <h4>Engineering Analyst</h4>
                <h5>Accenture</h5>
              </div>
              <h3>Oct 2023–Sept 2025</h3>
            </div>
            <p>
              Designed and developed backend services using Node.js, NestJS, and Python. Implemented RAG and CRAG pipelines integrating vector databases and LLMs.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Career;
