import './Services.css';

const SERVICES = [
  {
    num: '01',
    title: 'Lead Generation',
    desc: 'Find potential customers and business opportunities through organic and data-based outreach across LinkedIn and other relevant channels.',
  },
  {
    num: '02',
    title: 'Customer Acquisition',
    desc: 'From finding potential customers to outreach, calling, follow-ups and converting enquiries into customers — we manage the complete acquisition process.',
  },
  {
    num: '03',
    title: 'Managed Calling Operations',
    desc: 'Get a dedicated, managed calling team for your business. We handle calling assignments, task distribution, performance tracking and work accountability.',
    note: 'Use cases: sales calling, real estate enquiries, loan recovery, customer communication.',
  },
  {
    num: '04',
    title: 'Customer Engagement',
    desc: 'Stay connected with your customers through calls, WhatsApp messages and other channels to manage enquiries, follow-ups and ongoing relationships.',
  },
  {
    num: '05',
    title: 'Market Research',
    desc: 'Understand your target market through customer surveys, product feedback, market research and consumer opinion studies.',
  },
  {
    num: '06',
    title: 'Idea Validation',
    desc: 'Have a business idea but unsure if people will pay for it? We help evaluate market demand, customer interest and payment potential before you invest.',
  },
  {
    num: '07',
    title: 'On-Ground Business Development',
    desc: 'Field visits, market surveys and direct business development support in selected locations.',
    note: 'Currently available in Patna and Delhi.',
  },
];

export default function Services() {
  return (
    <section className="services section" id="services">
      <div className="container">
        <div className="kicker">What We Do</div>
        <h2 className="services__heading">Our Services</h2>
        <p className="services__sub">
          Different business requirements, one reliable execution partner.
        </p>

        <div className="services__grid">
          {SERVICES.map(({ num, title, desc, note }) => (
            <article key={num} className="service-card">
              <span className="service-card__num">{num}</span>
              <h3 className="service-card__title">{title}</h3>
              <p className="service-card__desc">{desc}</p>
              {note && <p className="service-card__note">{note}</p>}
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
