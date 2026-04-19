// ========================================
// APP.JS - Main JavaScript for LegalHub
// ========================================

// ===== LOCAL STORAGE HELPERS =====

function getData(key) {
  var data = localStorage.getItem(key);
  if (data) {
    return JSON.parse(data);
  }
  return null;
}

function saveData(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function removeData(key) {
  localStorage.removeItem(key);
}


// ===== AUTHENTICATION =====

function signup(email, password) {
  var users = getData('registeredUsers') || [];

  // Check if user already exists
  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email) {
      return { success: false, message: 'An account with this email already exists.' };
    }
  }

  // Save new user
  users.push({ email: email, password: password });
  saveData('registeredUsers', users);
  return { success: true, message: 'Account created successfully!' };
}

function login(email, password) {
  var users = getData('registeredUsers') || [];

  for (var i = 0; i < users.length; i++) {
    if (users[i].email === email && users[i].password === password) {
      saveData('loggedIn', true);
      saveData('currentUser', { email: email });
      addNotification('User Logged In', email + ' logged in successfully.', 'info');
      return { success: true };
    }
  }

  return { success: false, message: 'Invalid email or password.' };
}

function logout() {
  removeData('loggedIn');
  removeData('currentUser');
  window.location.href = 'login.html';
}

function isLoggedIn() {
  return getData('loggedIn') === true;
}

function getCurrentUser() {
  return getData('currentUser');
}

// Check if user is logged in, redirect to login if not
function protectPage() {
  if (!isLoggedIn()) {
    window.location.href = 'login.html';
    return false;
  }
  return true;
}


// ===== DARK MODE =====

function initTheme() {
  var theme = getData('theme');
  if (theme === 'dark') {
    document.body.classList.add('dark-mode');
  }
}

function toggleTheme() {
  document.body.classList.toggle('dark-mode');
  if (document.body.classList.contains('dark-mode')) {
    saveData('theme', 'dark');
  } else {
    saveData('theme', 'light');
  }
}

// Apply theme on every page load
initTheme();


// ===== TOAST NOTIFICATIONS =====

function showToast(message, type) {
  // Create container if it does not exist
  var container = document.getElementById('toastContainer');
  if (!container) {
    container = document.createElement('div');
    container.id = 'toastContainer';
    container.className = 'toast-container';
    document.body.appendChild(container);
  }

  var toast = document.createElement('div');
  toast.className = 'toast toast-' + (type || 'info');
  toast.textContent = message;
  container.appendChild(toast);

  // Remove after 3 seconds
  setTimeout(function () {
    toast.remove();
  }, 3000);
}


// ===== NOTIFICATIONS =====

function getNotifications() {
  return getData('notifications') || [];
}

function addNotification(title, message, type) {
  var notifs = getNotifications();
  notifs.unshift({
    id: Date.now(),
    title: title,
    message: message,
    type: type || 'info',
    read: false,
    time: new Date().toISOString()
  });
  // Keep only 50 latest
  if (notifs.length > 50) {
    notifs = notifs.slice(0, 50);
  }
  saveData('notifications', notifs);
}

function markNotificationRead(id) {
  var notifs = getNotifications();
  for (var i = 0; i < notifs.length; i++) {
    if (notifs[i].id === id) {
      notifs[i].read = true;
    }
  }
  saveData('notifications', notifs);
}

function deleteNotification(id) {
  var notifs = getNotifications();
  notifs = notifs.filter(function (n) { return n.id !== id; });
  saveData('notifications', notifs);
}

function getUnreadCount() {
  var notifs = getNotifications();
  var count = 0;
  for (var i = 0; i < notifs.length; i++) {
    if (!notifs[i].read) count++;
  }
  return count;
}


// ===== MOCK DATA INITIALIZATION =====

function initMockData() {
  // Users mock data
  if (!getData('dashboardUsers')) {
    saveData('dashboardUsers', [
      { id: 1, name: 'Manal Shahid', email: 'manal.shahid@gmail.com', role: 'Admin', status: 'Active' },
      { id: 2, name: 'Ayesha Naveed', email: 'ayesha.naveed@gmail.com', role: 'Editor', status: 'Active' },
      { id: 3, name: 'Aqsa Yaqoob', email: 'aqsa.yaqoob@gmail.com', role: 'Viewer', status: 'Active' },
      { id: 4, name: 'Shiza Najeeb', email: 'shiza.najeeb@gmail.com', role: 'Editor', status: 'Inactive' },
      { id: 5, name: 'Hira Waseem', email: 'hira.waseem@gmail.com', role: 'Admin', status: 'Active' },
      { id: 6, name: 'Noor ul Iman', email: 'noor.iman@gmail.com', role: 'Viewer', status: 'Active' },
      { id: 7, name: 'Aimen', email: 'aimen.siddiqui@gmail.com', role: 'Editor', status: 'Inactive' },
      { id: 8, name: 'Arooj', email: 'aroo.j@gmail.com', role: 'Viewer', status: 'Active' }
    ]);
  }

  // Products mock data
  if (!getData('products')) {
    saveData('products', [
      { id: 1, name: 'Wireless Headphones', price: 79.99, status: 'In Stock', picture: '🎧', quantity: 142 },
      { id: 2, name: 'Smart Watch', price: 249.99, status: 'In Stock', picture: '⌚', quantity: 89 },
      { id: 3, name: 'Laptop Stand', price: 45.00, status: 'Low Stock', picture: '💻', quantity: 12 },
      { id: 4, name: 'Mechanical Keyboard', price: 129.99, status: 'In Stock', picture: '⌨️', quantity: 67 },
      { id: 5, name: 'USB-C Hub', price: 39.99, status: 'Out of Stock', picture: '🔌', quantity: 0 },
      { id: 6, name: 'Webcam HD', price: 69.99, status: 'In Stock', picture: '📷', quantity: 53 },
      { id: 7, name: 'Mouse Pad XL', price: 24.99, status: 'In Stock', picture: '🖱️', quantity: 230 },
      { id: 8, name: 'Monitor Light', price: 54.99, status: 'Low Stock', picture: '💡', quantity: 8 }
    ]);
  }

  // Notifications mock data
  if (!getData('notifications')) {
    saveData('notifications', [
      { id: 1, title: 'New User Registered', message: 'Manal Shahid just signed up.', type: 'success', read: false, time: '2026-04-19T10:30:00Z' },
      { id: 2, title: 'Order Placed', message: 'Order #1042 placed for $249.99.', type: 'info', read: false, time: '2026-04-19T09:15:00Z' },
      { id: 3, title: 'Low Stock Alert', message: 'Laptop Stand is running low (12 left).', type: 'warning', read: false, time: '2026-04-19T08:00:00Z' },
      { id: 4, title: 'Payment Received', message: 'Payment of $129.99 from Ayesha Naveed.', type: 'success', read: true, time: '2026-04-18T14:20:00Z' },
      { id: 5, title: 'System Update', message: 'System maintenance completed.', type: 'info', read: true, time: '2026-04-18T06:00:00Z' },
      { id: 6, title: 'Product Out of Stock', message: 'USB-C Hub is now out of stock.', type: 'error', read: false, time: '2026-04-17T16:45:00Z' }
    ]);
  }

  // Settings
  if (!getData('settings')) {
    saveData('settings', { name: 'Admin User', email: 'admin@LegalHub.com' });
  }
}


// ===== SIDEBAR HTML BUILDER =====

function buildSidebar(activePage) {
  var user = getCurrentUser();
  var settings = getData('settings') || {};
  var userName = settings.name || 'Admin User';
  var userEmail = user ? user.email : 'admin@LegalHub.com';
  var unread = getUnreadCount();
  var badge = unread > 0 ? '<span class="notif-badge">' + unread + '</span>' : '';

  var html = '';
  html += '<div class="sidebar-overlay" id="sidebarOverlay" onclick="closeSidebar()"></div>';
  html += '<aside class="sidebar" id="sidebar">';
  html += '  <div class="sidebar-brand">';
  html += '    <div class="logo-icon">📊</div>';
  html += '    <span>LegalHub</span>';
  html += '  </div>';
  html += '  <nav class="sidebar-nav">';
  html += '    <div class="sidebar-section">Main</div>';
  html += '    <a href="dashboard.html" class="sidebar-link ' + (activePage === 'dashboard' ? 'active' : '') + '"><span class="icon">📈</span> Dashboard</a>';
  html += '    <a href="users.html" class="sidebar-link ' + (activePage === 'users' ? 'active' : '') + '"><span class="icon">👥</span> Users</a>';
  html += '    <a href="products.html" class="sidebar-link ' + (activePage === 'products' ? 'active' : '') + '"><span class="icon">📦</span> Products</a>';
  html += '    <a href="analytics.html" class="sidebar-link ' + (activePage === 'analytics' ? 'active' : '') + '"><span class="icon">📊</span> Analytics</a>';
  html += '    <div class="sidebar-section">Other</div>';
  html += '    <a href="notifications.html" class="sidebar-link ' + (activePage === 'notifications' ? 'active' : '') + '"><span class="icon">🔔</span> Notifications ' + badge + '</a>';
  html += '    <a href="settings.html" class="sidebar-link ' + (activePage === 'settings' ? 'active' : '') + '"><span class="icon">⚙️</span> Settings</a>';
  html += '  </nav>';
  html += '  <div class="sidebar-footer">';
  html += '    <div class="sidebar-user">';
  html += '      <div class="avatar">' + userName.charAt(0).toUpperCase() + '</div>';
  html += '      <div class="info">';
  html += '        <div class="name">' + userName + '</div>';
  html += '        <div class="email">' + userEmail + '</div>';
  html += '      </div>';
  html += '    </div>';
  html += '  </div>';
  html += '</aside>';

  return html;
}


// ===== HEADER HTML BUILDER =====

function buildHeader(title) {
  var themeIcon = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
  var unread = getUnreadCount();
  var dot = unread > 0 ? '<span class="dot"></span>' : '';

  var html = '';
  html += '<header class="header">';
  html += '  <div style="display:flex;align-items:center;gap:12px;">';
  html += '    <button class="menu-toggle" onclick="toggleSidebar()">☰</button>';
  html += '    <h1>' + title + '</h1>';
  html += '  </div>';
  html += '  <div class="header-right">';
  html += '    <button class="header-btn" onclick="toggleTheme()" title="Toggle Dark Mode">' + themeIcon + '</button>';
  html += '    <a href="notifications.html" class="header-btn" title="Notifications">🔔' + dot + '</a>';
  html += '    <button class="header-btn" onclick="logout()" title="Logout" style="color:#ef4444;">🚪</button>';
  html += '  </div>';
  html += '</header>';

  return html;
}


// ===== SIDEBAR TOGGLE =====

function toggleSidebar() {
  document.getElementById('sidebar').classList.toggle('open');
  document.getElementById('sidebarOverlay').classList.toggle('active');
}

function closeSidebar() {
  document.getElementById('sidebar').classList.remove('open');
  document.getElementById('sidebarOverlay').classList.remove('active');
}


// ===== UTILITY FUNCTIONS =====

function formatMoney(num) {
  return '$' + Number(num).toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

function generateId() {
  return Date.now() + Math.floor(Math.random() * 1000);
}

function timeAgo(dateString) {
  var now = new Date();
  var date = new Date(dateString);
  var seconds = Math.floor((now - date) / 1000);

  if (seconds < 60) return 'Just now';
  var minutes = Math.floor(seconds / 60);
  if (minutes < 60) return minutes + 'm ago';
  var hours = Math.floor(minutes / 60);
  if (hours < 24) return hours + 'h ago';
  var days = Math.floor(hours / 24);
  if (days < 7) return days + 'd ago';

  return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
}
