function Portfolio() {
  return (
    <section className="portfolio-page">

      <h1>Our Portfolio</h1>

      <div className="cards">

        <div className="card">
          <img src="https://via.placeholder.com/350x200" alt="Project"/>
          <h3>E-Commerce Website</h3>
          <p>Developed a responsive online shopping platform.</p>
        </div>

        <div className="card">
          <img src="https://via.placeholder.com/350x200" alt="Project"/>
          <h3>Hospital Management</h3>
          <p>Complete healthcare management software.</p>
        </div>

        <div className="card">
          <img src="https://via.placeholder.com/350x200" alt="Project"/>
          <h3>School ERP</h3>
          <p>Student, faculty and examination management system.</p>
        </div>

      </div>

    </section>
  );
}

export default Portfolio;