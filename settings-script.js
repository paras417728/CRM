document.addEventListener('DOMContentLoaded', () => {
    // 1. Settings Navigation Logic
    const menuLinks = document.querySelectorAll('.settings-menu a');
    const sections = document.querySelectorAll('.settings-section');

    menuLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);

            // Update Active Link
            menuLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            // Show Target Section
            sections.forEach(section => {
                section.classList.remove('active');
                if (section.id === targetId) {
                    section.classList.add('active');
                }
            });

            // Smooth Scroll to Top (Mobile)
            if (window.innerWidth <= 992) {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // 2. Profile Image Preview
    const uploadInput = document.getElementById('profile-upload-input');
    const imgPreview = document.getElementById('profile-img-preview');

    if (uploadInput) {
        uploadInput.addEventListener('change', (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    imgPreview.src = event.target.result;
                    showToast('Profile image updated preview!');
                };
                reader.readAsDataURL(file);
            }
        });
    }

    // 3. Password Visibility Toggle
    const togglePasswordIcons = document.querySelectorAll('.toggle-password');
    togglePasswordIcons.forEach(icon => {
        icon.addEventListener('click', () => {
            const input = icon.previousElementSibling;
            if (input.type === 'password') {
                input.type = 'text';
                icon.classList.replace('fa-eye', 'fa-eye-slash');
            } else {
                input.type = 'password';
                icon.classList.replace('fa-eye-slash', 'fa-eye');
            }
        });
    });

    // 4. Save Settings & Toast Notification
    const saveBtn = document.getElementById('save-all-settings');
    const toast = document.getElementById('toast');
    const toastMsg = document.getElementById('toast-msg');

    function showToast(message, type = 'success') {
        toastMsg.textContent = message;
        toast.style.background = type === 'success' ? '#10b981' : '#ef4444';
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    if (saveBtn) {
        saveBtn.addEventListener('click', () => {
            saveBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Saving...';
            saveBtn.disabled = true;

            // Simulate API Call
            setTimeout(() => {
                saveBtn.innerHTML = '<i class="fas fa-save"></i> <span>Save Changes</span>';
                saveBtn.disabled = false;
                showToast('All settings saved successfully!');
            }, 1500);
        });
    }

    // 5. Theme Selection UI
    const themeCards = document.querySelectorAll('.theme-card');
    themeCards.forEach(card => {
        card.addEventListener('click', () => {
            themeCards.forEach(c => c.classList.remove('active'));
            card.classList.add('active');
            
            const theme = card.dataset.theme;
            if (theme === 'light') {
                document.body.classList.add('light-theme');
                localStorage.setItem('nexus-theme', 'light');
            } else {
                document.body.classList.remove('light-theme');
                localStorage.setItem('nexus-theme', 'dark');
            }
            
            showToast(`Applied ${theme.charAt(0).toUpperCase() + theme.slice(1)} theme!`);
        });
    });

    // 6. Invite Member Modal
    const inviteBtn = document.getElementById('invite-member-btn');
    const inviteModal = document.getElementById('invite-modal');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    const inviteForm = document.getElementById('invite-form');

    if (inviteBtn) {
        inviteBtn.addEventListener('click', () => {
            inviteModal.classList.add('active');
        });
    }

    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            inviteModal.classList.remove('active');
        });
    });

    if (inviteForm) {
        inviteForm.addEventListener('submit', (e) => {
            e.preventDefault();
            inviteModal.classList.remove('active');
            showToast('Invitation sent successfully!');
            inviteForm.reset();
        });
    }

    // 7. Form Submission Prevention (Simulate Save)
    const forms = document.querySelectorAll('.settings-form');
    forms.forEach(form => {
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            showToast('Changes updated successfully!');
        });
    });
});
