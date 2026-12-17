export function SellerAbout({ owner, reviewsCount = 0 }) {
  if (!owner) return null

  const {
    fullName,
    imgUrl,
    level,
    rate,
    isAgency,
    vettedFor,
    employees,
    memberSince = 'Jav 2024',
    loc,
    avgResponseTime = 1,
    languages = ['english'],
    about = 'As a Fiverr Top Rated and Vetted Pro software agency, Eazisols builds custom web and mobile applications for startups and businesses worldwide. Our expertise includes SaaS platforms, MVPs, CRM and ERP systems, AI agents, automation, API integrations and Odoo solutions. Our in house developers, tech leads, project managers and QA specialists handle planning through launch, with free project scoping, weekly demos and ongoing support. Message us your requirements to discuss your project and get a clear, honest estimate.',
    clients = [],
  } = owner

  return (
    <section className="seller-about">
      <h2>About this {isAgency ? 'agency' : 'seller'}</h2>

      <header className="seller-head">
        <img className="seller-logo" src={imgUrl} alt={fullName} />

        <div className="seller-main">
          <div className="seller-name">
            <h3>{fullName}</h3>
            {vettedFor.length > 0 && (
              <span className="badge badge-pro">Vetted For</span>
            )}
          </div>

          <p className="seller-meta">
            {isAgency && <span>Agency</span>}
            {employees && <span>{employees} employees</span>}
          </p>

          <p className="seller-rating">
            <span className="star">★</span> {rate}
            <span className="count">({reviewsCount})</span>
            {level === 'top rated' && (
              <span className="badge badge-top">Top Rated</span>
            )}
          </p>
        </div>
      </header>

      <button type="button" className="contact-btn">
        Contact us
      </button>

      <div className="seller-card">
        {vettedFor.length > 0 && (
          <div className="seller-vetted">
            <p>
              {fullName} has been hand-picked by a dedicated team for their
              skills and expertise.
            </p>
            <h4>Vetted for</h4>
            <ul>
              {vettedFor.map((item) => (
                <li key={item}>✓ {item}</li>
              ))}
            </ul>
          </div>
        )}

        <dl className="seller-facts">
          {loc && (
            <div>
              <dt>From</dt>
              <dd>{loc}</dd>
            </div>
          )}
          {memberSince && (
            <div>
              <dt>Member since</dt>
              <dd>{memberSince}</dd>
            </div>
          )}
          {avgResponseTime && (
            <div>
              <dt>Avg. response time</dt>
              <dd>{avgResponseTime} hour</dd>
            </div>
          )}
          {languages.length > 0 && (
            <div>
              <dt>Languages</dt>
              <dd>{languages.join(', ')}</dd>
            </div>
          )}
        </dl>

        {about && <p className="seller-bio">{about}</p>}

        {clients.length > 0 && (
          <div className="seller-clients">
            <h4>Among our clients</h4>
            <ul>
              {clients.map((client) => (
                <li key={client.name}>
                  <img src={client.imgUrl} alt="" />
                  <div>
                    <p className="client-name">{client.name}</p>
                    <p className="client-field">{client.field}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </section>
  )
}
