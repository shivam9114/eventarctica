export default function MainFeatures() {
  return (
    <section className="features-split">

      {/* TOP ROW */}
      <div className="features-row">
        {/* Image */}
        <div className="features-img">
          <img src="https://img.freepik.com/premium-photo/business-people-meeting-eating-discussion-cuisine-party-concept_53876-36097.jpg?w=2000" alt="Team discussion" />
        </div>

        {/* Content */}
        <div className="features-content">
          <h2>The Main Features</h2>

          <div className="feature-items">
            <div className="feature-item">
              <div className="feature-icon">📱</div>
              <div>
                <h4>Secure Support</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                  sed do eiusmod tempor.
                </p>
              </div>
            </div>

            <div className="feature-item">
              <div className="feature-icon">📂</div>
              <div>
                <h4>Adaptability</h4>
                <p>
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit,
                  sed do eiusmod tempor.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* BOTTOM ROW */}
      <div className="features-row reverse">
        {/* Content */}
        <div className="features-content alt">
          <h2>Get Your Time Back</h2>

          <ul className="feature-list">
            <li>There is no limit on how much you dedicate.</li>
            <li>I will learn the skills that are required for your business.</li>
            <li>Prior to doing work we get updates.</li>
          </ul>
        </div>

        {/* Image */}
        <div className="features-img">
          <img src="https://img.freepik.com/premium-photo/javanese-wedding-dress-wedding-ceremony-wedding-arch-wedding-moment-wedding-food_543567-2316.jpg?w=2000" alt="Work desk" />
        </div>
      </div>

    </section>
  );
}
