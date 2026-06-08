document.addEventListener('DOMContentLoaded', () => {
    // 1. Dummy Customers Data
    const customers = [
        { id: 'CUS-1024', name: 'Sarah Jenkins', email: 'sarah.j@techflow.io', phone: '+1 555-0123', company: 'TechFlow', status: 'premium', assigned: 'Alex Rivera' },
        { id: 'CUS-1025', name: 'Michael Chen', email: 'm.chen@global.net', phone: '+1 555-0124', company: 'Global Net', status: 'active', assigned: 'Alex Rivera' },
        { id: 'CUS-1026', name: 'Elena Rodriguez', email: 'elena.r@nexus.com', phone: '+1 555-0125', company: 'Nexus Corp', status: 'active', assigned: 'Jessica Lee' },
        { id: 'CUS-1027', name: 'David Smith', email: 'dsmith@start.up', phone: '+1 555-0126', company: 'Startup Co', status: 'inactive', assigned: 'Michael Scott' },
        { id: 'CUS-1028', name: 'Jessica Taylor', email: 'j.taylor@design.net', phone: '+1 555-0127', company: 'Design Pro', status: 'premium', assigned: 'Alex Rivera' },
        { id: 'CUS-1029', name: 'Robert Wilson', email: 'r.wilson@build.it', phone: '+1 555-0128', company: 'BuildIt', status: 'active', assigned: 'Alex Rivera' },
        { id: 'CUS-1030', name: 'Linda Martinez', email: 'linda.m@retail.co', phone: '+1 555-0129', company: 'Retail Hub', status: 'active', assigned: 'Jessica Lee' },
        { id: 'CUS-1031', name: 'Thomas Anderson', email: 'neo@matrix.io', phone: '+1 555-0130', company: 'Matrix Sol', status: 'premium', assigned: 'Alex Rivera' }
    ];

    const tableBody = document.getElementById('customers-list');
    
    function renderCustomers(data) {
        tableBody.innerHTML = data.map(c => `
            <tr>
                <td><input type="checkbox"></td>
                <td><span class="company-badge">${c.id}</span></td>
                <td>
                    <div class="customer-info">
                        <span>${c.name}</span>
                        <span>Added 2 days ago</span>
                    </div>
                </td>
                <td>
                    <div class="customer-info">
                        <span>${c.email}</span>
                        <span>${c.phone}</span>
                    </div>
                </td>
                <td>${c.company}</td>
                <td><span class="status-badge ${c.status}">${c.status.charAt(0).toUpperCase() + c.status.slice(1)}</span></td>
                <td>
                    <div class="assigned-to">
                        <img src="https://ui-avatars.com/api/?name=${c.assigned}&background=random" class="assigned-avatar">
                        <span>${c.assigned}</span>
                    </div>
                </td>
                <td>
                    <div class="table-actions">
                        <button class="action-btn view-customer" data-id="${c.id}"><i class="fas fa-eye"></i></button>
                        <button class="action-btn"><i class="fas fa-edit"></i></button>
                        <button class="action-btn delete-customer"><i class="fas fa-trash"></i></button>
                    </div>
                </td>
            </tr>
        `).join('');
        
        // Re-attach listeners after rendering
        attachRowListeners();
    }

    renderCustomers(customers);

    // 2. Search Functionality
    const searchInput = document.getElementById('customer-search');
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toLowerCase();
        const filtered = customers.filter(c => 
            c.name.toLowerCase().includes(term) || 
            c.email.toLowerCase().includes(term) || 
            c.company.toLowerCase().includes(term)
        );
        renderCustomers(filtered);
    });

    // 3. Filter Logic
    const statusFilter = document.getElementById('status-filter');
    statusFilter.addEventListener('change', (e) => {
        const status = e.target.value;
        const filtered = status === 'all' ? customers : customers.filter(c => c.status === status);
        renderCustomers(filtered);
    });

    // 4. Modal Logic
    const modal = document.getElementById('add-customer-modal');
    const addBtn = document.getElementById('add-customer-btn');
    const closeModalBtns = document.querySelectorAll('.close-modal');

    addBtn.addEventListener('click', () => modal.classList.add('active'));
    closeModalBtns.forEach(btn => btn.addEventListener('click', () => modal.classList.remove('active')));

    // 5. Side Panel Logic
    const panel = document.getElementById('customer-profile-panel');
    const closePanelBtn = document.querySelector('.close-panel');

    function attachRowListeners() {
        document.querySelectorAll('.view-customer').forEach(btn => {
            btn.addEventListener('click', () => {
                const id = btn.getAttribute('data-id');
                const customer = customers.find(c => c.id === id);
                if (customer) {
                    populatePanel(customer);
                    panel.classList.add('active');
                }
            });
        });

        document.querySelectorAll('.delete-customer').forEach(btn => {
            btn.addEventListener('click', () => {
                if (confirm('Are you sure you want to delete this customer?')) {
                    const row = btn.closest('tr');
                    row.style.opacity = '0';
                    setTimeout(() => row.remove(), 300);
                }
            });
        });
    }

    function populatePanel(customer) {
        document.getElementById('profile-name').textContent = customer.name;
        document.getElementById('profile-email').textContent = customer.email;
        document.getElementById('profile-phone').textContent = customer.phone;
        document.getElementById('profile-company').textContent = customer.company;
        document.getElementById('profile-img').src = `https://ui-avatars.com/api/?name=${customer.name}&background=random`;
        
        const statusBadge = document.getElementById('profile-status');
        statusBadge.textContent = customer.status.charAt(0).toUpperCase() + customer.status.slice(1);
        statusBadge.className = `status-badge ${customer.status}`;
    }

    closePanelBtn.addEventListener('click', () => panel.classList.remove('active'));

    // Handle form submission
    const addCustomerForm = document.getElementById('add-customer-form');
    addCustomerForm.addEventListener('submit', (e) => {
        e.preventDefault();
        alert('Customer saved successfully!');
        modal.classList.remove('active');
    });
});
