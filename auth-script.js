document.addEventListener('DOMContentLoaded', () => {
    // 1. Form Switching Logic
    const signInForm = document.getElementById('sign-in-form');
    const signUpForm = document.getElementById('sign-up-form');
    const toSignUp = document.getElementById('to-sign-up');
    const toSignIn = document.getElementById('to-sign-in');

    toSignUp.addEventListener('click', (e) => {
        e.preventDefault();
        signInForm.classList.add('hidden');
        setTimeout(() => {
            signInForm.style.display = 'none';
            signUpForm.style.display = 'block';
            setTimeout(() => {
                signUpForm.classList.remove('hidden');
            }, 50);
        }, 400);
    });

    toSignIn.addEventListener('click', (e) => {
        e.preventDefault();
        signUpForm.classList.add('hidden');
        setTimeout(() => {
            signUpForm.style.display = 'none';
            signInForm.style.display = 'block';
            setTimeout(() => {
                signInForm.classList.remove('hidden');
            }, 50);
        }, 400);
    });

    // 2. Password Visibility Toggle
    const toggleButtons = document.querySelectorAll('.toggle-password');
    toggleButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const input = document.getElementById(targetId);
            
            if (input.type === 'password') {
                input.type = 'text';
                btn.classList.replace('fa-eye-slash', 'fa-eye');
                btn.style.color = '#3b82f6';
            } else {
                input.type = 'password';
                btn.classList.replace('fa-eye', 'fa-eye-slash');
                btn.style.color = '#94a3b8';
            }
        });
    });

    // 3. Form Submission & Loading Animation
    const loginForm = document.getElementById('login-form');
    const registerForm = document.getElementById('register-form');

    const handleFormSubmit = (e, btnId, redirectUrl) => {
        e.preventDefault();
        const btn = document.getElementById(btnId);
        btn.classList.add('loading');
        btn.disabled = true;

        // Simulate API call
        setTimeout(() => {
            btn.classList.remove('loading');
            // Show success message or redirect
            if (redirectUrl) {
                window.location.href = redirectUrl;
            } else {
                alert('Success! Check console for data.');
                btn.disabled = false;
            }
        }, 2000);
    };

    if (loginForm) {
        loginForm.addEventListener('submit', (e) => handleFormSubmit(e, 'login-btn', 'index.html'));
    }

    if (registerForm) {
        registerForm.addEventListener('submit', (e) => handleFormSubmit(e, 'register-btn', 'index.html'));
    }

    // 4. Input Focus Animations (Active Class for Icons)
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            const icon = input.parentElement.querySelector('i');
            if (icon) icon.classList.add('active');
        });
        input.addEventListener('blur', () => {
            const icon = input.parentElement.querySelector('i');
            if (icon && !input.value) icon.classList.remove('active');
        });
    });
});
