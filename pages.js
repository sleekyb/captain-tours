// Page content and navigation system
const pageContent = {
    bookings: `
        <div class="page-header">
            <div class="header-content">
                <h2>Bookings Management</h2>
                <p>Manage all customer bookings and reservations</p>
            </div>
            <div class="header-actions">
                <button class="btn btn-secondary">
                    <i class="fas fa-download"></i>
                    Export
                </button>
                <button class="btn btn-primary">
                    <i class="fas fa-plus"></i>
                    New Booking
                </button>
            </div>
        </div>

        <div class="filters-section">
            <div class="filter-group">
                <select class="filter-select">
                    <option>All Status</option>
                    <option>Confirmed</option>
                    <option>Pending</option>
                    <option>Cancelled</option>
                </select>
                <select class="filter-select">
                    <option>All Routes</option>
                    <option>Lilongwe → Blantyre</option>
                    <option>Blantyre → Lilongwe</option>
                    <option>Lilongwe → Mzuzu</option>
                </select>
                <input type="date" class="filter-date" value="2024-11-05">
                <button class="btn btn-outline">Reset Filters</button>
            </div>
        </div>

        <div class="bookings-table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Booking ID</th>
                        <th>Customer</th>
                        <th>Route</th>
                        <th>Date & Time</th>
                        <th>Seats</th>
                        <th>Amount</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="table-row">
                        <td><span class="booking-id">BK001247</span></td>
                        <td>
                            <div class="customer-info">
                                <div class="customer-name">John Banda</div>
                                <div class="customer-phone">+265 991 234 567</div>
                            </div>
                        </td>
                        <td>Lilongwe → Blantyre</td>
                        <td>
                            <div class="datetime-info">
                                <div class="date">Nov 6, 2024</div>
                                <div class="time">08:00 AM</div>
                            </div>
                        </td>
                        <td><span class="seat-numbers">S24, S25</span></td>
                        <td><span class="amount">MK 80,000</span></td>
                        <td><span class="status confirmed">Confirmed</span></td>
                        <td>
                            <div class="action-buttons">
                                <button class="action-btn view" title="View Details">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <button class="action-btn edit" title="Edit">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="action-btn delete" title="Cancel">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                    <tr class="table-row">
                        <td><span class="booking-id">BK001246</span></td>
                        <td>
                            <div class="customer-info">
                                <div class="customer-name">Mary Phiri</div>
                                <div class="customer-phone">+265 888 765 432</div>
                            </div>
                        </td>
                        <td>Blantyre → Mzuzu</td>
                        <td>
                            <div class="datetime-info">
                                <div class="date">Nov 6, 2024</div>
                                <div class="time">10:00 AM</div>
                            </div>
                        </td>
                        <td><span class="seat-numbers">S12</span></td>
                        <td><span class="amount">MK 65,000</span></td>
                        <td><span class="status pending">Pending</span></td>
                        <td>
                            <div class="action-buttons">
                                <button class="action-btn view" title="View Details">
                                    <i class="fas fa-eye"></i>
                                </button>
                                <button class="action-btn edit" title="Edit">
                                    <i class="fas fa-edit"></i>
                                </button>
                                <button class="action-btn delete" title="Cancel">
                                    <i class="fas fa-times"></i>
                                </button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>

        <div class="pagination">
            <button class="page-btn" disabled>Previous</button>
            <span class="page-numbers">
                <button class="page-btn active">1</button>
                <button class="page-btn">2</button>
                <button class="page-btn">3</button>
            </span>
            <button class="page-btn">Next</button>
        </div>
    `,

    routes: `
        <div class="page-header">
            <div class="header-content">
                <h2>Routes & Schedules</h2>
                <p>Manage bus routes and departure schedules</p>
            </div>
            <div class="header-actions">
                <button class="btn btn-secondary">
                    <i class="fas fa-calendar"></i>
                    Schedule View
                </button>
                <button class="btn btn-primary">
                    <i class="fas fa-plus"></i>
                    Add Route
                </button>
            </div>
        </div>

        <div class="routes-grid">
            <div class="route-card">
                <div class="route-header">
                    <div class="route-cities">
                        <div class="city-info">
                            <span class="city-code">LL</span>
                            <span class="city-name">Lilongwe</span>
                        </div>
                        <div class="route-arrow">
                            <i class="fas fa-arrow-right"></i>
                        </div>
                        <div class="city-info">
                            <span class="city-code">BT</span>
                            <span class="city-name">Blantyre</span>
                        </div>
                    </div>
                    <div class="route-status active">Active</div>
                </div>
                <div class="route-details">
                    <div class="detail-item">
                        <i class="fas fa-clock"></i>
                        <span>3h 30m</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-money-bill"></i>
                        <span>MK 40,000</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-route"></i>
                        <span>280 km</span>
                    </div>
                </div>
                <div class="schedule-times">
                    <div class="time-slot">06:00</div>
                    <div class="time-slot">08:00</div>
                    <div class="time-slot">10:00</div>
                    <div class="time-slot">12:00</div>
                    <div class="time-slot">14:00</div>
                    <div class="time-slot">16:00</div>
                </div>
                <div class="route-actions">
                    <button class="btn btn-sm btn-outline">Edit Schedule</button>
                    <button class="btn btn-sm btn-primary">View Details</button>
                </div>
            </div>

            <div class="route-card">
                <div class="route-header">
                    <div class="route-cities">
                        <div class="city-info">
                            <span class="city-code">BT</span>
                            <span class="city-name">Blantyre</span>
                        </div>
                        <div class="route-arrow">
                            <i class="fas fa-arrow-right"></i>
                        </div>
                        <div class="city-info">
                            <span class="city-code">LL</span>
                            <span class="city-name">Lilongwe</span>
                        </div>
                    </div>
                    <div class="route-status active">Active</div>
                </div>
                <div class="route-details">
                    <div class="detail-item">
                        <i class="fas fa-clock"></i>
                        <span>3h 30m</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-money-bill"></i>
                        <span>MK 40,000</span>
                    </div>
                    <div class="detail-item">
                        <i class="fas fa-route"></i>
                        <span>280 km</span>
                    </div>
                </div>
                <div class="schedule-times">
                    <div class="time-slot">06:30</div>
                    <div class="time-slot">08:30</div>
                    <div class="time-slot">10:30</div>
                    <div class="time-slot">12:30</div>
                    <div class="time-slot">14:30</div>
                    <div class="time-slot">16:30</div>
                </div>
                <div class="route-actions">
                    <button class="btn btn-sm btn-outline">Edit Schedule</button>
                    <button class="btn btn-sm btn-primary">View Details</button>
                </div>
            </div>
        </div>
    `,

    buses: `
        <div class="page-header">
            <div class="header-content">
                <h2>Fleet Management</h2>
                <p>Monitor and manage your bus fleet</p>
            </div>
            <div class="header-actions">
                <button class="btn btn-secondary">
                    <i class="fas fa-map"></i>
                    Live Map
                </button>
                <button class="btn btn-primary">
                    <i class="fas fa-plus"></i>
                    Add Bus
                </button>
            </div>
        </div>

        <div class="fleet-stats">
            <div class="fleet-stat-card">
                <div class="stat-icon active">
                    <i class="fas fa-bus"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">12</div>
                    <div class="stat-label">Active Buses</div>
                </div>
            </div>
            <div class="fleet-stat-card">
                <div class="stat-icon maintenance">
                    <i class="fas fa-wrench"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">2</div>
                    <div class="stat-label">In Maintenance</div>
                </div>
            </div>
            <div class="fleet-stat-card">
                <div class="stat-icon available">
                    <i class="fas fa-check-circle"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">8</div>
                    <div class="stat-label">Available</div>
                </div>
            </div>
        </div>

        <div class="buses-grid">
            <div class="bus-card active">
                <div class="bus-header">
                    <div class="bus-id">CG-001</div>
                    <div class="bus-status-badge active">Active</div>
                </div>
                <div class="bus-info">
                    <div class="info-row">
                        <span class="label">Route:</span>
                        <span class="value">Lilongwe → Blantyre</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Driver:</span>
                        <span class="value">James Mwale</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Departure:</span>
                        <span class="value">08:00 AM</span>
                    </div>
                </div>
                <div class="occupancy-info">
                    <div class="occupancy-label">Occupancy</div>
                    <div class="occupancy-visual">
                        <div class="occupancy-bar">
                            <div class="occupancy-fill" style="width: 78%"></div>
                        </div>
                        <span class="occupancy-text">47/60</span>
                    </div>
                </div>
                <div class="bus-actions">
                    <button class="btn btn-sm btn-outline">Track</button>
                    <button class="btn btn-sm btn-primary">Details</button>
                </div>
            </div>

            <div class="bus-card maintenance">
                <div class="bus-header">
                    <div class="bus-id">CG-003</div>
                    <div class="bus-status-badge maintenance">Maintenance</div>
                </div>
                <div class="bus-info">
                    <div class="info-row">
                        <span class="label">Service Type:</span>
                        <span class="value">Routine Check</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Mechanic:</span>
                        <span class="value">Peter Banda</span>
                    </div>
                    <div class="info-row">
                        <span class="label">Est. Complete:</span>
                        <span class="value">Nov 7, 2024</span>
                    </div>
                </div>
                <div class="maintenance-progress">
                    <div class="progress-label">Progress</div>
                    <div class="progress-bar">
                        <div class="progress-fill" style="width: 65%"></div>
                    </div>
                    <span class="progress-text">65%</span>
                </div>
                <div class="bus-actions">
                    <button class="btn btn-sm btn-outline">Update</button>
                    <button class="btn btn-sm btn-primary">Details</button>
                </div>
            </div>
        </div>
    `,

    customers: `
        <div class="page-header">
            <div class="header-content">
                <h2>Customer Management</h2>
                <p>Manage customer accounts and profiles</p>
            </div>
            <div class="header-actions">
                <button class="btn btn-secondary">
                    <i class="fas fa-download"></i>
                    Export
                </button>
                <button class="btn btn-primary">
                    <i class="fas fa-plus"></i>
                    Add Customer
                </button>
            </div>
        </div>

        <div class="customer-stats">
            <div class="customer-stat-card">
                <div class="stat-icon">
                    <i class="fas fa-users"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">3,842</div>
                    <div class="stat-label">Total Customers</div>
                </div>
            </div>
            <div class="customer-stat-card">
                <div class="stat-icon">
                    <i class="fas fa-user-plus"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">127</div>
                    <div class="stat-label">New This Month</div>
                </div>
            </div>
            <div class="customer-stat-card">
                <div class="stat-icon">
                    <i class="fas fa-star"></i>
                </div>
                <div class="stat-info">
                    <div class="stat-number">1,245</div>
                    <div class="stat-label">VIP Customers</div>
                </div>
            </div>
        </div>

        <div class="customer-table-container">
            <table class="data-table">
                <thead>
                    <tr>
                        <th>Customer</th>
                        <th>Phone</th>
                        <th>Total Bookings</th>
                        <th>Total Spent</th>
                        <th>Status</th>
                        <th>Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <tr class="table-row">
                        <td>
                            <div class="customer-profile">
                                <div class="customer-avatar">JB</div>
                                <div class="customer-details">
                                    <div class="customer-name">John Banda</div>
                                    <div class="customer-email">john.banda@email.com</div>
                                </div>
                            </div>
                        </td>
                        <td>+265 991 234 567</td>
                        <td>24</td>
                        <td>MK 960,000</td>
                        <td><span class="status vip">VIP</span></td>
                        <td>
                            <div class="action-buttons">
                                <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                <button class="action-btn edit"><i class="fas fa-edit"></i></button>
                            </div>
                        </td>
                    </tr>
                    <tr class="table-row">
                        <td>
                            <div class="customer-profile">
                                <div class="customer-avatar">MP</div>
                                <div class="customer-details">
                                    <div class="customer-name">Mary Phiri</div>
                                    <div class="customer-email">mary.phiri@email.com</div>
                                </div>
                            </div>
                        </td>
                        <td>+265 888 765 432</td>
                        <td>8</td>
                        <td>MK 320,000</td>
                        <td><span class="status regular">Regular</span></td>
                        <td>
                            <div class="action-buttons">
                                <button class="action-btn view"><i class="fas fa-eye"></i></button>
                                <button class="action-btn edit"><i class="fas fa-edit"></i></button>
                            </div>
                        </td>
                    </tr>
                </tbody>
            </table>
        </div>
    `,

    revenue: `
        <div class="page-header">
            <div class="header-content">
                <h2>Revenue Analytics</h2>
                <p>Track financial performance and revenue trends</p>
            </div>
            <div class="header-actions">
                <button class="btn btn-secondary">
                    <i class="fas fa-calendar"></i>
                    Date Range
                </button>
                <button class="btn btn-primary">
                    <i class="fas fa-download"></i>
                    Export Report
                </button>
            </div>
        </div>

        <div class="revenue-overview">
            <div class="revenue-card">
                <div class="revenue-header">
                    <h3>Total Revenue</h3>
                    <div class="revenue-period">This Month</div>
                </div>
                <div class="revenue-amount">MK 5,395,700</div>
                <div class="revenue-change positive">
                    <i class="fas fa-arrow-up"></i>
                    +12.5% from last month
                </div>
            </div>
            <div class="revenue-card">
                <div class="revenue-header">
                    <h3>Average Booking Value</h3>
                    <div class="revenue-period">This Month</div>
                </div>
                <div class="revenue-amount">MK 43,250</div>
                <div class="revenue-change positive">
                    <i class="fas fa-arrow-up"></i>
                    +5.2% from last month
                </div>
            </div>
        </div>

        <div class="revenue-chart-container">
            <div class="chart-header">
                <h3>Revenue Breakdown by Route</h3>
            </div>
            <div class="route-revenue-grid">
                <div class="route-revenue-item">
                    <div class="route-name">Lilongwe → Blantyre</div>
                    <div class="route-revenue">MK 2,180,000</div>
                    <div class="route-percentage">40.4%</div>
                </div>
                <div class="route-revenue-item">
                    <div class="route-name">Blantyre → Lilongwe</div>
                    <div class="route-revenue">MK 1,920,000</div>
                    <div class="route-percentage">35.6%</div>
                </div>
                <div class="route-revenue-item">
                    <div class="route-name">Lilongwe → Mzuzu</div>
                    <div class="route-revenue">MK 748,000</div>
                    <div class="route-percentage">13.9%</div>
                </div>
                <div class="route-revenue-item">
                    <div class="route-name">Mzuzu → Lilongwe</div>
                    <div class="route-revenue">MK 547,700</div>
                    <div class="route-percentage">10.1%</div>
                </div>
            </div>
        </div>
    `,

    analytics: `
        <div class="page-header">
            <div class="header-content">
                <h2>Business Analytics</h2>
                <p>Comprehensive insights and performance metrics</p>
            </div>
            <div class="header-actions">
                <button class="btn btn-secondary">
                    <i class="fas fa-filter"></i>
                    Filters
                </button>
                <button class="btn btn-primary">
                    <i class="fas fa-chart-line"></i>
                    Generate Report
                </button>
            </div>
        </div>

        <div class="analytics-grid">
            <div class="analytics-card">
                <div class="analytics-header">
                    <h3>Peak Hours</h3>
                    <i class="fas fa-clock"></i>
                </div>
                <div class="peak-hours">
                    <div class="hour-slot">
                        <span class="hour">08:00 AM</span>
                        <div class="hour-bar" style="width: 85%"></div>
                        <span class="bookings">342</span>
                    </div>
                    <div class="hour-slot">
                        <span class="hour">10:00 AM</span>
                        <div class="hour-bar" style="width: 72%"></div>
                        <span class="bookings">289</span>
                    </div>
                    <div class="hour-slot">
                        <span class="hour">02:00 PM</span>
                        <div class="hour-bar" style="width: 68%"></div>
                        <span class="bookings">273</span>
                    </div>
                </div>
            </div>

            <div class="analytics-card">
                <div class="analytics-header">
                    <h3>Customer Satisfaction</h3>
                    <i class="fas fa-smile"></i>
                </div>
                <div class="satisfaction-score">
                    <div class="score-circle">
                        <span class="score">4.7</span>
                        <span class="score-max">/5.0</span>
                    </div>
                    <div class="satisfaction-details">
                        <div class="satisfaction-item">
                            <span class="rating">5★</span>
                            <div class="rating-bar" style="width: 68%"></div>
                            <span class="count">68%</span>
                        </div>
                        <div class="satisfaction-item">
                            <span class="rating">4★</span>
                            <div class="rating-bar" style="width: 22%"></div>
                            <span class="count">22%</span>
                        </div>
                        <div class="satisfaction-item">
                            <span class="rating">3★</span>
                            <div class="rating-bar" style="width: 8%"></div>
                            <span class="count">8%</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    `,

    settings: `
        <div class="page-header">
            <div class="header-content">
                <h2>System Settings</h2>
                <p>Configure application settings and preferences</p>
            </div>
            <div class="header-actions">
                <button class="btn btn-secondary">
                    <i class="fas fa-undo"></i>
                    Reset
                </button>
                <button class="btn btn-primary">
                    <i class="fas fa-save"></i>
                    Save Changes
                </button>
            </div>
        </div>

        <div class="settings-grid">
            <div class="settings-section">
                <h3>General Settings</h3>
                <div class="setting-item">
                    <label>Company Name</label>
                    <input type="text" value="Captain GO" class="setting-input">
                </div>
                <div class="setting-item">
                    <label>Default Currency</label>
                    <select class="setting-select">
                        <option selected>MWK (Malawian Kwacha)</option>
                        <option>USD (US Dollar)</option>
                    </select>
                </div>
                <div class="setting-item">
                    <label>Time Zone</label>
                    <select class="setting-select">
                        <option selected>Africa/Blantyre</option>
                        <option>UTC</option>
                    </select>
                </div>
            </div>

            <div class="settings-section">
                <h3>Booking Settings</h3>
                <div class="setting-item">
                    <label>Advance Booking Days</label>
                    <input type="number" value="30" class="setting-input">
                </div>
                <div class="setting-item">
                    <label>Cancellation Window (hours)</label>
                    <input type="number" value="24" class="setting-input">
                </div>
                <div class="setting-toggle">
                    <label>Allow Online Payments</label>
                    <div class="toggle-switch active">
                        <div class="toggle-slider"></div>
                    </div>
                </div>
            </div>

            <div class="settings-section">
                <h3>Notifications</h3>
                <div class="setting-toggle">
                    <label>Email Notifications</label>
                    <div class="toggle-switch active">
                        <div class="toggle-slider"></div>
                    </div>
                </div>
                <div class="setting-toggle">
                    <label>SMS Notifications</label>
                    <div class="toggle-switch active">
                        <div class="toggle-slider"></div>
                    </div>
                </div>
                <div class="setting-toggle">
                    <label>Push Notifications</label>
                    <div class="toggle-switch">
                        <div class="toggle-slider"></div>
                    </div>
                </div>
            </div>
        </div>
    `
};

// Enhanced animations and interactions
function initializePageAnimations() {
    // Add stagger animation to cards
    const cards = document.querySelectorAll('.stat-card, .route-card, .bus-card, .table-row');
    cards.forEach((card, index) => {
        card.style.animationDelay = `${index * 0.1}s`;
        card.classList.add('fade-in-up');
    });

    // Add hover effects to interactive elements
    addHoverEffects();
    
    // Initialize button animations
    initializeButtonAnimations();
    
    // Add loading states
    initializeLoadingStates();
}

function addHoverEffects() {
    // Card hover effects
    const cards = document.querySelectorAll('.stat-card, .route-card, .bus-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.classList.add('hover-lift');
        });
        
        card.addEventListener('mouseleave', function() {
            this.classList.remove('hover-lift');
        });
    });

    // Button hover effects
    const buttons = document.querySelectorAll('.btn, .action-btn');
    buttons.forEach(button => {
        button.addEventListener('mouseenter', function() {
            this.classList.add('btn-hover');
        });
        
        button.addEventListener('mouseleave', function() {
            this.classList.remove('btn-hover');
        });
    });
}

function initializeButtonAnimations() {
    const buttons = document.querySelectorAll('.btn, .action-btn');
    buttons.forEach(button => {
        button.addEventListener('click', function(e) {
            // Ripple effect
            const ripple = document.createElement('span');
            ripple.classList.add('ripple');
            
            const rect = this.getBoundingClientRect();
            const size = Math.max(rect.width, rect.height);
            const x = e.clientX - rect.left - size / 2;
            const y = e.clientY - rect.top - size / 2;
            
            ripple.style.width = ripple.style.height = size + 'px';
            ripple.style.left = x + 'px';
            ripple.style.top = y + 'px';
            
            this.appendChild(ripple);
            
            setTimeout(() => {
                ripple.remove();
            }, 600);
        });
    });
}

function initializeLoadingStates() {
    // Simulate loading for data tables
    const tables = document.querySelectorAll('.data-table');
    tables.forEach(table => {
        const rows = table.querySelectorAll('tbody tr');
        rows.forEach((row, index) => {
            row.style.opacity = '0';
            setTimeout(() => {
                row.style.opacity = '1';
                row.classList.add('slide-in-right');
            }, index * 100);
        });
    });
}

// Export for use in main script
window.PageSystem = {
    pageContent,
    initializePageAnimations,
    addHoverEffects,
    initializeButtonAnimations,
    initializeLoadingStates
};
