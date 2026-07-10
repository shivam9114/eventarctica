export default function CorporateDifferenceSection() {
  return (
    // <section className="corp-diff">
    
    <section className="corp-diff" id="about">
      <div className="corp-grid">
        {/* LEFT CONTENT */}
        <div className="corp-text">
          <h2>About Eventarctica <br></br>
            <span>Experience in Events</span>
          </h2>

       <p> Lorem ipsum dolor sit amet consectetur, adipisicing elit. Provident odit amet reprehenderit, eum labore in rem quia adipisci nulla autem consequuntur quae, quod a sit quis veritatis obcaecati ea nesciunt.
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Eum quasi aspernatur delectus doloribus blanditiis maxime possimus ratione atque similique repellat, nihil officiis sequi, modi, perferendis quam quia iusto corrupti assumenda?
       </p>

          <button className="welcome-btn">Get a Free Quote</button>
        </div>

        {/* RIGHT IMAGE */} 
        <div className="corp-image">
          <img
            // src="https://craftworldevents.com/wp-content/uploads/2025/03/corporate-event-management-company-delhi.png"
            // src="/src/assets/gaigen.png"
            src="https://img.freepik.com/premium-photo/virtual-event-concert-being-live-streamed-global-audience_1247965-24984.jpg?w=2000"


                        // src="https://img.freepik.com/free-photo/closeup-dj-working-colorful-lights-studio-with-blurry_181624-15842.jpg?t=st=1768156810~exp=1768160410~hmac=862b80fa6bd497ca66ca42c97bfde87200dc6222fc22ad17807b61f4e095907f&w=2000"




            



            alt="Corporate Events"
          />
        </div>
      </div>

      {/* STYLES */}
      <style>{`
        .corp-diff {
          padding: 90px 6%;
          background: #ffffff;
        }

        .corp-grid {
          display: grid;
          grid-template-columns: 1.1fr 1fr;
          gap: 60px;
          align-items: center;
        }

        /* LEFT */
        .corp-text h2 {
          font-size: 38px;
          margin-bottom: 24px;
          color: #111;
        }

          .corp-text h2 span {
            color: #ff7800;
          }

        .corp-text p {
          font-size: 16px;
          line-height: 1.7;
          color: #333;
        }
          .welcome-btn {
  background: #2f47ff;
  color: #fff;
  border: none;
  padding: 14px 36px;
  border-radius: 999px;
  font-size: 15px;
  cursor: pointer;
}

.welcome-btn:hover {
  background: #ff7800;
  color : #ffffffff;
  transition: background 0.6s ease;
}

        .corp-text ul {
          padding-left: 18px;
          margin-bottom: 32px;
        }

        .corp-text li {
          margin-bottom: 14px;
          font-size: 16px;
          line-height: 1.6;
          color: #333;
        }

        .corp-text strong {
          font-weight: 600;
        }


      

        /* RIGHT IMAGE */
        .corp-image img {
          width: 100%;
          max-width: 520px;
          border-radius: 12px;
          display: block;
        }

        /* RESPONSIVE */
        @media (max-width: 900px) {
          .corp-grid {
            grid-template-columns: 1fr;
          }

          .corp-image img {
            max-width: 100%;
          }
        }
      `}</style>
    </section>
  );
}
