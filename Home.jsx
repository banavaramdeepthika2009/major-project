import Hero from "../components/Hero";
import Stats from "../components/Stats";
import ServiceCard from "../components/ServiceCard";

function Home() {
  return (
    <>

      <Hero />

      <section className="services">

        <h2>Our Services</h2>

        <div className="cards">

          <ServiceCard
            title="Web Development"
            description="Responsive and modern websites for businesses."
          />

          <ServiceCard
            title="Mobile App Development"
            description="Android and iOS applications with premium UI."
          />

          <ServiceCard
            title="Cloud Solutions"
            description="Secure cloud deployment and hosting services."
          />

          <ServiceCard
            title="Digital Marketing"
            description="SEO, Social Media Marketing and Branding."
          />

        </div>

      </section>

      <Stats />

      <section className="portfolio">

        <h2>Featured Portfolio</h2>

        <div className="cards">

          <div className="card">
            <h3>E-Commerce Website</h3>
            <p>Complete online shopping solution.</p>
          </div>

          <div className="card">
            <h3>Hospital Management</h3>
            <p>Healthcare automation platform.</p>
          </div>

          <div className="card">
            <h3>School ERP</h3>
            <p>Student and faculty management system.</p>
          </div>

        </div>

      </section>

      <section className="testimonial">

        <h2>Client Testimonials</h2>

        <div className="cards">

          <div className="card">
            ⭐⭐⭐⭐⭐
            <p>Excellent service and timely delivery.</p>
            <h4>Rahul Sharma</h4>
          </div>

          <div className="card">
            ⭐⭐⭐⭐⭐
            <p>Professional team with amazing support.</p>
            <h4>Priya Reddy</h4>
          </div>

          <div className="card">
            ⭐⭐⭐⭐⭐
            <p>Highly recommended for startups.</p>
            <h4>Arjun Kumar</h4>
          </div>

        </div>

      </section>

      <section className="cta">

        <h2>Let's Build Your Next Project</h2>

        <button className="btn">
          Contact Us
        </button>

      </section>

    </>
  );
}

export default Home;