// Main JavaScript - Component Loader and Data Populator

// Load HTML components
async function loadComponent(componentId, componentPath) {
    try {
        const response = await fetch(componentPath);
        const html = await response.text();
        document.getElementById(componentId).innerHTML = html;
    } catch (error) {
        console.error(`Error loading component ${componentPath}:`, error);
    }
}

// Populate Technical Skills
function populateTechnicalSkills() {
    const container = document.getElementById('technical-skills-grid');
    if (container) {
        portfolioData.technicalSkills.forEach(skill => {
            const skillItem = document.createElement('div');
            skillItem.className = 'skill-item';
            skillItem.textContent = skill;
            container.appendChild(skillItem);
        });
    }
}

// Populate Core Skills
function populateCoreSkills() {
    const container = document.getElementById('core-skills-grid');
    if (container) {
        portfolioData.coreSkills.forEach(skill => {
            const skillItem = document.createElement('div');
            skillItem.className = 'skill-item';
            skillItem.textContent = skill;
            container.appendChild(skillItem);
        });
    }
}

// Populate Projects
function populateProjects() {
    const container = document.getElementById('projects-grid');
    if (container) {
        portfolioData.projects.forEach(project => {
            const projectCard = document.createElement('div');
            projectCard.className = 'project-card';
            projectCard.innerHTML = `
                <div class="project-title">${project.title}</div>
                <div class="project-subtitle">${project.subtitle}</div>
                <p>${project.description}</p>
            `;
            container.appendChild(projectCard);
        });
    }
}

// Populate Certifications
function populateCertifications() {
    const container = document.getElementById('certifications-grid');
    if (container) {
        portfolioData.certifications.forEach(cert => {
            const certBadge = document.createElement('div');
            certBadge.className = 'cert-badge';
            certBadge.textContent = cert;
            container.appendChild(certBadge);
        });
    }
}

// Populate Workshops
function populateWorkshops() {
    const container = document.getElementById('workshops-grid');
    if (container) {
        portfolioData.workshops.forEach(workshop => {
            const workshopBadge = document.createElement('div');
            workshopBadge.className = 'cert-badge';
            workshopBadge.textContent = workshop;
            container.appendChild(workshopBadge);
        });
    }
}

// Populate Languages
function populateLanguages() {
    const container = document.getElementById('languages-container');
    if (container) {
        portfolioData.languages.forEach(language => {
            const languageItem = document.createElement('div');
            languageItem.className = 'language-item';
            languageItem.innerHTML = `
                <div class="language-name">${language.name}</div>
                ${language.level ? `<div class="language-level">${language.level}</div>` : ''}
            `;
            container.appendChild(languageItem);
        });
    }
}

// Add hover effects
function addHoverEffects() {
    document.querySelectorAll('.skill-item, .project-card, .cert-badge').forEach(item => {
        item.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
}

// Initialize the portfolio
async function initPortfolio() {
    // Load all components
    await loadComponent('header-component', 'components/header.html');
    await loadComponent('profile-component', 'components/profile.html');
    await loadComponent('education-component', 'components/education.html');
    await loadComponent('technical-skills-component', 'components/technical-skills.html');
    await loadComponent('core-skills-component', 'components/core-skills.html');
    await loadComponent('projects-component', 'components/projects.html');
    await loadComponent('certifications-component', 'components/certifications.html');
    await loadComponent('workshops-component', 'components/workshops.html');
    await loadComponent('languages-component', 'components/languages.html');
    
    // Wait a bit for components to load, then populate data
    setTimeout(() => {
        populateTechnicalSkills();
        populateCoreSkills();
        populateProjects();
        populateCertifications();
        populateWorkshops();
        populateLanguages();
        addHoverEffects();
    }, 100);
}

// Run on page load
document.addEventListener('DOMContentLoaded', initPortfolio);
