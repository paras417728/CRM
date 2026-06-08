document.addEventListener('DOMContentLoaded', () => {
    // 1. Hide Loader
    setTimeout(() => {
        const loader = document.getElementById('loader');
        loader.style.opacity = '0';
        setTimeout(() => {
            loader.style.display = 'none';
        }, 500);
    }, 1500);

    // 2. Sidebar Toggle
    const sidebar = document.getElementById('sidebar');
    const sidebarToggle = document.getElementById('sidebar-toggle');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
            
            // Trigger window resize to fix chart alignment glitches
            setTimeout(() => {
                window.dispatchEvent(new Event('resize'));
            }, 300); // Sync with CSS transition duration
        });
    }

    // 2.1 Mobile Menu Toggle
    const mobileMenuBtn = document.getElementById('mobile-menu-btn');
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('mobile-active');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 480 && 
            !sidebar.contains(e.target) && 
            !mobileMenuBtn.contains(e.target) && 
            sidebar.classList.contains('mobile-active')) {
            sidebar.classList.remove('mobile-active');
        }
    });

    // 3. Theme Toggle & Persistence
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;
    
    // Check for saved theme
    const savedTheme = localStorage.getItem('nexus-theme');
    if (savedTheme === 'light') {
        body.classList.add('light-theme');
        if (themeToggle) themeToggle.querySelector('i').classList.replace('fa-moon', 'fa-sun');
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', () => {
            body.classList.toggle('light-theme');
            const isLight = body.classList.contains('light-theme');
            const icon = themeToggle.querySelector('i');
            
            if (isLight) {
                icon.classList.replace('fa-moon', 'fa-sun');
                localStorage.setItem('nexus-theme', 'light');
            } else {
                icon.classList.replace('fa-sun', 'fa-moon');
                localStorage.setItem('nexus-theme', 'dark');
            }
        });
    }

    // 4. Real-time Clock
    const dateTimeContainer = document.getElementById('date-time');
    function updateDateTime() {
        const now = new Date();
        const options = { month: 'short', day: 'numeric', year: 'numeric' };
        const dateStr = now.toLocaleDateString('en-US', options);
        const timeStr = now.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
        
        dateTimeContainer.innerHTML = `
            <span class="date">${dateStr}</span>
            <span class="time">${timeStr}</span>
        `;
    }
    setInterval(updateDateTime, 1000);
    updateDateTime();

    // 5. Initialize Charts
    initSalesChart();
    initConversionChart();

    // 6. Populate Dummy Data
    // 7. Notification System Logic
    const notifBtn = document.getElementById('notif-btn');
    const notifDropdown = document.getElementById('notif-dropdown');
    const notifList = document.getElementById('notif-list');
    const notifBadge = document.getElementById('notif-badge');
    const markAllBtn = document.getElementById('mark-all-read');

    if (notifBtn) {
        notifBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            notifDropdown.classList.toggle('active');
            notifBtn.classList.remove('shake-bell');
        });
    }

    if (markAllBtn) {
        markAllBtn.addEventListener('click', () => {
            document.querySelectorAll('.notif-item').forEach(item => {
                item.classList.remove('unread');
            });
            updateNotifBadge();
        });
    }

    document.addEventListener('click', (e) => {
        if (notifDropdown && !notifDropdown.contains(e.target) && !notifBtn.contains(e.target)) {
            notifDropdown.classList.remove('active');
        }
    });

    const notifTypes = {
        customer: { icon: 'fa-user-plus', color: '#3b82f6', title: 'New Customer' },
        lead: { icon: 'fa-bullseye', color: '#8b5cf6', title: 'Lead Assigned' },
        sale: { icon: 'fa-trophy', color: '#10b981', title: 'Deal Closed' },
        support: { icon: 'fa-ticket-alt', color: '#ef4444', title: 'Ticket Raised' },
        payment: { icon: 'fa-money-bill-wave', color: '#22c55e', title: 'Payment Received' }
    };

    function addNotification(type, message) {
        const config = notifTypes[type] || notifTypes.customer;
        const item = document.createElement('div');
        item.className = 'notif-item unread';
        item.innerHTML = `
            <div class="notif-icon" style="background: ${config.color}20; color: ${config.color}">
                <i class="fas ${config.icon}"></i>
            </div>
            <div class="notif-content">
                <h4>${config.title}</h4>
                <p>${message}</p>
                <span class="notif-time">Just now</span>
            </div>
        `;

        item.addEventListener('click', () => {
            item.classList.remove('unread');
            updateNotifBadge();
        });

        if (notifList) {
            notifList.prepend(item);
            if (notifList.children.length > 10) notifList.lastElementChild.remove();
        }

        if (notifBtn) notifBtn.classList.add('shake-bell');
        updateNotifBadge();
    }

    function updateNotifBadge() {
        const unreadCount = document.querySelectorAll('.notif-item.unread').length;
        if (notifBadge) {
            notifBadge.textContent = unreadCount;
            notifBadge.style.display = unreadCount > 0 ? 'flex' : 'none';
        }
    }

    // Initial Notifications
    addNotification('lead', 'New high-priority lead assigned to you.');
    addNotification('sale', 'Project Zenith deal has been closed!');

    // Simulate Real-Time Notifications
    const messages = [
        { type: 'customer', msg: 'Apex Solutions joined the platform.' },
        { type: 'support', msg: 'New ticket #TK-4508 from Sarah Jenkins.' },
        { type: 'payment', msg: 'Received $12,500 from Global Net.' }
    ];

    setInterval(() => {
        const randomMsg = messages[Math.floor(Math.random() * messages.length)];
        addNotification(randomMsg.type, randomMsg.msg);
    }, 15000);

    populateCustomers();
    populateTickets();
    populateTimeline();
});

// --- Charts Logic ---

function initSalesChart() {
    const ctx = document.getElementById('salesChart').getContext('2d');
    const isDark = !document.body.classList.contains('light-theme');
    
    new Chart(ctx, {
        type: 'line',
        data: {
            labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
            datasets: [{
                label: 'Revenue',
                data: [30000, 45000, 35000, 50000, 65000, 55000, 80000, 95000, 85000, 110000, 125000, 142500],
                borderColor: '#3b82f6',
                backgroundColor: isDark ? 'rgba(59, 130, 246, 0.1)' : '#cfecf7',
                borderWidth: 3,
                fill: true,
                tension: 0.4,
                pointRadius: 4,
                pointBackgroundColor: '#3b82f6'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            resizeDelay: 200,
            plugins: {
                legend: { display: false }
            },
            scales: {
                y: {
                    grid: { color: isDark ? 'rgba(255, 255, 255, 0.05)' : '#dbeafe' },
                    ticks: { color: isDark ? '#94a3b8' : '#475569' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: isDark ? '#94a3b8' : '#475569' }
                }
            }
        }
    });
}

function initConversionChart() {
    const ctx = document.getElementById('conversionChart').getContext('2d');
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Converted', 'Cold', 'Warm', 'Follow-up'],
            datasets: [{
                data: [45, 25, 20, 10],
                backgroundColor: ['#3b82f6', '#ef4444', '#f59e0b', '#8b5cf6'],
                borderWidth: 0,
                hoverOffset: 10
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            layout: {
                padding: {
                    top: 10,
                    bottom: 10
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { 
                        color: '#94a3b8', 
                        padding: 15, 
                        usePointStyle: true,
                        pointStyle: 'circle',
                        font: { size: 11 }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(30, 41, 59, 0.9)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: 'rgba(255, 255, 255, 0.1)',
                    borderWidth: 1,
                    padding: 10,
                    displayColors: true
                }
            },
            cutout: '75%'
        }
    });
}

// --- Data Population ---

function populateCustomers() {
    const tableBody = document.getElementById('customers-table-body');
    const customers = [
        { name: 'Sarah Jenkins', email: 'sarah.j@example.com', status: 'active', last: '2 hours ago' },
        { name: 'Michael Chen', email: 'm.chen@techcorp.io', status: 'pending', last: '5 hours ago' },
        { name: 'Elena Rodriguez', email: 'elena.r@global.com', status: 'active', last: '1 day ago' },
        { name: 'David Smith', email: 'dsmith@startup.co', status: 'closed', last: '3 days ago' },
        { name: 'Jessica Taylor', email: 'j.taylor@design.net', status: 'active', last: '4 days ago' }
    ];

    tableBody.innerHTML = customers.map(c => `
        <tr>
            <td>
                <div class="customer-cell">
                    <img src="https://ui-avatars.com/api/?name=${c.name}&background=random" class="customer-img">
                    <span>${c.name}</span>
                </div>
            </td>
            <td>${c.email}</td>
            <td><span class="status-badge ${c.status}">${c.status.charAt(0).toUpperCase() + c.status.slice(1)}</span></td>
            <td>${c.last}</td>
            <td>
                <button class="action-btn"><i class="fas fa-ellipsis-h"></i></button>
            </td>
        </tr>
    `).join('');
}

function populateTickets() {
    const ticketList = document.getElementById('ticket-list');
    const tickets = [
        { id: '#TK-4521', title: 'Login issue in mobile app', priority: 'high', user: 'Admin' },
        { id: '#TK-4522', title: 'Billing query for April', priority: 'medium', user: 'Finance' },
        { id: '#TK-4523', title: 'New feature request: Export', priority: 'low', user: 'Manager' }
    ];

    ticketList.innerHTML = tickets.map(t => `
        <div class="ticket-item">
            <div class="priority-indicator priority-${t.priority}"></div>
            <div class="ticket-info">
                <h4>${t.title}</h4>
                <p>${t.id} • Assigned to ${t.user}</p>
            </div>
        </div>
    `).join('');
}

function populateTimeline() {
    const timeline = document.getElementById('activity-timeline');
    const activities = [
        { title: 'New Lead Created', desc: 'Marcus Wright from Tesla Inc.', time: '10 mins ago' },
        { title: 'Payment Received', desc: 'Invoice #8842 paid by Google', time: '1 hour ago' },
        { title: 'Support Ticket Closed', desc: 'Issue #TK-4510 resolved', time: '3 hours ago' }
    ];

    timeline.innerHTML = activities.map(a => `
        <div class="timeline-item">
            <div class="timeline-content">
                <h4>${a.title}</h4>
                <p>${a.desc}</p>
                <span class="timeline-time">${a.time}</span>
            </div>
        </div>
    `).join('');
}
