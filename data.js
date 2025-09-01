// Sample data for charts and dashboard
const dashboardData = {
    // Revenue chart data
    revenue: {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        data: [1800, 2200, 1900, 2800, 2400, 3200, 2900],
        total: 12450,
        change: 8.5
    },
    
    // Order volume chart data
    orders: {
        labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
        data: [420, 380, 520, 527],
        total: 1847,
        change: 12.5
    },
    
    // Stats cards data
    stats: {
        totalUsers: { value: 2485, change: 17, trend: 'up' },
        systemFailures: { value: 48, change: 5, trend: 'down' },
        totalDeliveries: { value: 1756, change: 8, trend: 'neutral' },
        orders: { value: 324, change: 3, trend: 'up' }
    },
    
    // App usage status
    appUsage: {
        sessions: 10,
        avgTime: 100,
        currentUsers: 20,
        pageViews: 25
    },
    
    // Shipping status
    shipping: {
        pending: 10,
        inTransit: 20,
        delivered: 30,
        returnRate: 2
    },
    
    // Complaint categories
    complaints: [
        { category: 'Long Delivery Time', percentage: 5 },
        { category: 'Missing Items / Wrong Order', percentage: 25 },
        { category: 'Pricing Discrepancies', percentage: 30 },
        { category: 'Poor Quality Issues / Cold Food', percentage: 20 },
        { category: 'Website Issues', percentage: 30 }
    ],
    
    // Delivery performance
    delivery: {
        avgTime: { value: 2.4, unit: 'h', percentage: 75 },
        onTimeRate: { value: 90, unit: '%', percentage: 90 },
        totalDeliveries: { value: 1247, unit: '', percentage: 85 }
    },
    
    // Customer satisfaction
    satisfaction: {
        score: 4.6,
        reviews: 240,
        stars: 5
    },
    
    // Issue resolution
    resolution: {
        avgTime: 2.3,
        resolved24h: 95,
        issuesThisMonth: 142
    }
};

// Function to update chart data dynamically
function updateChartData(chartType, newData) {
    switch(chartType) {
        case 'revenue':
            dashboardData.revenue = { ...dashboardData.revenue, ...newData };
            updateRevenueChart();
            break;
        case 'orders':
            dashboardData.orders = { ...dashboardData.orders, ...newData };
            updateOrderChart();
            break;
        case 'stats':
            dashboardData.stats = { ...dashboardData.stats, ...newData };
            updateStatsCards();
            break;
        default:
            console.log('Unknown chart type:', chartType);
    }
}

// Function to add new data point to revenue chart
function addRevenueDataPoint(label, value) {
    dashboardData.revenue.labels.push(label);
    dashboardData.revenue.data.push(value);
    
    // Keep only last 7 days
    if (dashboardData.revenue.labels.length > 7) {
        dashboardData.revenue.labels.shift();
        dashboardData.revenue.data.shift();
    }
    
    // Recalculate total
    dashboardData.revenue.total = dashboardData.revenue.data.reduce((sum, val) => sum + val, 0);
    
    updateRevenueChart();
    updateStatsDisplay();
}

// Function to add new data point to order chart
function addOrderDataPoint(label, value) {
    dashboardData.orders.labels.push(label);
    dashboardData.orders.data.push(value);
    
    // Keep only last 4 weeks
    if (dashboardData.orders.labels.length > 4) {
        dashboardData.orders.labels.shift();
        dashboardData.orders.data.shift();
    }
    
    // Recalculate total
    dashboardData.orders.total = dashboardData.orders.data.reduce((sum, val) => sum + val, 0);
    
    updateOrderChart();
    updateStatsDisplay();
}

// Function to update stats display
function updateStatsDisplay() {
    // Update revenue display
    const revenueValue = document.querySelector('.chart-card .value');
    if (revenueValue) {
        revenueValue.textContent = `$${dashboardData.revenue.total.toLocaleString()}`;
    }
    
    // Update orders display
    const orderValue = document.querySelectorAll('.chart-card .value')[1];
    if (orderValue) {
        orderValue.textContent = dashboardData.orders.total.toLocaleString();
    }
}

// Export data for use in other files
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { dashboardData, updateChartData, addRevenueDataPoint, addOrderDataPoint };
}
