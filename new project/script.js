const techData = {
    cloud: { 
        title: "Cloud & Devops", 
        desc: "Both cloud and DevOps engineers are essential components of contemporary infrastructure management.", 
        logos: [
            {name: "AWS", img: "aws.png"}, {name: "Google Cloud", img: "gcp.png"}, {name: "Docker", img: "docker.png"}, 
            {name: "Kubernetes", img: "k8s.png"}, {name: "Jenkins", img: "jenkins.png"}, {name: "Azure", img: "azure.png"}
        ] 
    },
    frontend: { 
        title: "Frontend", 
        desc: "We use front-end technologies like HTML, CSS, and JS for responsive designs.", 
        logos: [
            {name: "Angular", img: "angular.png"}, {name: "React", img: "react.png"}, {name: "Vue JS", img: "vue.png"}, 
            {name: "Express", img: "express.png"}, {name: "Knockout", img: "knockout.png"}, {name: "Javascript", img: "js.png"}
        ] 
    },
    backend: { 
        title: "Backend", 
        desc: "We strengthen the app landscape using robust, scalable, and high-performing backend development services.", 
        logos: [
            {name: ".Net", img: "dotnet.png"}, {name: "Java", img: "java.png"}, {name: "Node JS", img: "node.png"}, 
            {name: "PHP", img: "php.png"}, {name: "Python", img: "python.png"}, {name: "Ruby", img: "ruby.png"}
        ] 
    },
    mobile: { 
        title: "Mobile", 
        desc: "We use key technologies to create expressive and feature-rich native iOS and Android applications.", 
        logos: [
            {name: "Android", img: "android.png"}, {name: "ios", img: "ios.png"}, {name: "Flutter", img: "flutter.png"}, 
            {name: "Xamarin", img: "xamarin.png"}, {name: "React Native", img: "rn.png"}, {name: "Ionic", img: "ionic.png"}
        ] 
    },
    microsoft: { 
        title: "Microsoft", 
        desc: "We utilize the Power Platform and SQL Server for enterprise-level automation and business intelligence.", 
        logos: [
            {name: "Sharepoint", img: "sharepoint.png"}, {name: "Powerapps", img: "powerapps.png"}, {name: "Power Automate", img: "automate.png"}, 
            {name: "Office 365", img: "o365.png"}, {name: "Teams", img: "teams.png"}, {name: "Power BI", img: "pbi.png"}
        ] 
    },
    database: { 
        title: "Database", 
        desc: "We provide fully managed, scalable database solutions for relational and NoSQL application needs.", 
        logos: [
            {name: "MsSQL", img: "mssql.png"}, {name: "PostgreSQL", img: "postgres.png"}, {name: "MySQL", img: "mysql.png"}, 
            {name: "Mongo DB", img: "mongo.png"}, {name: "Cassandra", img: "cassandra.png"}, {name: "Oracle", img: "oracle.png"}
        ] 
    },
    testing: { 
        title: "Testing", 
        desc: "We test web applications on multiple browsers and platforms using automation frameworks like Selenium.", 
        logos: [
            {name: "Katalon", img: "katalon.png"}, {name: "Selenium", img: "selenium.png"}, {name: "Apache JMeter", img: "jmeter.png"}, 
            {name: "Jira", img: "jira.png"}, {name: "Postman", img: "postman.png"}, {name: "BrowserStack", img: "bs.png"}
        ] 
    }
};

function showTech(category) {
    const data = techData[category];
    const container = document.getElementById('tech-content');
    
    if (!data) return;

    // Use string concatenation for the map to avoid nested backtick errors
    const logosHtml = data.logos.map(l => 
        '<div class="logo-card"><img src="' + l.img + '" width="50" alt="' + l.name + '"><p>' + l.name + '</p></div>'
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
    
    // Update active button state
    document.querySelectorAll('.tab-btn').forEach(btn => {
        btn.classList.toggle('active', btn.getAttribute('onclick').includes("'" + category + "'"));
    });
}


//page 13
// Ensure content loads on startup
window.onload = () => showTech('cloud');

document.addEventListener('DOMContentLoaded', () => {
  const slider = document.getElementById('slider');
  const prevBtn = document.getElementById('prevBtn');
  const nextBtn = document.getElementById('nextBtn');
  
  // Set this to your card width (350px) + gap (20px)
  const scrollStep = 370; 

  if (slider && nextBtn && prevBtn) {
    nextBtn.addEventListener('click', () => {
      slider.scrollBy({ left: scrollStep, behavior: 'smooth' });
    });

    prevBtn.addEventListener('click', () => {
      slider.scrollBy({ left: -scrollStep, behavior: 'smooth' });
    });
  } else {
    console.error("Slider elements not found. Check your HTML IDs!");
  }
});


  const slider = document.getElementById('testimonialSlider');
  const cardWidth = 420;

  function autoSlide() {
    if (slider) {
      slider.scrollBy({ left: cardWidth, behavior: 'smooth' });

      if (slider.scrollLeft >= (slider.scrollWidth - slider.clientWidth - 50)) {
        slider.scrollTo({ left: 0, behavior: 'smooth' });
      }
    }
  }

  let slideInterval = setInterval(autoSlide, 2000);

  if (slider) {
    slider.addEventListener('mouseenter', () => clearInterval(slideInterval));
    slider.addEventListener('mouseleave', () => {
      slideInterval = setInterval(autoSlide, 2000);
    });
  }
