const STEPS = [
  { num: 'VAYLA Boost', title: <>A fan joins <em>VAYLA Boost.</em></>, body: 'VAYLA Boost is a participation feature for supporting content, creators and events. The v4.0 draft describes a proposed 1.5% fee payable in VAYLA, subject to approved terms and legal review.' },
  { num: 'VAYLA Discovery', title: <>Fans <em>discover</em> new artists.</>, body: 'Eligible creators submit work for community listening, feedback and discovery under campaign rules.' },
  { num: 'Create & Earn', title: <>Creators <em>submit</em> work.</>, body: 'Create & Earn uses campaigns, submissions and community voting to give users and artists a way to participate in content creation.' },
  { num: 'Participation & rewards', title: <>Participation creates <em>records.</em></>, body: 'Rewards, NFTs and membership benefits are described as platform participation features. They are not guaranteed returns, equity, dividends or debt claims.' },
];

export function Mechanism() {
  return (
    <section className="section" id="mechanism">
      <div className="wrap">
        <div className="section-head reveal">
          <span className="section-eyebrow">Participation loops</span>
          <h2 className="section-title">How the <em>Arena</em> works.</h2>
          <p className="section-deck">The v4.0 draft describes fan support, creator discovery and campaign participation.</p>
        </div>
        <div className="grid md:grid-cols-2 gap-4 reveal">
          {STEPS.map(step => <article key={step.num} className="card p-6"><div className="num">{step.num}</div><h3 className="display text-2xl mt-4">{step.title}</h3><p className="text-ink-2 mt-3 leading-relaxed">{step.body}</p></article>)}
        </div>
      </div>
    </section>
  );
}
