/* ===================================================
   DEVLOGIC INFOTECH - GLOBAL SCRIPT
   Works for ALL pages
=================================================== */

document.addEventListener("DOMContentLoaded", () => {

  /* =================================
     ACTIVE NAVBAR LINK
  ================================= */

  const links = document.querySelectorAll(".nav-link");

  links.forEach(link => {
    if (link.href === window.location.href) {
      link.classList.add("active");
    }
  });



  /* =================================
     SMOOTH SCROLL (buttons)
  ================================= */

  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });



  /* =================================
     COUNTER ANIMATION (Home page)
  ================================= */

  const counters = document.querySelectorAll(".counter");

  counters.forEach(counter => {

    const update = () => {
      const target = +counter.dataset.target;
      const current = +counter.innerText;

      const increment = Math.ceil(target / 80);

      if (current < target) {
        counter.innerText = current + increment;
        setTimeout(update, 20);
      } else {
        counter.innerText = target + "+";
      }
    };

    update();
  });



  /* =================================
     SERVICES PAGE (Dynamic Cards)
  ================================= */

  const serviceContainer = document.getElementById("serviceContainer");

  if (serviceContainer) {

    const services = [
      "Web Development",
      "Mobile App Development",
      "Cloud Solutions",
      "AI & Machine Learning",
      "DevOps & Automation",
      "IT Consulting"
    ];

    services.forEach(service => {
      serviceContainer.innerHTML += `
        <div class="col-md-4">
          <div class="card p-4 text-center shadow h-100">
            <h5>${service}</h5>
            <p>Professional ${service} solutions for enterprises.</p>
          </div>
        </div>
      `;
    });
  }



  /* =================================
     EXPERTISE PAGE
  ================================= */

  const expertiseContainer = document.getElementById("expertiseContainer");

  if (expertiseContainer) {

    const skills = [
      "Java & Spring Boot",
      "React & Angular",
      "NodeJS",
      "AWS Cloud",
      "Docker & Kubernetes",
      "Cyber Security"
    ];

    skills.forEach(skill => {
      expertiseContainer.innerHTML += `
        <div class="col-md-4">
          <div class="card p-4 text-center shadow">
            <h5>${skill}</h5>
          </div>
        </div>
      `;
    });
  }



  /* =================================
     TEAM PAGE
  ================================= */

  const teamContainer = document.getElementById("teamContainer");

  if (teamContainer) {

    const team = [
      "CEO",
      "CTO",
      "HR Manager",
      "Project Manager",
      "Senior Developer",
      "QA Lead"
    ];

    team.forEach(member => {
      teamContainer.innerHTML += `
        <div class="col-md-4">
          <div class="card text-center p-4 shadow">
            <img src="img/logo.png" width="70" class="mb-3 rounded-circle">
            <h5>${member}</h5>
          </div>
        </div>
      `;
    });
  }



  /* =================================
     PARTNERS PAGE
  ================================= */

  const partnersContainer = document.getElementById("partnersContainer");

  if (partnersContainer) {

    const partners = [
      "AWS",
      "Microsoft Azure",
      "Google Cloud",
      "Oracle",
      "SAP",
      "Salesforce"
    ];

    partners.forEach(p => {
      partnersContainer.innerHTML += `
        <div class="col-md-4">
          <div class="card text-center p-4 shadow">
            <h5>${p}</h5>
          </div>
        </div>
      `;
    });
  }



  /* =================================
     CONTACT FORM VALIDATION
  ================================= */

  const form = document.getElementById("contactForm");

  if (form) {

    form.addEventListener("submit", e => {

      e.preventDefault();

      const inputs = form.querySelectorAll("input, textarea");

      for (let input of inputs) {
        if (!input.value.trim()) {
          alert("Please fill all fields");
          return;
        }
      }

      alert("Message sent successfully!");
      form.reset();
    });
  }

});