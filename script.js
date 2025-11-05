// Dashboard JavaScript
let originalDashboardContent = '';

document.addEventListener('DOMContentLoaded', function() {
    // Store original dashboard content
    const contentContainer = document.querySelector('.content');
    if (contentContainer) {
        originalDashboardContent = contentContainer.innerHTML;
    }
    
    // Initialize the dashboard
    initializeDashboard();
    initializeCharts();
    setupEventListeners();
});

function initializeDashboard() {
    // Add fade-in animation to stats cards
    const statCards = document.querySelectorAll('.stat-card');
    statCards.forEach((card, index) => {
        setTimeout(() => {
            card.classList.add('fade-in');
        }, index * 100);
    });

    // Update occupancy bars
    updateOccupancyBars();
    
    // Start real-time updates simulation
    startRealTimeUpdates();
}

function initializeCharts() {
    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Revenue (MK)',
                    data: [450000, 520000, 480000, 680000, 750000, 890000, 920000],
                    borderColor: '#22c55e',
                    backgroundColor: 'rgba(34, 197, 94, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4,
                    pointBackgroundColor: '#22c55e',
                    pointBorderColor: '#ffffff',
                    pointBorderWidth: 2,
                    pointRadius: 6,
                    pointHoverRadius: 8
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    },
                    tooltip: {
                        backgroundColor: 'rgba(0, 0, 0, 0.8)',
                        titleColor: '#ffffff',
                        bodyColor: '#ffffff',
                        borderColor: '#22c55e',
                        borderWidth: 1,
                        cornerRadius: 8,
                        displayColors: false,
                        callbacks: {
                            label: function(context) {
                                return 'Revenue: MK ' + context.parsed.y.toLocaleString();
                            }
                        }
                    }
                },
                scales: {
                    x: {
                        grid: {
                            display: false
                        },
                        border: {
                            display: false
                        },
                        ticks: {
                            color: '#64748b',
                            font: {
                                size: 12,
                                weight: '500'
                            }
                        }
                    },
                    y: {
                        grid: {
                            color: '#f1f5f9',
                            drawBorder: false
                        },
                        border: {
                            display: false
                        },
                        ticks: {
                            color: '#64748b',
                            font: {
                                size: 12,
                                weight: '500'
                            },
                            callback: function(value) {
                                return 'MK ' + (value / 1000) + 'K';
                            }
                        }
                    }
                },
                interaction: {
                    intersect: false,
                    mode: 'index'
                }
            }
        });
    }
}

function setupEventListeners() {
    // Sidebar navigation
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', function(e) {
            e.preventDefault();
            
            // Don't reload if already on the same page
            if (this.classList.contains('active')) {
                return;
            }
            
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            this.classList.add('active');
            
            // Update page title and content
            const pageName = this.dataset.page;
            updatePageTitle(pageName);
            loadPageContent(pageName);
            
            // Add slide-in animation
            const content = document.querySelector('.content');
            content.classList.remove('slide-in');
            setTimeout(() => {
                content.classList.add('slide-in');
            }, 10);
        });
    });

    // Sidebar toggle for mobile
    const sidebarToggle = document.querySelector('.sidebar-toggle');
    const sidebar = document.querySelector('.sidebar');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', function() {
            sidebar.classList.toggle('open');
        });
    }

    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !sidebarToggle.contains(e.target)) {
                sidebar.classList.remove('open');
            }
        }
    });

    // Chart filter
    const chartFilter = document.querySelector('.chart-filter');
    if (chartFilter) {
        chartFilter.addEventListener('change', function() {
            // Simulate chart data update
            updateChartData(this.value);
        });
    }

    // Search functionality
    const searchInput = document.querySelector('.search-box input');
    if (searchInput) {
        searchInput.addEventListener('input', function() {
            // Simulate search functionality
            console.log('Searching for:', this.value);
        });
    }
}

function updatePageTitle(pageName) {
    const pageTitle = document.querySelector('.page-title');
    const titles = {
        'dashboard': 'Dashboard Overview',
        'bookings': 'Bookings Management',
        'routes': 'Routes & Schedules',
        'buses': 'Fleet Management',
        'customers': 'Customer Management',
        'revenue': 'Revenue Analytics',
        'analytics': 'Business Analytics',
        'settings': 'System Settings'
    };
    
    if (pageTitle && titles[pageName]) {
        pageTitle.textContent = titles[pageName];
    }
}

function loadPageContent(pageName) {
    const contentContainer = document.querySelector('.content');
    const loadingIndicator = document.getElementById('loadingIndicator');
    
    // Show loading state
    contentContainer.classList.add('loading');
    if (loadingIndicator) {
        loadingIndicator.classList.add('show');
    }
    
    setTimeout(() => {
        if (pageName === 'dashboard') {
            // Restore original dashboard content
            contentContainer.innerHTML = originalDashboardContent;
            contentContainer.classList.remove('loading');
            
            // Re-initialize dashboard components
            initializeCharts();
            updateOccupancyBars();
            
            // Hide loading indicator
            if (loadingIndicator) {
                loadingIndicator.classList.remove('show');
            }
            
            // Add page enter animation
            contentContainer.classList.add('page-enter');
            cleanupAnimationClasses();
            return;
        }
        
        // Load page content from pages.js
        if (window.PageSystem && window.PageSystem.pageContent[pageName]) {
            contentContainer.innerHTML = window.PageSystem.pageContent[pageName];
            
            // Initialize page-specific animations
            window.PageSystem.initializePageAnimations();
            
            // Add breadcrumb
            addBreadcrumb(pageName);
            
            // Remove loading state
            contentContainer.classList.remove('loading');
            
            // Hide loading indicator
            if (loadingIndicator) {
                loadingIndicator.classList.remove('show');
            }
            
            // Add page enter animation
            contentContainer.classList.add('page-enter');
            cleanupAnimationClasses();
            
            // Initialize interactive elements
            initializePageInteractions(pageName);
        } else {
            // Fallback content for pages not yet implemented
            contentContainer.innerHTML = `
                <div class="page-header">
                    <div class="header-content">
                        <h2>${pageName.charAt(0).toUpperCase() + pageName.slice(1)}</h2>
                        <p>This page is under development</p>
                    </div>
                </div>
                <div class="coming-soon">
                    <div class="coming-soon-icon">
                        <i class="fas fa-tools"></i>
                    </div>
                    <h3>Coming Soon</h3>
                    <p>This feature is currently being developed and will be available soon.</p>
                </div>
            `;
            
            // Add breadcrumb
            addBreadcrumb(pageName);
            
            contentContainer.classList.remove('loading');
            
            // Hide loading indicator
            if (loadingIndicator) {
                loadingIndicator.classList.remove('show');
            }
            
            // Add page enter animation
            contentContainer.classList.add('page-enter');
            cleanupAnimationClasses();
        }
    }, 300); // Simulate loading time
}

function initializePageInteractions(pageName) {
    // Initialize page-specific interactions
    switch(pageName) {
        case 'bookings':
            initializeBookingsPage();
            break;
        case 'routes':
            initializeRoutesPage();
            break;
        case 'buses':
            initializeBusesPage();
            break;
        default:
            break;
    }
}

function initializeBookingsPage() {
    // Filter interactions
    const filterSelects = document.querySelectorAll('.filter-select');
    filterSelects.forEach(select => {
        select.addEventListener('change', function() {
            filterBookings();
        });
    });
    
    // Action button interactions
    const actionBtns = document.querySelectorAll('.action-btn');
    actionBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const action = this.classList.contains('view') ? 'view' : 
                          this.classList.contains('edit') ? 'edit' : 'delete';
            handleBookingAction(action, this.closest('tr'));
        });
    });
}

function initializeRoutesPage() {
    // Route card interactions
    const routeCards = document.querySelectorAll('.route-card');
    routeCards.forEach(card => {
        card.addEventListener('click', function() {
            showRouteDetails(this);
        });
    });
    
    // Time slot interactions
    const timeSlots = document.querySelectorAll('.time-slot');
    timeSlots.forEach(slot => {
        slot.addEventListener('click', function(e) {
            e.stopPropagation();
            this.classList.toggle('selected');
        });
    });
}

function initializeBusesPage() {
    // Bus card interactions
    const busCards = document.querySelectorAll('.bus-card');
    busCards.forEach(card => {
        card.addEventListener('click', function() {
            showBusDetails(this);
        });
    });
}

function filterBookings() {
    // Simulate filtering with loading animation
    const tableRows = document.querySelectorAll('.table-row');
    tableRows.forEach((row, index) => {
        row.style.opacity = '0.3';
        setTimeout(() => {
            row.style.opacity = '1';
            row.classList.add('slide-in-right');
        }, index * 50);
    });
}

function handleBookingAction(action, row) {
    const bookingId = row.querySelector('.booking-id').textContent;
    
    switch(action) {
        case 'view':
            showNotification(`Viewing details for ${bookingId}`, 'info');
            break;
        case 'edit':
            showNotification(`Editing ${bookingId}`, 'info');
            break;
        case 'delete':
            if(confirm(`Are you sure you want to cancel ${bookingId}?`)) {
                row.style.animation = 'fadeOut 0.3s ease-out forwards';
                setTimeout(() => row.remove(), 300);
                showNotification(`${bookingId} cancelled successfully`, 'success');
            }
            break;
    }
}

function showRouteDetails(card) {
    const routeName = card.querySelector('.route-cities').textContent.trim();
    showNotification(`Viewing details for ${routeName}`, 'info');
}

function showBusDetails(card) {
    const busId = card.querySelector('.bus-id').textContent;
    showNotification(`Viewing details for ${busId}`, 'info');
}

function addBreadcrumb(pageName) {
    const pageHeaders = document.querySelectorAll('.page-header');
    if (pageHeaders.length === 0) return;
    
    const pageNames = {
        'dashboard': 'Dashboard',
        'bookings': 'Bookings',
        'routes': 'Routes',
        'buses': 'Fleet',
        'customers': 'Customers',
        'revenue': 'Revenue',
        'analytics': 'Analytics',
        'settings': 'Settings'
    };
    
    const breadcrumb = document.createElement('div');
    breadcrumb.className = 'page-breadcrumb';
    breadcrumb.innerHTML = `
        <div class="breadcrumb-item">
            <i class="fas fa-home"></i>
            <span>Dashboard</span>
        </div>
        ${pageName !== 'dashboard' ? `
            <div class="breadcrumb-separator">
                <i class="fas fa-chevron-right"></i>
            </div>
            <div class="breadcrumb-item breadcrumb-current">
                <span>${pageNames[pageName] || pageName}</span>
            </div>
        ` : ''}
    `;
    
    // Insert breadcrumb before page header
    const firstHeader = pageHeaders[0];
    firstHeader.parentNode.insertBefore(breadcrumb, firstHeader);
}

function cleanupAnimationClasses() {
    // Remove animation classes after animation completes
    const content = document.querySelector('.content');
    if (content) {
        setTimeout(() => {
            content.classList.remove('page-enter');
        }, 400);
    }
}

function showNotification(message, type = 'info') {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-${type === 'success' ? 'check-circle' : type === 'error' ? 'exclamation-circle' : 'info-circle'}"></i>
            <span>${message}</span>
        </div>
        <button class="notification-close">
            <i class="fas fa-times"></i>
        </button>
    `;
    
    // Add to page
    document.body.appendChild(notification);
    
    // Animate in
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
    
    // Close button
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    });
}

function updateOccupancyBars() {
    const occupancyBars = document.querySelectorAll('.occupancy-bar');
    occupancyBars.forEach(bar => {
        const width = bar.style.width;
        bar.style.setProperty('--width', width);
    });
}

function updateChartData(period) {
    // Simulate different data based on selected period
    const data = {
        '7days': [450000, 520000, 480000, 680000, 750000, 890000, 920000],
        '30days': [2100000, 2300000, 2150000, 2800000, 2950000, 3200000, 3100000],
        '3months': [8500000, 9200000, 8800000, 10500000, 11200000, 12800000, 12400000]
    };
    
    // This would update the chart with new data
    console.log('Updating chart with period:', period);
}

function startRealTimeUpdates() {
    // Simulate real-time updates every 30 seconds
    setInterval(() => {
        updateRealtimeData();
    }, 30000);
}

function updateRealtimeData() {
    // Simulate updating various metrics
    updateStatCards();
    updateActivityFeed();
    updateFleetStatus();
}

function updateStatCards() {
    // Simulate small changes in stats
    const statValues = document.querySelectorAll('.stat-value');
    statValues.forEach(value => {
        if (value.textContent.includes('MK')) {
            // Update revenue with small random change
            const currentValue = parseFloat(value.textContent.replace(/[^\d]/g, ''));
            const change = (Math.random() - 0.5) * 50000; // ±25K change
            const newValue = Math.max(0, currentValue + change);
            value.textContent = 'MK ' + newValue.toLocaleString();
        } else if (value.textContent.includes('%')) {
            // Update percentage with small change
            const currentValue = parseFloat(value.textContent.replace('%', ''));
            const change = (Math.random() - 0.5) * 2; // ±1% change
            const newValue = Math.max(0, Math.min(100, currentValue + change));
            value.textContent = newValue.toFixed(1) + '%';
        }
    });
}

function updateActivityFeed() {
    // Add new activity items occasionally
    if (Math.random() < 0.3) { // 30% chance
        addNewActivity();
    }
}

function addNewActivity() {
    const activityList = document.querySelector('.activity-list');
    if (!activityList) return;

    const activities = [
        {
            title: 'New booking from Sarah Mwanza',
            details: 'Mzuzu → Lilongwe • Seat S15 • MK 40,000',
            status: 'confirmed',
            time: 'Just now'
        },
        {
            title: 'Payment received from James Phiri',
            details: 'Blantyre → Mzuzu • Seat S22 • MK 65,000',
            status: 'paid',
            time: 'Just now'
        },
        {
            title: 'Booking modified by Grace Banda',
            details: 'Lilongwe → Blantyre • Changed from S10 to S12',
            status: 'confirmed',
            time: 'Just now'
        }
    ];

    const randomActivity = activities[Math.floor(Math.random() * activities.length)];
    
    const activityItem = document.createElement('div');
    activityItem.className = 'activity-item fade-in';
    activityItem.innerHTML = `
        <div class="activity-icon">
            <i class="fas fa-ticket-alt"></i>
        </div>
        <div class="activity-content">
            <div class="activity-title">${randomActivity.title}</div>
            <div class="activity-details">${randomActivity.details}</div>
            <div class="activity-time">${randomActivity.time}</div>
        </div>
        <div class="activity-status ${randomActivity.status}">${randomActivity.status}</div>
    `;

    // Insert at the beginning
    activityList.insertBefore(activityItem, activityList.firstChild);

    // Remove last item if more than 5 items
    const items = activityList.querySelectorAll('.activity-item');
    if (items.length > 5) {
        activityList.removeChild(items[items.length - 1]);
    }
}

function updateFleetStatus() {
    // Simulate fleet status changes
    const fleetItems = document.querySelectorAll('.fleet-item');
    fleetItems.forEach(item => {
        if (Math.random() < 0.1) { // 10% chance of status change
            const occupancyBar = item.querySelector('.occupancy-bar');
            const occupancySpan = item.querySelector('.occupancy-indicator span');
            
            if (occupancyBar && occupancySpan) {
                const currentOccupancy = parseInt(occupancySpan.textContent.split('/')[0]);
                const maxCapacity = parseInt(occupancySpan.textContent.split('/')[1]);
                const change = Math.floor((Math.random() - 0.5) * 6); // ±3 passengers
                const newOccupancy = Math.max(0, Math.min(maxCapacity, currentOccupancy + change));
                const percentage = (newOccupancy / maxCapacity) * 100;
                
                occupancyBar.style.width = percentage + '%';
                occupancySpan.textContent = `${newOccupancy}/${maxCapacity}`;
            }
        }
    });
}

// Utility functions
function formatCurrency(amount) {
    return 'MK ' + amount.toLocaleString();
}

function formatTime(date) {
    return date.toLocaleTimeString('en-US', { 
        hour: 'numeric', 
        minute: '2-digit', 
        hour12: true 
    });
}

function getTimeAgo(date) {
    const now = new Date();
    const diff = now - date;
    const minutes = Math.floor(diff / 60000);
    
    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes} minutes ago`;
    
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours} hours ago`;
    
    const days = Math.floor(hours / 24);
    return `${days} days ago`;
}

// Add notification styles dynamically
const notificationStyles = `
.notification {
    position: fixed;
    top: 20px;
    right: 20px;
    background: white;
    border-radius: 0.75rem;
    box-shadow: 0 10px 25px rgba(0, 0, 0, 0.15);
    border-left: 4px solid #22c55e;
    padding: 1rem 1.5rem;
    display: flex;
    align-items: center;
    gap: 1rem;
    transform: translateX(400px);
    opacity: 0;
    transition: all 0.3s ease;
    z-index: 10000;
    max-width: 400px;
}

.notification.show {
    transform: translateX(0);
    opacity: 1;
}

.notification-success {
    border-left-color: #22c55e;
}

.notification-error {
    border-left-color: #ef4444;
}

.notification-info {
    border-left-color: #3b82f6;
}

.notification-content {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    flex: 1;
}

.notification-content i {
    color: #22c55e;
    font-size: 1.1rem;
}

.notification-error .notification-content i {
    color: #ef4444;
}

.notification-info .notification-content i {
    color: #3b82f6;
}

.notification-close {
    background: none;
    border: none;
    color: #64748b;
    cursor: pointer;
    padding: 0.25rem;
    border-radius: 0.25rem;
    transition: all 0.2s ease;
}

.notification-close:hover {
    background: #f1f5f9;
    color: #1e293b;
}

.coming-soon {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 4rem 2rem;
    text-align: center;
    background: white;
    border-radius: 1rem;
    box-shadow: 0 1px 3px rgba(0, 0, 0, 0.05);
}

.coming-soon-icon {
    width: 80px;
    height: 80px;
    background: linear-gradient(135deg, #22c55e, #16a34a);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 2rem;
    color: white;
    margin-bottom: 1.5rem;
    animation: pulse 2s infinite;
}

.coming-soon h3 {
    font-size: 1.5rem;
    font-weight: 700;
    color: #1e293b;
    margin-bottom: 0.5rem;
}

.coming-soon p {
    color: #64748b;
    font-size: 1rem;
}

@keyframes fadeOut {
    to {
        opacity: 0;
        transform: translateX(20px);
    }
}
`;

// Inject styles
const styleSheet = document.createElement('style');
styleSheet.textContent = notificationStyles;
document.head.appendChild(styleSheet);

// Export functions for potential use in other modules
window.DashboardApp = {
    updateStatCards,
    updateChartData,
    formatCurrency,
    formatTime,
    getTimeAgo,
    loadPageContent,
    showNotification
};
