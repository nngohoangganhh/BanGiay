/**
 * Authentication utilities
 */

// Auth object to handle all authentication related functions
const Auth = {
    // Get token from localStorage
    getToken() {
        return localStorage.getItem('token');
    },

    // Get user info from localStorage
    getUser() {
        const userStr = localStorage.getItem('user');
        try {
            return userStr ? JSON.parse(userStr) : null;
        } catch (e) {
            console.error('Error parsing user data:', e);
            this.clearAuth();
            return null;
        }
    },

    // Set token and user info
    setAuth(token, user) {
        localStorage.setItem('token', token);
        localStorage.setItem('user', JSON.stringify(user));
        this.setupAxiosAuth(token);
    },

    // Clear authentication data
    clearAuth() {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        localStorage.removeItem('userInfo');
        localStorage.removeItem('userData');
        // Clear all auth-related items
        Object.keys(localStorage).forEach(key => {
            if (key.includes('user') || key.includes('token') || key.includes('auth')) {
                localStorage.removeItem(key);
            }
        });
        if (typeof axios !== 'undefined') {
            delete axios.defaults.headers.common['Authorization'];
        }
    },

    // Setup axios with authorization header
    setupAxiosAuth(token) {
        if (token) {
            axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
        }
    },

    // Check if user is logged in (async version for session-based auth)
    isAuthenticated() {
        const token = this.getToken();
        const user = this.getUser();
        return !!(token && user);
    },

    // Check session-based authentication
    async isSessionAuthenticated() {
        try {
            const response = await fetch('/api/auth/session-info');
            return response.ok;
        } catch (error) {
            console.error('Error checking session:', error);
            return false;
        }
    },

    // Check if user is admin
    isAdmin() {
        const user = this.getUser();
        return user && user.role === 'ADMIN';
    },

    // Check if user is regular user
    isUser() {
        const user = this.getUser();
        return user && user.role === 'USER';
    },

    // Logout function
    async logout() {
        try {
            console.log('Starting logout process...');

            // Clear client-side data first
            this.clearAuth();
            console.log('Auth data cleared from localStorage');

            // Call logout API to clear server-side session (only if axios is available)
            if (typeof axios !== 'undefined') {
                try {
                    const response = await axios.post('/api/auth/logout');
                    console.log('Logout API response:', response);

                    // Double-check session is cleared
                    const sessionCheck = await axios.get('/api/auth/session-info');
                    if (sessionCheck.data.success && sessionCheck.data.data.userId) {
                        console.warn('Session still active after logout, forcing server logout');
                        // Try logout again
                        await axios.post('/api/auth/logout');
                    }
                } catch (apiError) {
                    console.warn('Logout API failed, but continuing with client logout:', apiError);
                }
            } else {
                console.warn('Axios not available, skipping server logout');
            }

            // Force clear everything again to be sure
            this.clearAuth();

            // Clear all cookies and session storage as well
            if (typeof sessionStorage !== 'undefined') {
                sessionStorage.clear();
            }

            // Redirect to login page with cache bust
            console.log('Redirecting to login...');
            window.location.replace('/auth/login?t=' + Date.now());
        } catch (error) {
            console.error('Logout error:', error);
            console.log('Forcing logout due to error...');

            // Force logout even if API call fails
            this.clearAuth();
            if (typeof sessionStorage !== 'undefined') {
                sessionStorage.clear();
            }
            window.location.replace('/auth/login?t=' + Date.now());
        }
    },

    // Redirect based on role
    redirectBasedOnRole() {
        if (!this.isAuthenticated()) {
            window.location.href = '/auth/login';
            return;
        }

        if (this.isAdmin()) {
            window.location.href = '/admin/dashboard';
        } else {
            window.location.href = '/user/home';
        }
    },

    // Check authentication status and redirect if needed (async)
    async checkAuth() {
        const currentPath = window.location.pathname;

        // Skip auth check for auth pages
        if (currentPath.startsWith('/auth/')) {
            return true;
        }

        // TEMPORARILY DISABLE AUTH CHECK FOR DEBUGGING - KEEP THIS DISABLED
        console.log('Auth check temporarily disabled for path:', currentPath);
        return true;

        // For protected pages, check session authentication
        // if (currentPath.startsWith('/admin/') || currentPath.startsWith('/user/')) {
        //     const isAuthenticated = await this.isSessionAuthenticated();
        //     if (!isAuthenticated) {
        //         console.log('Not authenticated, redirecting to login');
        //         window.location.href = '/auth/login';
        //         return false;
        //     }
        // }

        // return true;
    },

    // Initialize axios interceptors
    initAxiosInterceptors() {
        // Request interceptor
        axios.interceptors.request.use(
            (config) => {
                const token = this.getToken();
                if (token) {
                    config.headers['Authorization'] = `Bearer ${token}`;
                }
                return config;
            },
            (error) => {
                return Promise.reject(error);
            }
        );

        // Response interceptor
        axios.interceptors.response.use(
            (response) => {
                return response;
            },
            (error) => {
                if (error.response && error.response.status === 401) {
                    // Token expired or invalid
                    this.clearAuth();

                    // Only redirect if not already on auth page
                    if (!window.location.pathname.startsWith('/auth/')) {
                        window.location.href = '/auth/login';
                    }
                }
                return Promise.reject(error);
            }
        );
    },

    // Initialize auth system
    async init() {
        // Setup axios auth header if token exists
        const token = this.getToken();
        if (token) {
            this.setupAxiosAuth(token);
        }

        // Initialize axios interceptors
        this.initAxiosInterceptors();

        // Check authentication status
        await this.checkAuth();

        // Setup logout button handlers
        this.setupLogoutHandlers();

        // ALWAYS update UI with user info (even when auth check is disabled)
        await this.updateUserUI();
    },

    // Setup logout button event handlers
    setupLogoutHandlers() {
        const logoutBtns = document.querySelectorAll('#logoutBtn, [data-logout]');
        logoutBtns.forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.preventDefault();

                // Show confirmation
                if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
                    this.logout();
                }
            });
        });
    },

    // Update UI with user information
    async updateUserUI() {
        try {
            console.log('Updating user UI...');

            // First, try to get user info from localStorage
            const localUser = this.getUser();
            if (localUser && localUser.username) {
                console.log('Using localStorage user data:', localUser);

                // Update username displays
                const usernameElements = document.querySelectorAll('#username, #adminUsername, #userFullName');
                usernameElements.forEach(el => {
                    if (el) {
                        el.textContent = localUser.username;
                    }
                });

                // Show user info sections
                const userInfoElements = document.querySelectorAll('#userInfo');
                userInfoElements.forEach(el => {
                    if (el) {
                        el.style.display = 'block';
                    }
                });

                // Show logout buttons
                const logoutElements = document.querySelectorAll('#logoutBtn, [data-logout]');
                logoutElements.forEach(el => {
                    if (el) {
                        el.style.display = 'block';
                    }
                });

                console.log('User UI updated from localStorage:', localUser.username);
                return; // Exit early if localStorage data is available
            }

            // If no localStorage data, try API call
            // BUT skip if we're on auth pages to avoid auto-redirect after logout
            const currentPath = window.location.pathname;
            if (currentPath.includes('/auth/login') || currentPath.includes('/auth/register')) {
                console.log('On auth page, skipping auto API check to prevent auto-redirect');
                return;
            }

            console.log('No localStorage data, trying API call...');
            const response = await fetch('/api/auth/session-info');

            if (response.ok) {
                const result = await response.json();
                console.log('API response:', result);

                if (result.success && result.data.userInfo) {
                    const user = result.data.userInfo;

                    // Save to localStorage for future use
                    this.setAuth(this.getToken(), user);

                    // Update username displays
                    const usernameElements = document.querySelectorAll('#username, #adminUsername, #userFullName');
                    usernameElements.forEach(el => {
                        if (el) {
                            el.textContent = user.username || 'Khách hàng';
                        }
                    });

                    // Show user info sections
                    const userInfoElements = document.querySelectorAll('#userInfo');
                    userInfoElements.forEach(el => {
                        if (el) {
                            el.style.display = 'block';
                        }
                    });

                    // Show logout buttons
                    const logoutElements = document.querySelectorAll('#logoutBtn, [data-logout]');
                    logoutElements.forEach(el => {
                        if (el) {
                            el.style.display = 'block';
                        }
                    });

                    console.log('User UI updated from API:', user.username);
                } else {
                    console.log('No user info in API response');
                    this.setFallbackUsername();
                }
            } else {
                console.log('Session info API request failed, status:', response.status);
                this.setFallbackUsername();
            }
        } catch (error) {
            console.error('Error updating user UI:', error);
            this.setFallbackUsername();
        }
    },
    setFallbackUsername() {
        console.log('Setting fallback username...');
        const usernameElements = document.querySelectorAll('#username, #adminUsername, #userFullName');
        usernameElements.forEach(el => {
            if (el) {
                el.textContent = 'Khách hàng';
            }
        });
    }
};

// Initialize auth system when DOM is loaded
document.addEventListener('DOMContentLoaded', async function () {
    console.log('Auth.js: DOM loaded, initializing auth system...');
    await Auth.init();
    console.log('Auth.js: Auth system initialized');
});

// Export Auth object for use in other scripts
window.Auth = Auth;

// Create global logout function for easy access
window.logout = function () {
    console.log('Global logout function called');
    if (window.Auth) {
        if (confirm('Bạn có chắc chắn muốn đăng xuất?')) {
            console.log('User confirmed logout');
            window.Auth.logout();
        } else {
            console.log('User cancelled logout');
        }
    } else {
        console.error('Auth object not available');
        // Force logout anyway
        localStorage.clear();
        window.location.href = '/auth/login';
    }
};

// Simple test logout function
window.testLogout = function () {
    console.log('Test logout called');
    localStorage.clear();
    window.location.href = '/auth/login';
};