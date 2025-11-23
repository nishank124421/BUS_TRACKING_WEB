const API_URL = "http://localhost:3000/users";
const USE_MOCK_DATA = false; 
let mockUsers = JSON.parse(localStorage.getItem('mockUsers') || '[]');

function generateUserId() {
    const prefix = 'USR';
    const number = Math.floor(1000 + Math.random() * 9000);
    return prefix + number;
}

function showError(message) {
    const errorDiv = document.getElementById('errorMessage');
    const successDiv = document.getElementById('successMessage');
    successDiv.classList.remove('show');
    errorDiv.textContent = message;
    errorDiv.classList.add('show');

    setTimeout(() => {
        errorDiv.classList.remove('show');
    }, 5000);
}

function showSuccess(message) {
    const successDiv = document.getElementById('successMessage');
    const errorDiv = document.getElementById('errorMessage');
    errorDiv.classList.remove('show');
    successDiv.textContent = message;
    successDiv.classList.add('show');

    setTimeout(() => {
        successDiv.classList.remove('show');
    }, 5000);
}

function isValidName(name) {
    const nameRegex = /^[A-Za-z]+\s+[A-Za-z]+$/;
    return nameRegex.test(name.trim());
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function isAllowedEmailDomain(email) {

    return true;
}

function isAllowedEmailDomainForRegistration(email) {
    const allowedDomains = ['gmail.com', 'yahoo.com', 'outlook.com', 'hotmail.com'];
    const domain = email.split('@')[1]?.toLowerCase();
    return allowedDomains.includes(domain);
}

function isValidPhone(phone) {
    const phoneRegex = /^[0-9]{10}$/;
    return phoneRegex.test(phone.replace(/[\s-]/g, ''));
}


function checkPasswordStrength(password) {
    let strength = 0;
    const feedback = [];

    if (password.length >= 8) {
        strength += 1;
    } else {
        feedback.push('At least 8 characters');
    }

    if (password.length >= 12) {
        strength += 1;
    }

    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) {
        strength += 1;
    } else {
        feedback.push('Upper & lowercase letters');
    }

    if (/[0-9]/.test(password)) {
        strength += 1;
    } else {
        feedback.push('Numbers');
    }

    if (/[^A-Za-z0-9]/.test(password)) {
        strength += 1;
    } else {
        feedback.push('Special characters');
    }

    return { strength, feedback };
}

function updatePasswordStrength(password) {
    const strengthBar = document.getElementById('passwordStrengthBar');
    const strengthText = document.getElementById('passwordStrengthText');
    const strengthFeedback = document.getElementById('passwordStrengthFeedback');

    if (!password) {
        strengthBar.style.width = '0%';
        strengthBar.className = 'strength-bar';
        strengthText.textContent = '';
        strengthFeedback.textContent = '';
        return;
    }

    const { strength, feedback } = checkPasswordStrength(password);
    const percentage = (strength / 5) * 100;

    strengthBar.style.width = percentage + '%';
    strengthBar.className = 'strength-bar';

    if (strength <= 2) {
        strengthBar.classList.add('weak');
        strengthText.textContent = 'Weak';
        strengthText.style.color = '#ff4444';
    } else if (strength <= 3) {
        strengthBar.classList.add('medium');
        strengthText.textContent = 'Medium';
        strengthText.style.color = '#ffa500';
    } else {
        strengthBar.classList.add('strong');
        strengthText.textContent = 'Strong';
        strengthText.style.color = '#00C851';
    }

    if (feedback.length > 0) {
        strengthFeedback.textContent = 'Add: ' + feedback.join(', ');
    } else {
        strengthFeedback.textContent = 'Excellent password!';
    }
}


function showUserIdModal(userId) {
    const modal = document.getElementById('userIdModal');
    const userIdDisplay = document.getElementById('userIdDisplay');
    userIdDisplay.textContent = userId;
    modal.style.display = 'flex';
}

function closeUserIdModal() {
    const modal = document.getElementById('userIdModal');
    modal.style.display = 'none';
}

function copyUserId() {
    const userId = document.getElementById('userIdDisplay').textContent;
    navigator.clipboard.writeText(userId).then(() => {
        const copyBtn = document.querySelector('.copy-btn');
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        setTimeout(() => {
            copyBtn.textContent = originalText;
        }, 2000);
    });
}


function showForgotPassword() {
    document.getElementById('userLoginForm').classList.add('hidden');
    document.getElementById('forgotPasswordForm').classList.remove('hidden');
    document.getElementById('headerTitle').textContent = 'Reset Password';
    document.getElementById('headerSubtitle').textContent = 'Enter your email to reset password';
}

function showLoginFromForgot() {
    document.getElementById('forgotPasswordForm').classList.add('hidden');
    document.getElementById('userLoginForm').classList.remove('hidden');
    document.getElementById('headerTitle').textContent = 'User Login';
    document.getElementById('headerSubtitle').textContent = 'Track your bus in real-time';
}

async function getUsers() {
    if (USE_MOCK_DATA) {
        return mockUsers;
    }
    
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error('Failed to fetch users');
        }
        const users = await response.json();
        return users;
    } catch (error) {
        console.error('Error fetching users:', error);
        showError('Unable to connect to server. Using offline mode.');
        return mockUsers;
    }
}

async function updateUser(user, updatedData) {
    if (USE_MOCK_DATA) {
        const index = mockUsers.findIndex(u => u.userId === user.userId);
        if (index !== -1) {
            mockUsers[index] = { ...mockUsers[index], ...updatedData };
            localStorage.setItem('mockUsers', JSON.stringify(mockUsers));
            return mockUsers[index];
        }
        return null;
    }
    
    try {
        // Use the user's id field for the API endpoint
        const userId = user.id;
        const response = await fetch(`${API_URL}/${userId}`, {
            method: 'PATCH',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(updatedData)
        });

        if (!response.ok) {
            throw new Error('Failed to update user');
        }

        return await response.json();
    } catch (error) {
        console.error('Error updating user:', error);
        throw error;
    }
}

async function addUser(userData) {
    if (USE_MOCK_DATA) {
        const newUser = { ...userData, id: mockUsers.length + 1 };
        mockUsers.push(newUser);
        localStorage.setItem('mockUsers', JSON.stringify(mockUsers));
        return newUser;
    }
    
    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(userData)
        });

        if (!response.ok) {
            throw new Error('Failed to add user');
        }

        const newUser = await response.json();
        return newUser;
    } catch (error) {
        console.error('Error adding user:', error);
        showError('Failed to create account. Please try again.');
        return null;
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function () {
    document.getElementById('showRegister').addEventListener('click', function (e) {
        e.preventDefault();
        document.getElementById('userLoginForm').classList.add('hidden');
        document.getElementById('userRegisterForm').classList.remove('hidden');
        document.getElementById('headerTitle').textContent = 'Create User Account';
        document.getElementById('headerSubtitle').textContent = 'Register as a new user';
    });

    document.getElementById('showLogin').addEventListener('click', function (e) {
        e.preventDefault();
        document.getElementById('userRegisterForm').classList.add('hidden');
        document.getElementById('forgotPasswordForm').classList.add('hidden');
        document.getElementById('userLoginForm').classList.remove('hidden');
        document.getElementById('headerTitle').textContent = 'User Login';
        document.getElementById('headerSubtitle').textContent = 'Track your bus in real-time';
    });

    document.getElementById('showForgotPassword').addEventListener('click', showForgotPassword);
    document.getElementById('backToLogin').addEventListener('click', showLoginFromForgot);

    // Password strength indicator
    document.getElementById('registerPassword').addEventListener('input', function (e) {
        updatePasswordStrength(e.target.value);
    });

    // Real-time validation feedback
    document.getElementById('registerName').addEventListener('blur', function (e) {
        if (e.target.value && !isValidName(e.target.value)) {
            e.target.classList.add('invalid');
            showError('Please enter full name (First and Last name with only letters)');
        } else {
            e.target.classList.remove('invalid');
        }
    });

    document.getElementById('registerEmail').addEventListener('blur', function (e) {
        if (e.target.value && !isValidEmail(e.target.value)) {
            e.target.classList.add('invalid');
            showError('Please enter a valid email address');
        } else if (e.target.value && !isAllowedEmailDomainForRegistration(e.target.value)) {
            e.target.classList.add('invalid');
            showError('Please use an email from Gmail, Yahoo, or Outlook');
        } else {
            e.target.classList.remove('invalid');
        }
    });

    document.getElementById('registerPhone').addEventListener('blur', function (e) {
        if (e.target.value && !isValidPhone(e.target.value)) {
            e.target.classList.add('invalid');
            showError('Please enter a valid 10-digit phone number');
        } else {
            e.target.classList.remove('invalid');
        }
    });

    document.getElementById('registerConfirmPassword').addEventListener('input', function (e) {
        const password = document.getElementById('registerPassword').value;
        if (e.target.value && e.target.value !== password) {
            e.target.classList.add('invalid');
        } else {
            e.target.classList.remove('invalid');
        }
    });
});

// Login Form
document.getElementById('userLoginForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const userId = document.getElementById('loginUserId').value.trim();
    const password = document.getElementById('loginPassword').value;

    if (!userId || !password) {
        showError('Please enter both User ID and password');
        return;
    }

    try {
        const users = await getUsers();
        const user = users.find(u => u.userId === userId && u.password === password);

        if (user) {
            sessionStorage.setItem('currentUser', JSON.stringify({
                id: user.userId,
                name: user.name,
                email: user.email,
                phone: user.phone
            }));

            showSuccess('Login successful! Redirecting...');
            setTimeout(() => {
                window.location.href = 'newdashboard.html';
            }, 1500);
        } else {
            showError('Invalid user ID or password');
        }
    } catch (error) {
        console.error('Login error:', error);
        showError('Login failed. Please try again.');
    }
});

// Registration Form
document.getElementById('userRegisterForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const name = document.getElementById('registerName').value.trim();
    const email = document.getElementById('registerEmail').value.trim();
    const phone = document.getElementById('registerPhone').value.trim();
    const password = document.getElementById('registerPassword').value;
    const confirmPassword = document.getElementById('registerConfirmPassword').value;

    // Validation
    if (!isValidName(name)) {
        showError('Please enter full name (First and Last name with only letters)');
        return;
    }
    if (!isValidEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }
    if (!isAllowedEmailDomainForRegistration(email)) {
        showError('Please use an email from Gmail, Yahoo, or Outlook');
        return;
    }
    if (!isValidPhone(phone)) {
        showError('Please enter a valid 10-digit phone number');
        return;
    }
    if (password !== confirmPassword) {
        showError('Passwords do not match');
        return;
    }
    if (password.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }

    const { strength } = checkPasswordStrength(password);
    if (strength < 2) {
        showError('Please choose a stronger password');
        return;
    }

    try {
        const users = await getUsers();
        
        if (users.some(u => u.email === email)) {
            showError('Email already registered');
            return;
        }

        if (users.some(u => u.phone === phone)) {
            showError('Phone number already registered');
            return;
        }

        const userId = generateUserId();

        const newUser = {
            userId: userId,
            name: name,
            email: email,
            phone: phone,
            password: password,
            createdAt: new Date().toISOString()
        };

        const addedUser = await addUser(newUser);

        if (addedUser) {
            showSuccess('Account created successfully!');
            document.getElementById('userRegisterForm').reset();
            updatePasswordStrength('');
            
            // Show modal with user ID
            showUserIdModal(userId,200);
        }
    } catch (error) {
        console.error('Registration error:', error);
        showError('Registration failed. Please try again.');
    }
});

// Forgot Password Form
document.getElementById('forgotPasswordForm').addEventListener('submit', async function (e) {
    e.preventDefault();

    const email = document.getElementById('forgotEmail').value.trim();
    const newPassword = document.getElementById('newPassword').value;
    const confirmNewPassword = document.getElementById('confirmNewPassword').value;

    if (!isValidEmail(email)) {
        showError('Please enter a valid email address');
        return;
    }

    if (newPassword !== confirmNewPassword) {
        showError('Passwords do not match');
        return;
    }

    if (newPassword.length < 6) {
        showError('Password must be at least 6 characters long');
        return;
    }

    const { strength } = checkPasswordStrength(newPassword);
    if (strength < 2) {
        showError('Please choose a stronger password');
        return;
    }

    try {
        const users = await getUsers();
        const user = users.find(u => u.email === email);

        if (!user) {
            showError('No account found with this email address');
            return;
        }

        // Update the user with new password
        const updated = await updateUser(user, { password: newPassword });

        if (updated) {
            showSuccess('Password reset successful! You can now login.');
            document.getElementById('forgotPasswordForm').reset();
            setTimeout(() => {
                showLoginFromForgot();
                document.getElementById('loginUserId').value = user.userId;
            }, 2000);
        } else {
            showError('Failed to reset password. Please try again.');
        }
    } catch (error) {
        console.error('Password reset error:', error);
        showError('Password reset failed. Please try again.');
    }
});