document.addEventListener('DOMContentLoaded', () => {
    // 1. Counter Animation for Revenue
    function animateValue(id, start, end, duration) {
        const obj = document.getElementById(id);
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            obj.innerHTML = '$' + (Math.floor(progress * (end - start) + start)).toLocaleString();
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }
    animateValue('rev-counter', 0, 1245000, 2000);

    // 2. Charts Initialization
    const initCharts = () => {
        // Revenue Forecast
        new Chart(document.getElementById('forecastChart'), {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug'],
                datasets: [
                    {
                        label: 'Actual Revenue',
                        data: [150000, 180000, 175000, 210000, 245000, 230000, 260000, 285000],
                        borderColor: '#3b82f6',
                        backgroundColor: document.body.classList.contains('light-theme') ? '#cfecf7' : 'rgba(59, 130, 246, 0.1)',
                        fill: true,
                        tension: 0.4
                    },
                    {
                        label: 'Target',
                        data: [140000, 160000, 180000, 200000, 220000, 240000, 260000, 280000],
                        borderColor: '#8b5cf6',
                        borderDash: [5, 5],
                        fill: false,
                        tension: 0
                    }
                ]
            },
            options: { responsive: true, maintainAspectRatio: false }
        });

        // Region Chart
        new Chart(document.getElementById('regionChart'), {
            type: 'doughnut',
            data: {
                labels: ['North America', 'Europe', 'Asia', 'Others'],
                datasets: [{
                    data: [45, 30, 15, 10],
                    backgroundColor: ['#3b82f6', '#8b5cf6', '#10b981', '#f59e0b'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: { legend: { position: 'bottom' } },
                layout: { padding: { top: 10, bottom: 10 } }
            }
        });

        // Sales Performance (Radar)
        new Chart(document.getElementById('salesPerfChart'), {
            type: 'radar',
            data: {
                labels: ['Closing', 'Prospecting', 'Upselling', 'Customer Care', 'Speed', 'Accuracy'],
                datasets: [{
                    label: 'Team Average',
                    data: [85, 70, 90, 65, 80, 88],
                    backgroundColor: 'rgba(139, 92, 246, 0.2)',
                    borderColor: '#8b5cf6',
                    pointBackgroundColor: '#8b5cf6'
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    r: {
                        ticks: { display: false },
                        grid: { color: document.body.classList.contains('light-theme') ? '#dbeafe' : 'rgba(255, 255, 255, 0.1)' },
                        angleLines: { color: document.body.classList.contains('light-theme') ? '#dbeafe' : 'rgba(255, 255, 255, 0.1)' },
                        pointLabels: { color: document.body.classList.contains('light-theme') ? '#475569' : 'rgba(255, 255, 255, 0.5)' }
                    }
                },
                plugins: { legend: { display: false } }
            }
        });

        // Lead Source
        new Chart(document.getElementById('leadSourceChart'), {
            type: 'pie',
            data: {
                labels: ['LinkedIn', 'Google Ads', 'Direct', 'Referral'],
                datasets: [{
                    data: [300, 450, 120, 200],
                    backgroundColor: ['#3b82f6', '#ef4444', '#10b981', '#8b5cf6'],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom', labels: { padding: 20 } }
                },
                layout: { padding: 10 }
            }
        });
    };

    // 3. Activity Heatmap Generation (Widened)
    const heatmap = document.getElementById('activity-heatmap');
    for (let i = 0; i < 96; i++) {
        const cell = document.createElement('div');
        const level = Math.floor(Math.random() * 5);
        cell.className = `heatmap-cell ${level > 0 ? 'level-' + level : ''}`;
        cell.title = `Activity Level: ${level}`;
        heatmap.appendChild(cell);
    }

    // 4. Live Activity Simulation
    const liveFeed = document.getElementById('live-feed');
    const activities = [
        { icon: 'fa-user-plus', color: '#3b82f6', title: 'New Customer', desc: 'Apex Solutions registered' },
        { icon: 'fa-check-circle', color: '#10b981', title: 'Deal Won', desc: 'Project Alpha closed by Alex' },
        { icon: 'fa-ticket-alt', color: '#f59e0b', title: 'Ticket Resolved', desc: '#TK-4501 resolved' }
    ];

    function addLiveItem() {
        const act = activities[Math.floor(Math.random() * activities.length)];
        const item = document.createElement('div');
        item.className = 'live-item';
        item.innerHTML = `
            <div class="live-item-icon" style="background: ${act.color}20; color: ${act.color}">
                <i class="fas ${act.icon}"></i>
            </div>
            <div class="live-item-info">
                <h4>${act.title}</h4>
                <span>${act.desc} • Just now</span>
            </div>
        `;
        liveFeed.prepend(item);
        if (liveFeed.children.length > 5) {
            liveFeed.lastElementChild.remove();
        }
    }

    setInterval(addLiveItem, 5000);
    initCharts();
});
