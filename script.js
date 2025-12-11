// Toggle submenu
function toggleSubmenu(element) {
    const submenu = element.nextElementSibling;
    const chevron = element.querySelector('.chevron');
    
    submenu.classList.toggle('open');
    chevron.classList.toggle('rotate');
}

// Filter cards by module
function filterByModule(moduleCode) {
    const container = document.getElementById('cardsContainer');
    const modulo = modulosDAM1[moduleCode];
    
    if (!modulo) return;
    
    container.innerHTML = '';
    
    modulo.ras.forEach(ra => {
        const card = createCard(ra, modulo);
        container.appendChild(card);
    });
    
    document.getElementById('main-title').textContent = modulo.nombre;
}

// Show all sections
function showSection(section) {
    const container = document.getElementById('cardsContainer');
    container.innerHTML = '';
    
    // Show all modules
    Object.keys(modulosDAM1).forEach(moduleCode => {
        const modulo = modulosDAM1[moduleCode];
        modulo.ras.forEach(ra => {
            const card = createCard(ra, modulo);
            container.appendChild(card);
        });
    });
    
    document.getElementById('main-title').textContent = 'Todos los Módulos';
}

// Create card element
function createCard(ra, modulo) {
    const card = document.createElement('div');
    card.className = 'card';
    
    const badgeClass = ra.progreso === 100 ? 'badge-completed' : 
                      ra.progreso > 0 ? 'badge-progress' : 'badge-pending';
    const badgeText = ra.progreso === 100 ? 'Completado' : 
                     ra.progreso > 0 ? 'En Progreso' : 'Pendiente';
    
    card.innerHTML = `
        <div class="card-header">
            <div>
                <div class="card-module">${modulo.icon} ${modulo.nombre}</div>
                <h3 class="card-title">RA${ra.id}: ${ra.titulo}</h3>
            </div>
            <span class="card-badge ${badgeClass}">${badgeText}</span>
        </div>
        <p class="card-description">
            ${ra.descripcion}
        </p>
        <div class="card-meta">
            <span class="meta-item">📅 ${ra.fechaInicio} - ${ra.fechaFin}</span>
            ${ra.uf ? `<span class="meta-item">📚 ${ra.uf}</span>` : ''}
            ${ra.horas ? `<span class="meta-item">⏱️ ${ra.horas}h</span>` : ''}
        </div>
        <div class="card-resources">
            <a href="#" class="resource-link" onclick="addResource(event, '${modulo.nombre}', ${ra.id})">📄 Añadir apuntes</a>
            <a href="#" class="resource-link" onclick="addResource(event, '${modulo.nombre}', ${ra.id})">💾 Añadir código</a>
            <a href="#" class="resource-link" onclick="addResource(event, '${modulo.nombre}', ${ra.id})">🔗 Añadir link</a>
        </div>
        <div class="progress-container">
            <div class="progress-label">Progreso: ${ra.progreso}%</div>
            <div class="progress-bar">
                <div class="progress-fill" style="width: ${ra.progreso}%; background: ${modulo.color}"></div>
            </div>
        </div>
    `;
    
    return card;
}

// Add resource (placeholder function)
function addResource(event, moduleName, raId) {
    event.preventDefault();
    alert(`Función para añadir recursos al RA${raId} de ${moduleName}\n\nAquí podrás:\n- Subir archivos\n- Añadir enlaces\n- Adjuntar documentos`);
}

// Update progress (example function)
function updateProgress(moduleCode, raId, newProgress) {
    const modulo = modulosDAM1[moduleCode];
    if (modulo) {
        const ra = modulo.ras.find(r => r.id === raId);
        if (ra) {
            ra.progreso = newProgress;
            // Refresh the display
            filterByModule(moduleCode);
        }
    }
}

// Active menu link
document.addEventListener('DOMContentLoaded', function() {
    // Load all cards on page load
    showSection('todos');
    
    // Set up menu link active states
    document.querySelectorAll('.menu-link, .submenu-link').forEach(link => {
        link.addEventListener('click', function() {
            document.querySelectorAll('.menu-link').forEach(l => l.classList.remove('active'));
            if (this.classList.contains('menu-link')) {
                this.classList.add('active');
            }
        });
    });
});
