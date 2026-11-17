import './About.css';

export default function About() {
  return (
    <section className="about section" id="about">
      <div className="container about__inner">
        <div className="about__left">
          <div className="kicker">About Us</div>
          <h2 className="about__heading">
            A Business Development &amp; Execution Partner.
          </h2>
        </div>

        <div className="about__right">
          <p className="about__body">
            Growth X Factor works with solo founders, startups, small businesses and
            growing companies that need reliable support to execute their business
            requirements.
          </p>
          <p className="about__body">
            Our focus is to bring different business development and execution services
            together under one roof — so you don't need to coordinate across multiple
            providers for every task.
          </p>
          <p className="about__body">
            Whether you need help finding customers, managing calling operations,
            understanding your market or validating a new idea, we aim to provide the
            right execution support for your requirements.
          </p>

          <div className="about__approach">
            <span className="about__approach-label">Our Approach</span>
            <p className="about__approach-text">
              Understand the requirement. Take responsibility. Focus on delivery.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
