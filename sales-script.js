document.addEventListener('DOMContentLoaded', () => {
    // 1. Dummy Sales Deals
    const deals = [
        { id: 'DL-8801', name: 'Cloud Migration', customer: 'Nexus Corp', amount: '$45,000', stage: 'prospecting', priority: 'high', closing: '2026-06-15' },
        { id: 'DL-8802', name: 'Security Audit', customer: 'Global Net', amount: '$12,000', stage: 'qualified', priority: 'medium', closing: '2026-05-30' },
        { id: 'DL-8803', name: 'ERP Implementation', customer: 'TechFlow', amount: '$85,000', stage: 'proposal', priority: 'high', closing: '2026-07-01' },
        { id: 'DL-8804', name: 'Support Contract', customer: 'Startup Co', amount: '$5,000', stage: 'negotiation', priority: 'low', closing: '2026-05-20' },
        { id: 'DL-8805', name: 'Custom CRM', customer: 'BuildIt', amount: '$32,000', stage: 'prospecting', priority: 'medium', closing: '2026-06-10' }
    ];

    // 2. Populate Pipeline
    function renderPipeline() {
        const columns = {
            'prospecting': document.getElementById('prospecting-deals'),
            'qualified': document.getElementById('qualified-deals'),
            'proposal': document.getElementById('proposal-deals'),
            'negotiation': document.getElementById('negotiation-deals')
        };

        Object.values(columns).forEach(col => col.innerHTML = '');

        deals.forEach(deal => {
            const card = document.createElement('div');
            card.className = 'lead-card'; // Reuse base card styles
            card.draggable = true;
            card.dataset.id = deal.id;
            card.innerHTML = `
                <div class="lead-card-header">
                    <span class="priority-badge priority-${deal.priority}">${deal.priority}</span>
                </div>
                <h4>${deal.name}</h4>
                <p>${deal.customer}</p>
                <span class="deal-amount">${deal.amount}</span>
                <div class="deal-footer">
                    <span><i class="fas fa-calendar-alt"></i> ${deal.closing}</span>
                    <img src="https://ui-avatars.com/api/?name=Alex&background=3b82f6" class="assigned-small">
                </div>
            `;

            card.addEventListener('dragstart', () => card.classList.add('dragging'));
            card.addEventListener('dragend', () => card.classList.remove('dragging'));

            if (columns[deal.stage]) {
                columns[deal.stage].appendChild(card);
            }
        });

        updatePipelineCounts();
    }

    function updatePipelineCounts() {
        document.querySelectorAll('.kanban-column').forEach(col => {
            const stage = col.dataset.stage;
            const count = deals.filter(d => d.stage === stage).length;
            col.querySelector('.count').textContent = count;
        });
    }

    // 3. Drag & Drop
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
                const dealId = draggingCard.dataset.id;
                const newStage = zone.parentElement.dataset.stage;
                const dealIndex = deals.findIndex(d => d.id === dealId);
                if (dealIndex !== -1) {
                    deals[dealIndex].stage = newStage;
                    renderPipeline();
                }
            }
        });
    });

    // 4. Sales Charts
    function initSalesCharts() {
        const revCtx = document.getElementById('revenueChart').getContext('2d');
        new Chart(revCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Revenue ($)',
                    data: [120000, 150000, 110000, 180000, 240000, 210000],
                    backgroundColor: 'rgba(59, 130, 246, 0.7)',
                    borderRadius: 8
                }]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });

        const targetCtx = document.getElementById('targetChart').getContext('2d');
        new Chart(targetCtx, {
            type: 'doughnut',
            data: {
                labels: ['Reached', 'Remaining'],
                datasets: [{
                    data: [85, 15],
                    backgroundColor: ['#3b82f6', 'rgba(255,255,255,0.05)'],
                    borderWidth: 0
                }]
            },
            options: { 
                responsive: true, 
                maintainAspectRatio: false,
                cutout: '80%',
                plugins: { legend: { display: false } }
            }
        });
    }

    // 5. Activity Timeline
    function populateActivity() {
        const timeline = document.getElementById('sales-activity');
        const activities = [
            { type: 'won', title: 'Deal Won: Project Zenith', user: 'Alex Rivera', time: '2 hours ago', icon: 'fa-trophy' },
            { type: 'payment', title: 'Payment Received: $12,500', user: 'System', time: '5 hours ago', icon: 'fa-money-bill-wave' },
            { type: 'negotiation', title: 'Negotiation Started: Alpha Tech', user: 'Jessica Lee', time: 'Yesterday', icon: 'fa-comments' }
        ];

        timeline.innerHTML = activities.map(a => `
            <div class="timeline-item">
                <div class="timeline-content">
                    <h4><i class="fas ${a.icon}"></i> ${a.title}</h4>
                    <p>Processed by ${a.user}</p>
                    <span class="timeline-time">${a.time}</span>
                </div>
            </div>
        `).join('');
    }

    // 6. Modal Interactions
    const dealModal = document.getElementById('create-deal-modal');
    const createBtn = document.getElementById('create-deal-btn');
    const closeBtns = document.querySelectorAll('.close-modal');

    createBtn.addEventListener('click', () => dealModal.classList.add('active'));
    closeBtns.forEach(btn => btn.addEventListener('click', () => dealModal.classList.remove('active')));

    // Initialization
    renderPipeline();
    initSalesCharts();
    populateActivity();
});
