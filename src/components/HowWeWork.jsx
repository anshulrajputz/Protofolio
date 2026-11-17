import './HowWeWork.css';

const STEPS = [
  {
    num: '01',
    title: 'Understand Your Requirement',
    desc: 'We understand your business needs, objectives and expected outcomes before anything else.',
  },
  {
    num: '02',
    title: 'Plan & Assign',
    desc: 'We define the scope of work and assign suitable team members for the requirement.',
  },
  {
    num: '03',
    title: 'Execute & Track',
    desc: 'Work is distributed, monitored and tracked through our operating process for accountability.',
  },
  {
    num: '04',
    title: 'Deliver',
    desc: 'We review progress and deliver the agreed work with clear communication throughout.',
  },
];

export default function HowWeWork() {
  return (
    <section className="how section" id="how-we-work">
      <div className="container">
        <div className="kicker">Our Process</div>
        <h2 className="how__heading">How We Work</h2>
        <p className="how__sub">A straightforward process from requirement to delivery.</p>

        <div className="how__steps">
          {STEPS.map(({ num, title, desc }, i) => (
            <div key={num} className="how__step">
              <div className="how__step-num">{num}</div>
              {i < STEPS.length - 1 && <div className="how__step-line" aria-hidden="true" />}
              <div className="how__step-content">
                <h3 className="how__step-title">{title}</h3>
                <p className="how__step-desc">{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
