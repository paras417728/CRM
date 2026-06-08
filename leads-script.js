document.addEventListener('DOMContentLoaded', () => {
    // 1. Dummy Leads Data
    const leads = [
        { id: 'LD-4501', name: 'James Wilson', company: 'Apex solutions', status: 'new', priority: 'high', value: '$12,500', date: '2026-05-12' },
        { id: 'LD-4502', name: 'Sophia Miller', company: 'Nova Tech', status: 'new', priority: 'medium', value: '$8,200', date: '2026-05-13' },
        { id: 'LD-4503', name: 'Liam Brown', company: 'Quantum Lab', status: 'contacted', priority: 'high', value: '$25,000', date: '2026-05-10' },
        { id: 'LD-4504', name: 'Emma Davis', company: 'Cloud Nine', status: 'contacted', priority: 'low', value: '$4,500', date: '2026-05-11' },
        { id: 'LD-4505', name: 'Noah Garcia', company: 'Starlight Inc', status: 'interested', priority: 'medium', value: '$15,000', date: '2026-05-08' },
        { id: 'LD-4506', name: 'Olivia Martin', company: 'Blue Wave', status: 'negotiation', priority: 'high', value: '$45,000', date: '2026-05-05' }
    ];

    // 2. Populate Kanban Board
    function renderKanban() {
        const columns = {
            'new': document.getElementById('new-leads'),
            'contacted': document.getElementById('contacted-leads'),
            'interested': document.getElementById('interested-leads'),
            'negotiation': document.getElementById('negotiation-leads')
        };

        // Clear columns
        Object.values(columns).forEach(col => col.innerHTML = '');

        leads.forEach(lead => {
            const card = document.createElement('div');
            card.className = 'lead-card';
            card.draggable = true;
            card.dataset.id = lead.id;
            card.innerHTML = `
                <div class="lead-card-header">
                    <span class="priority-badge priority-${lead.priority}">${lead.priority}</span>
                    <button class="action-btn"><i class="fas fa-ellipsis-v"></i></button>
                </div>
                <h4>${lead.name}</h4>
                <p>${lead.company}</p>
                <div class="lead-card-footer">
                    <span class="expected-value">${lead.value}</span>
                    <img src="https://ui-avatars.com/api/?name=Alex&background=3b82f6" class="assigned-small">
                </div>
            `;

            card.addEventListener('dragstart', () => card.classList.add('dragging'));
            card.addEventListener('dragend', () => card.classList.remove('dragging'));
            
            // View Detail on Click
            card.addEventListener('click', () => showLeadDetails(lead));

            if (columns[lead.status]) {
                columns[lead.status].appendChild(card);
            }
        });

        updateColumnCounts();
    }

    function updateColumnCounts() {
        document.querySelectorAll('.kanban-column').forEach(col => {
            const status = col.dataset.status;
            const count = leads.filter(l => l.status === status).length;
            col.querySelector('.count').textContent = count;
        });
    }

    // 3. Drag and Drop Logic
    document.querySelectorAll('.kanban-cards').forEach(zone => {
        zone.addEventListener('dragover', (e) => {
            e.preventDefault();
            zone.classList.add('drag-over');
        });

        zone.addEventListener('dragleave', () => zone.classList.remove('drag-over'));

        zone.addEventListener('drop', (e) => {
            e.preventDefault();
            zone.classList.remove('drag-over');
            const draggingCard = document.querySelector('.dragging');
            if (draggingCard) {
                const leadId = draggingCard.dataset.id;
                const newStatus = zone.parentElement.dataset.status;
                
                // Update Lead Status
                const leadIndex = leads.findIndex(l => l.id === leadId);
                if (leadIndex !== -1) {
                    leads[leadIndex].status = newStatus;
                    renderKanban();
                }
            }
        });
    });

    // 4. Analytics Charts
    function initLeadCharts() {
        const growthCtx = document.getElementById('leadGrowthChart').getContext('2d');
        new Chart(growthCtx, {
            type: 'line',
            data: {
                labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
                datasets: [{
                    label: 'New Leads',
                    data: [45, 62, 55, 78],
                    borderColor: '#3b82f6',
                    tension: 0.4,
                    fill: true,
                    backgroundColor: 'rgba(59, 130, 246, 0.1)'
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });

        const sourceCtx = document.getElementById('sourceChart').getContext('2d');
        new Chart(sourceCtx, {
            type: 'polarArea',
            data: {
                labels: ['Website', 'Referral', 'LinkedIn', 'Ads'],
                datasets: [{
                    data: [40, 25, 20, 15],
                    backgroundColor: ['rgba(59, 130, 246, 0.7)', 'rgba(139, 92, 246, 0.7)', 'rgba(16, 185, 129, 0.7)', 'rgba(245, 158, 11, 0.7)']
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });
    }

    // 5. Modals & Side Panels
    const addLeadBtn = document.getElementById('add-lead-btn');
    const leadModal = document.getElementById('add-lead-modal');
    const closeBtns = document.querySelectorAll('.close-modal, .close-panel');
    const sidePanel = document.getElementById('lead-details-panel');

    addLeadBtn.addEventListener('click', () => leadModal.classList.add('active'));
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            leadModal.classList.remove('active');
            sidePanel.classList.remove('active');
        });
    });

    function showLeadDetails(lead) {
        document.getElementById('lead-name').textContent = lead.name;
        document.getElementById('lead-status').textContent = lead.status.toUpperCase();
        document.getElementById('lead-email').textContent = `${lead.name.split(' ')[0].toLowerCase()}@${lead.company.split(' ')[0].toLowerCase()}.com`;
        document.getElementById('lead-phone').textContent = '+1 555-0' + lead.id.split('-')[1];
        document.getElementById('lead-img').src = `https://ui-avatars.com/api/?name=${lead.name}&background=random`;
        
        sidePanel.classList.add('active');
    }

    // Initial Render
    renderKanban();
    initLeadCharts();
});
