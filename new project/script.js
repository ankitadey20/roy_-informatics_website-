const techData = {
  cloud: {
    title: 'Cloud & Devops',
    desc: 'Both cloud and DevOps engineers are essential components of contemporary infrastructure management.',
    logos: [
      { name: 'AWS', img: 'aws.png' },
      { name: 'Google Cloud', img: 'gcp.png' },
      { name: 'Docker', img: 'docker.png' },
      { name: 'Kubernetes', img: 'k8s.png' },
      { name: 'Jenkins', img: 'jenkins.png' },
      { name: 'Azure', img: 'azure.png' }
    ]
  },
  frontend: {
    title: 'Frontend',
    desc: 'We use front-end technologies like HTML, CSS, and JS for responsive designs.',
    logos: [
      { name: 'Angular', img: 'angular.png' },
      { name: 'React', img: 'react.png' },
      { name: 'Vue JS', img: 'vue.png' },
      { name: 'Express', img: 'express.png' },
      { name: 'Knockout', img: 'knockout.png' },
      { name: 'Javascript', img: 'js.png' }
    ]
  },
  backend: {
    title: 'Backend',
    desc: 'We strengthen the app landscape using robust, scalable, and high-performing backend development services.',
    logos: [
      { name: '.Net', img: 'dotnet.png' },
      { name: 'Java', img: 'java.png' },
      { name: 'Node JS', img: 'node.png' },
      { name: 'PHP', img: 'php.png' },
      { name: 'Python', img: 'python.png' },
      { name: 'Ruby', img: 'ruby.png' }
    ]
  },
  mobile: {
    title: 'Mobile',
    desc: 'We use key technologies to create expressive and feature-rich native iOS and Android applications.',
    logos: [
      { name: 'Android', img: 'android.png' },
      { name: 'ios', img: 'ios.png' },
      { name: 'Flutter', img: 'flutter.png' },
      { name: 'Xamarin', img: 'xamarin.png' },
      { name: 'React Native', img: 'rn.png' },
      { name: 'Ionic', img: 'ionic.png' }
    ]
  },
  microsoft: {
    title: 'Microsoft',
    desc: 'We utilize the Power Platform and SQL Server for enterprise-level automation and business intelligence.',
    logos: [
      { name: 'Sharepoint', img: 'sharepoint.png' },
      { name: 'Powerapps', img: 'powerapps.png' },
      { name: 'Power Automate', img: 'automate.png' },
      { name: 'Office 365', img: 'o365.png' },
      { name: 'Teams', img: 'teams.png' },
      { name: 'Power BI', img: 'pbi.png' }
    ]
  },
  database: {
    title: 'Database',
    desc: 'We provide fully managed, scalable database solutions for relational and NoSQL application needs.',
    logos: [
      { name: 'MsSQL', img: 'mssql.png' },
      { name: 'PostgreSQL', img: 'postgres.png' },
      { name: 'MySQL', img: 'mysql.png' },
      { name: 'Mongo DB', img: 'mongo.png' },
      { name: 'Cassandra', img: 'cassandra.png' },
      { name: 'Oracle', img: 'oracle.png' }
    ]
  },
  testing: {
    title: 'Testing',
    desc: 'We test web applications on multiple browsers and platforms using automation frameworks like Selenium.',
    logos: [
      { name: 'Katalon', img: 'katalon.png' },
      { name: 'Selenium', img: 'selenium.png' },
      { name: 'Apache JMeter', img: 'jmeter.png' },
      { name: 'Jira', img: 'jira.png' },
      { name: 'Postman', img: 'postman.png' },
      { name: 'BrowserStack', img: 'bs.png' }
    ]
  }
};

function showTech(category) {
  const data = techData[category];
  const container = document.getElementById('tech-content');

  if (!data || !container) return;

  const logosHtml = data.logos.map((logo) =>
    '<div class="logo-card"><img src="' + logo.img + '" width="50" alt="' + logo.name + '"><p>' + logo.name + '</p></div>'
  ).join('');

  container.innerHTML = `
    <div class="tech-info">
      <h3>${data.title}</h3>
      <p>${data.desc}</p>
    </div>
    <div class="logo-grid">
      ${logosHtml}
    </div>
  `;

  document.querySelectorAll('.tab-btn').forEach((btn) => {
    btn.classList.toggle('active', btn.getAttribute('onclick').includes("'" + category + "'"));
  });
}

document.addEventListener('DOMContentLoaded', () => {
  const navbar = document.querySelector('.navbar');
  const menuToggle = document.createElement('button');
  menuToggle.className = 'menu-toggle';
  menuToggle.type = 'button';
  menuToggle.setAttribute('aria-label', 'Toggle navigation');
  menuToggle.innerHTML = '☰';

  if (navbar && !navbar.querySelector('.menu-toggle')) {
    navbar.appendChild(menuToggle);
  }

  if (menuToggle && navbar) {
    menuToggle.addEventListener('click', () => {
      const isOpen = navbar.classList.toggle('is-open');
      menuToggle.setAttribute('aria-expanded', String(isOpen));
    });
  }

  window.addEventListener('resize', () => {
    if (window.innerWidth > 767 && navbar) {
      navbar.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    }
  });

  const slider = document.getElementById('slider');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');

  if (slider && nextBtn && prevBtn) {
    const scrollStep = 370;
    nextBtn.addEventListener('click', () => slider.scrollBy({ left: scrollStep, behavior: 'smooth' }));
    prevBtn.addEventListener('click', () => slider.scrollBy({ left: -scrollStep, behavior: 'smooth' }));
  }

  const testimonialSlider = document.getElementById('testimonialSlider');
  if (testimonialSlider) {
    const cardWidth = 420;
    const autoSlide = () => {
      testimonialSlider.scrollBy({ left: cardWidth, behavior: 'smooth' });
      if (testimonialSlider.scrollLeft >= testimonialSlider.scrollWidth - testimonialSlider.clientWidth - 50) {
        testimonialSlider.scrollTo({ left: 0, behavior: 'smooth' });
      }
    };

    let slideInterval = setInterval(autoSlide, 2000);
    testimonialSlider.addEventListener('mouseenter', () => clearInterval(slideInterval));
    testimonialSlider.addEventListener('mouseleave', () => {
      slideInterval = setInterval(autoSlide, 2000);
    });
  }

  showTech('cloud');
});
