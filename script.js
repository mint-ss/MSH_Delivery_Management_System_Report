// Global chart instances
let revenueChart, orderChart, deliveryChart1, deliveryChart2, deliveryChart3;

// Initialize dashboard when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
    initializeSidebar();
    initializeCharts();
    initializeInteractivity();
    
    // Add some demo functionality
    setupDemoButtons();
});

// Sidebar functionality
function initializeSidebar() {
    const menuToggle = document.getElementById('menuToggle');
    const sidebar = document.getElementById('sidebar');
    const mainContent = document.querySelector('.main-content');
    
    menuToggle.addEventListener('click', function() {
        sidebar.classList.toggle('active');
        mainContent.classList.toggle('sidebar-open');
    });
    
    // Close sidebar when clicking outside on mobile
    document.addEventListener('click', function(e) {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !menuToggle.contains(e.target)) {
                sidebar.classList.remove('active');
                mainContent.classList.remove('sidebar-open');
            }
        }
    });
}

// Initialize all charts
function initializeCharts() {
    createRevenueChart();
    createOrderChart();
    createDeliveryCharts();
}

// Revenue bar chart
function createRevenueChart() {
    const ctx = document.getElementById('revenueChart').getContext('2d');
    
    revenueChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: dashboardData.revenue.labels,
            datasets: [{
                data: dashboardData.revenue.data,
                backgroundColor: '#8b5cf6',
                borderRadius:10,
                borderSkipped: false,
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 13,
                            family: 'Arial',
                            // weight:'bold'

                        
                        },
                        color: '#0000009a',
                        padding:5
                    }
                    
                    
                },
                y: {
                    display: false,
                    grid: {
                        display: false
                    }
                }
            },
            elements: {
                bar: {
                    borderRadius: 4
                }
            }
        }
    });
}

// Order volume area chart
function createOrderChart() {
    const ctx = document.getElementById('orderChart').getContext('2d');
    
    orderChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dashboardData.orders.labels,
            datasets: [{
                data: dashboardData.orders.data,
                borderColor: '#8b5cf6',
                backgroundColor: 'rgba(139, 92, 246, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 2,
                pointBackgroundColor: '#8b5cf6',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    grid: {
                        display: false
                    },
                    ticks: {
                        font: {
                            size: 13,
                            family: 'Arial',
                            // weight:'bold'

                        
                        },
                        color: '#0000009a',
                        padding:5
                    }
                },
                y: {
                    display: false,
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

// Delivery performance circular charts
function createDeliveryCharts() {
    const deliveryData = dashboardData.delivery;
    
    // Chart 1 - Average Delivery Time
    createCircularChart('deliveryChart1', deliveryData.avgTime.percentage, '#10b981');
    
    // Chart 2 - On-Time Rate
    createCircularChart('deliveryChart2', deliveryData.onTimeRate.percentage, '#3b82f6');
    
    // Chart 3 - Total Deliveries
    createCircularChart('deliveryChart3', deliveryData.totalDeliveries.percentage, '#f59e0b');
}

// Create circular progress chart
function createCircularChart(canvasId, percentage, color) {
    const canvas = document.getElementById(canvasId);
    const ctx = canvas.getContext('2d');
    
    new Chart(ctx, {
        type: 'doughnut',
        data: {
            datasets: [{
                data: [percentage, 100 - percentage],
                backgroundColor: [color, '#f3f4f6'],
                borderWidth: 0,
                cutout: '75%'
            }]
        },
        options: {
            responsive: false,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    enabled: false
                }
            }
        }
    });
}

// Update chart functions
function updateRevenueChart() {
    if (revenueChart) {
        revenueChart.data.labels = dashboardData.revenue.labels;
        revenueChart.data.datasets[0].data = dashboardData.revenue.data;
        revenueChart.update('active');
    }
}

function updateOrderChart() {
    if (orderChart) {
        orderChart.data.labels = dashboardData.orders.labels;
        orderChart.data.datasets[0].data = dashboardData.orders.data;
        orderChart.update('active');
    }
}

// Initialize interactivity
function initializeInteractivity() {
    // Add task functionality
    const addTaskBtn = document.querySelector('.add-task-btn');
    const todoList = document.querySelector('.todo-list');
    
    addTaskBtn.addEventListener('click', function() {
        const taskText = prompt('Enter new task:');
        if (taskText) {
            addNewTask(taskText);
        }
    });
    
    // Todo checkbox functionality
    document.addEventListener('change', function(e) {
        if (e.target.classList.contains('todo-checkbox')) {
            const todoItem = e.target.closest('.todo-item');
            const todoText = todoItem.querySelector('.todo-text');
            
            if (e.target.checked) {
                todoText.style.textDecoration = 'line-through';
                todoText.style.opacity = '0.6';
            } else {
                todoText.style.textDecoration = 'none';
                todoText.style.opacity = '1';
            }
        }
    });
    
    // Period selector functionality
    const periodSelect = document.querySelector('.period-select');
    if (periodSelect) {
        periodSelect.addEventListener('change', function() {
            // Simulate data change based on period
            updateComplaintData(this.value);
        });
    }
    
    // Add card functionality
    const addCard = document.querySelector('.add-card');
    addCard.addEventListener('click', function() {
        alert('Add new stat card functionality would be implemented here');
    });
}

// Add new task to todo list
function addNewTask(taskText) {
    const todoList = document.querySelector('.todo-list');
    const taskItem = document.createElement('div');
    taskItem.className = 'todo-item';
    
    taskItem.innerHTML = `
        <input type="checkbox" class="todo-checkbox">
        <span class="todo-text">${taskText}</span>
        <button class="todo-menu" onclick="removeTask(this)">⋯</button>
    `;
    
    todoList.appendChild(taskItem);
}

// Remove task
function removeTask(button) {
    const taskItem = button.closest('.todo-item');
    if (confirm('Remove this task?')) {
        taskItem.remove();
    }
}

// Update complaint data based on period
function updateComplaintData(period) {
    const complaintItems = document.querySelectorAll('.complaint-item');
    
    // Simulate different data for different periods
    const periodData = {
        'Today': [3, 15, 20, 12, 18],
        'This Week': [5, 25, 30, 20, 30],
        'This Month': [8, 35, 40, 28, 42]
    };
    
    const data = periodData[period] || periodData['Today'];
    
    complaintItems.forEach((item, index) => {
        if (data[index]) {
            const fill = item.querySelector('.complaint-fill');
            const percent = item.querySelector('.complaint-percent');
            
            fill.style.width = `${data[index]}%`;
            percent.textContent = `${data[index]}%`;
        }
    });
}

// Demo functionality for testing
function setupDemoButtons() {
    // Add demo controls (hidden by default, can be shown for testing)
    const demoControls = document.createElement('div');
    demoControls.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: white;
        padding: 15px;
        border-radius: 8px;
        box-shadow: 0 4px 12px rgba(0,0,0,0.15);
        display: none;
        z-index: 1000;
        font-size: 12px;
    `;
    
    demoControls.innerHTML = `
        <h4 style="margin-bottom: 10px;">Demo Controls</h4>
        <button onclick="addRandomRevenueData()" style="margin: 2px; padding: 5px 8px; font-size: 11px;">Add Revenue Data</button><br>
        <button onclick="addRandomOrderData()" style="margin: 2px; padding: 5px 8px; font-size: 11px;">Add Order Data</button><br>
        <button onclick="updateRandomStats()" style="margin: 2px; padding: 5px 8px; font-size: 11px;">Update Stats</button><br>
        <button onclick="toggleDemoControls()" style="margin: 2px; padding: 5px 8px; font-size: 11px;">Hide</button>
    `;
    
    document.body.appendChild(demoControls);
    
    // Show demo controls on double-click (for testing)
    document.addEventListener('dblclick', function(e) {
        if (e.ctrlKey) {
            demoControls.style.display = demoControls.style.display === 'none' ? 'block' : 'none';
        }
    });
}

// Demo functions for testing chart updates
function addRandomRevenueData() {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const randomDay = days[Math.floor(Math.random() * days.length)];
    const randomValue = Math.floor(Math.random() * 2000) + 1500;
    
    addRevenueDataPoint(randomDay, randomValue);
}

function addRandomOrderData() {
    const weeks = ['Week 1', 'Week 2', 'Week 3', 'Week 4', 'Week 5'];
    const randomWeek = weeks[Math.floor(Math.random() * weeks.length)];
    const randomValue = Math.floor(Math.random() * 300) + 200;
    
    addOrderDataPoint(randomWeek, randomValue);
}

function updateRandomStats() {
    // Update stat cards with random values
    const statCards = document.querySelectorAll('.stat-value');
    statCards.forEach(card => {
        const currentValue = parseInt(card.textContent.replace(/,/g, ''));
        const change = Math.floor(Math.random() * 200) - 100; // -100 to +100
        const newValue = Math.max(0, currentValue + change);
        card.textContent = newValue.toLocaleString();
    });
}

function toggleDemoControls() {
    const demoControls = document.querySelector('div[style*="position: fixed"]');
    if (demoControls) {
        demoControls.style.display = 'none';
    }
}

// Utility functions for external data updates
window.updateDashboardData = {
    revenue: addRevenueDataPoint,
    orders: addOrderDataPoint,
    stats: updateRandomStats,
    complaints: updateComplaintData
};

// Handle window resize
window.addEventListener('resize', function() {
    if (revenueChart) revenueChart.resize();
    if (orderChart) orderChart.resize();
});

// Export functions for external use
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        updateRevenueChart,
        updateOrderChart,
        addRevenueDataPoint,
        addOrderDataPoint,
        updateRandomStats
    };
}
