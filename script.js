document.addEventListener('DOMContentLoaded', function() {
    // Get user role from URL parameter
    const urlParams = new URLSearchParams(window.location.search);
    const userRole = urlParams.get('role') || 'Investor';
    
    // Update user role display
    document.getElementById('userRole').textContent = `Welcome, ${userRole.charAt(0).toUpperCase() + userRole.slice(1)}`;
    
    // Tab functionality
    const tabs = document.querySelectorAll('.nav-tab');
    const tabContents = document.querySelectorAll('.tab-content');
    
    tabs.forEach(tab => {
        tab.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Remove active class from all tabs and contents
            tabs.forEach(t => t.classList.remove('active'));
            tabContents.forEach(c => c.classList.remove('active'));
            
            // Add active class to clicked tab
            this.classList.add('active');
            
            // Show corresponding tab content
            const tabId = this.getAttribute('data-tab');
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Form submission handling
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            showNotification('Form submitted successfully! (This is a demo)', 'success');
        });
    });
    
    // Register button handling
    const registerBtns = document.querySelectorAll('.register-btn');
    registerBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            showNotification('Registration form would open here! (This is a demo)', 'success');
        });
    });
    
    // Logout functionality
    const logoutBtn = document.getElementById('logoutBtn');
    logoutBtn.addEventListener('click', function() {
        showNotification('Logging out...', 'success');
        setTimeout(() => {
            // In a real application, you would redirect to a login page
            // For this demo, we'll just log to the console.
            console.log("Redirecting to login.html");
            // window.location.href = 'login.html'; 
        }, 1500);
    });
    
    // Show notification function
    function showNotification(message, type) {
        const notification = document.getElementById('notification');
        notification.textContent = message;
        notification.className = `notification ${type}`;
        notification.classList.add('show');
        
        setTimeout(() => {
            notification.classList.remove('show');
        }, 3000);
    }
});