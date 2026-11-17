import './WhyUs.css';

const POINTS = [
  'Access execution support for different business requirements.',
  'Avoid managing multiple independent service providers.',
  'Get organised task distribution and work tracking.',
  'Have a clear point of contact for project coordination.',
  'Focus more on running and growing your business.',
];

export default function WhyUs() {
  return (
    <section className="why-us section" id="why-us">
      <div className="container why-us__inner">
        <div className="why-us__text">
          <div className="kicker">Why Growth X Factor</div>
          <h2 className="why-us__heading">
            You Don't Need to Build Every Team Yourself.
          </h2>
          <p className="why-us__body">
            Hiring people is one part of running a business. Finding reliable people,
            managing them, tracking their work and ensuring delivery is another challenge
            entirely.
          </p>
          <p className="why-us__body">
            Growth X Factor aims to make this easier.
          </p>

          <ul className="why-us__list">
            {POINTS.map((pt) => (
              <li key={pt} className="why-us__item">
                <span className="why-us__check" aria-hidden="true">
                  <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                    <path d="M2.5 7L5.5 10L11.5 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
                {pt}
              </li>
            ))}
          </ul>
        </div>

        <div className="why-us__callout">
          <blockquote className="why-us__quote">
            "We don't just take assignments. We take responsibility for the work we agree to deliver."
          </blockquote>
          <p className="why-us__quote-attr">— Growth X Factor</p>
        </div>
      </div>
    </section>
  );
}
