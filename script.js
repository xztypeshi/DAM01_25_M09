// Toggle submenu
function toggleSubmenu(element) {
    const submenu = element.nextElementSibling;
    const chevron = element.querySelector('.chevron');
    
    submenu.classList.toggle('open');
    chevron.classList.toggle('rotate');
}

// Filter cards by topic
function filterByTopic(topic) {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        if (card.dataset.topic === topic) {
            card.style.display = 'block';
        } else {
            card.style.display = 'none';
        }
    });

    updateHeader(topic);
}

// Show all sections
function showSection(section) {
    const cards = document.querySelectorAll('.card');
    
    cards.forEach(card => {
        card.style.display = 'block';
    });

    updateHeader('todos');
}

// Update header title
function updateHeader(section) {
    const header = document.querySelector('.header h2');
    const titles = {
        'todos': 'Todos los Módulos',
        'prog-basica': 'Fundamentos de Programación',
        'poo': 'Programación Orientada a Objetos',
        'estructuras': 'Estructuras de Datos',
        'sql': 'SQL',
        'diseno-bd': 'Diseño de Bases de Datos',
        'consultas': 'Consultas Avanzadas',
        'html-css': 'HTML y CSS',
        'xml': 'XML',
        'json': 'JSON',
        'git': 'Git y GitHub',
        'ide': 'Entornos de Desarrollo',
        'testing': 'Testing',
        'hardware': 'Hardware',
        'so': 'Sistemas Operativos',
        'redes': 'Redes'
    };

    header.textContent = titles[section] || 'Todos los Módulos';
}

// Active menu link
document.querySelectorAll('.menu-link, .submenu-link').forEach(link => {
    link.addEventListener('click', function() {
        document.querySelectorAll('.menu-link').forEach(l => l.classList.remove('active'));
        if (this.classList.contains('menu-link')) {
            this.classList.add('active');
        }
    });
});
