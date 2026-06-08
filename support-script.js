document.addEventListener('DOMContentLoaded', () => {
    // 1. Dummy Tickets Data
    const tickets = [
        { id: '#TK-4501', customer: 'Sarah Jenkins', subject: 'Login issue', status: 'open', priority: 'high', category: 'Technical' },
        { id: '#TK-4502', customer: 'Michael Chen', subject: 'Billing error', status: 'new', priority: 'medium', category: 'Billing' },
        { id: '#TK-4503', customer: 'Elena Rodriguez', subject: 'Feature request', status: 'in-progress', priority: 'low', category: 'Feedback' },
        { id: '#TK-4504', customer: 'David Smith', subject: 'API access', status: 'open', priority: 'high', category: 'Technical' },
        { id: '#TK-4505', customer: 'Jessica Taylor', subject: 'Account sync', status: 'in-progress', priority: 'medium', category: 'Technical' }
    ];

    // 2. Populate Kanban
    function renderTickets() {
        const columns = {
            'new': document.getElementById('new-tickets'),
            'open': document.getElementById('open-tickets'),
            'in-progress': document.getElementById('progress-tickets'),
            'resolved': document.getElementById('resolved-tickets')
        };

        Object.values(columns).forEach(col => col.innerHTML = '');

        tickets.forEach(tk => {
            const card = document.createElement('div');
            card.className = 'lead-card'; // Reuse Kanban card styles
            card.draggable = true;
            card.dataset.id = tk.id;
            card.innerHTML = `
                <div class="lead-card-header">
                    <span class="priority-badge priority-${tk.priority}">${tk.priority}</span>
                    <span class="ticket-id">${tk.id}</span>
                </div>
                <h4>${tk.subject}</h4>
                <p>${tk.customer}</p>
                <div class="ticket-category">
                    <i class="fas fa-tag"></i> ${tk.category}
                </div>
                <div class="deal-footer">
                    <span><i class="fas fa-clock"></i> 2h ago</span>
                    <img src="https://ui-avatars.com/api/?name=Agent&background=8b5cf6" class="assigned-small">
                </div>
            `;

            card.addEventListener('dragstart', () => card.classList.add('dragging'));
            card.addEventListener('dragend', () => card.classList.remove('dragging'));
            card.addEventListener('click', () => openTicketDetail(tk));

            if (columns[tk.status]) {
                columns[tk.status].appendChild(card);
            }
        });

        updateColumnCounts();
    }

    function updateColumnCounts() {
        document.querySelectorAll('.kanban-column').forEach(col => {
            const status = col.dataset.status;
            const count = tickets.filter(t => t.status === status).length;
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
                const id = draggingCard.dataset.id;
                const status = zone.parentElement.dataset.status;
                const index = tickets.findIndex(t => t.id === id);
                if (index !== -1) {
                    tickets[index].status = status;
                    renderTickets();
                }
            }
        });
    });

    // 4. Analytics
    function initSupportCharts() {
        const resCtx = document.getElementById('resolutionChart').getContext('2d');
        new Chart(resCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Resolved',
                    data: [12, 19, 15, 22, 30, 10, 8],
                    borderColor: '#10b981',
                    tension: 0.4
                }]
            }
        });

        const csatCtx = document.getElementById('csatChart').getContext('2d');
        new Chart(csatCtx, {
            type: 'doughnut',
            data: {
                labels: ['Positive', 'Neutral', 'Negative'],
                datasets: [{
                    data: [85, 10, 5],
                    backgroundColor: ['#10b981', '#f59e0b', '#ef4444'],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: { 
                cutout: '80%', 
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { display: false } } 
            }
        });
    }

    // 5. Chat Interaction
    const chatInput = document.getElementById('chat-input');
    const sendBtn = document.getElementById('send-chat');
    const chatMessages = document.getElementById('chat-messages');

    sendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') sendMessage();
    });

    function sendMessage() {
        const text = chatInput.value.trim();
        if (text) {
            const msg = document.createElement('div');
            msg.className = 'message outgoing';
            msg.innerHTML = `
                <div class="message-content">${text}</div>
                <span class="message-time">${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            `;
            chatMessages.appendChild(msg);
            chatInput.value = '';
            chatMessages.scrollTop = chatMessages.scrollHeight;

            // Simulated Agent Response
            setTimeout(() => {
                const reply = document.createElement('div');
                reply.className = 'message incoming';
                reply.innerHTML = `
                    <div class="message-content">Understood. I'm investigating this for you.</div>
                    <span class="message-time">Just now</span>
                `;
                chatMessages.appendChild(reply);
                chatMessages.scrollTop = chatMessages.scrollHeight;
            }, 1500);
        }
    }

    // 6. Side Panel & Modal
    const panel = document.getElementById('ticket-details-panel');
    const modal = document.getElementById('create-ticket-modal');
    const createBtn = document.getElementById('create-ticket-btn');
    const closeBtns = document.querySelectorAll('.close-panel, .close-modal');

    function openTicketDetail(tk) {
        document.getElementById('ticket-id-display').textContent = tk.id;
        document.getElementById('ticket-status-display').textContent = tk.status.toUpperCase();
        panel.classList.add('active');
    }

    createBtn.addEventListener('click', () => modal.classList.add('active'));
    closeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            panel.classList.remove('active');
            modal.classList.remove('active');
        });
    });

    // 7. Activity Timeline
    function populateSupportActivity() {
        const timeline = document.getElementById('support-activity');
        const acts = [
            { title: 'Ticket Resolved', desc: '#TK-4498 by Alex Rivera', time: '1 hour ago', icon: 'fa-check-circle' },
            { title: 'Customer Replied', desc: '#TK-4501 waiting for agent', time: '3 hours ago', icon: 'fa-reply' },
            { title: 'Escalated', desc: '#TK-4502 moved to Level 2', time: '5 hours ago', icon: 'fa-level-up-alt' }
        ];
        timeline.innerHTML = acts.map(a => `
            <div class="timeline-item">
                <div class="timeline-content">
                    <h4><i class="fas ${a.icon}"></i> ${a.title}</h4>
                    <p>${a.desc}</p>
                    <span class="timeline-time">${a.time}</span>
                </div>
            </div>
        `).join('');
    }

    renderTickets();
    initSupportCharts();
    populateSupportActivity();
});
