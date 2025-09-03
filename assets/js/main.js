// Power BI Assessment Presentation JavaScript
// Enhanced interactivity and user experience

document.addEventListener('DOMContentLoaded', function() {
    // Initialize all functionality
    initializeNavigationTracking();
    initializeProgressTracking();
    initializeAccessibility();
    initializeAnalytics();
    
    // Add visual feedback for interactions
    enhanceInteractivity();
});

// Navigation tracking and enhancement
function initializeNavigationTracking() {
    const navCards = document.querySelectorAll('.nav-card');
    
    navCards.forEach((card, index) => {
        card.addEventListener('click', function(e) {
            // Add click feedback
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = '';
            }, 150);
            
            // Track navigation (for analytics)
            trackEvent('navigation', 'card_click', `card_${index + 1}`);
        });
        
        // Enhanced keyboard navigation
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                this.click();
            }
        });
    });
}

// Progress tracking for implementation
function initializeProgressTracking() {
    // Create a simple progress indicator if we're on a detail page
    if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
        addProgressIndicator();
    }
    
    // Track scroll depth for engagement metrics
    let maxScroll = 0;
    window.addEventListener('scroll', throttle(() => {
        const scrollPercent = Math.round((window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100);
        if (scrollPercent > maxScroll) {
            maxScroll = scrollPercent;
            if (maxScroll % 25 === 0) { // Track at 25%, 50%, 75%, 100%
                trackEvent('engagement', 'scroll_depth', `${maxScroll}%`);
            }
        }
    }, 1000));
}

// Accessibility enhancements
function initializeAccessibility() {
    // Add skip navigation link
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'skip-link';
    skipLink.style.cssText = `
        position: absolute;
        top: -40px;
        left: 6px;
        background: #1f4e79;
        color: white;
        padding: 8px;
        text-decoration: none;
        border-radius: 0 0 4px 4px;
        z-index: 1000;
        transition: top 0.3s;
    `;
    
    skipLink.addEventListener('focus', function() {
        this.style.top = '0';
    });
    
    skipLink.addEventListener('blur', function() {
        this.style.top = '-40px';
    });
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content ID if not exists
    const mainContent = document.querySelector('.presentation-container');
    if (mainContent && !mainContent.id) {
        mainContent.id = 'main-content';
    }
    
    // Enhanced focus management
    document.addEventListener('keydown', function(e) {
        // Escape key to return to main navigation
        if (e.key === 'Escape' && window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
            window.location.href = 'index.html';
        }
    });
}

// Simple analytics tracking
function initializeAnalytics() {
    // Track page view
    trackEvent('pageview', 'load', window.location.pathname);
    
    // Track time on page
    const startTime = Date.now();
    window.addEventListener('beforeunload', function() {
        const timeOnPage = Math.round((Date.now() - startTime) / 1000);
        trackEvent('engagement', 'time_on_page', timeOnPage.toString());
    });
}

// Enhanced interactivity
function enhanceInteractivity() {
    // Add hover sound feedback (optional)
    const cards = document.querySelectorAll('.nav-card, .finding-card, .stat-card');
    cards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
        });
    });
    
    // Animate stats on scroll
    const statNumbers = document.querySelectorAll('.stat-number');
    if (statNumbers.length > 0) {
        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateNumber(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        statNumbers.forEach(stat => observer.observe(stat));
    }
    
    // Smooth scroll for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Progress indicator for detail pages
function addProgressIndicator() {
    const progress = document.createElement('div');
    progress.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 0%;
        height: 3px;
        background: linear-gradient(135deg, #1f4e79 0%, #2563eb 100%);
        z-index: 1000;
        transition: width 0.1s ease;
    `;
    
    document.body.appendChild(progress);
    
    window.addEventListener('scroll', throttle(() => {
        const scrollPercent = (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100;
        progress.style.width = scrollPercent + '%';
    }, 10));
}

// Animate numbers
function animateNumber(element) {
    const finalValue = element.textContent.trim();
    const numericValue = parseFloat(finalValue.replace(/[^\d.-]/g, ''));
    
    if (isNaN(numericValue)) return;
    
    const duration = 2000;
    const steps = 60;
    const stepValue = numericValue / steps;
    let currentValue = 0;
    let step = 0;
    
    const timer = setInterval(() => {
        step++;
        currentValue += stepValue;
        
        if (step >= steps) {
            clearInterval(timer);
            element.textContent = finalValue;
        } else {
            let displayValue = Math.round(currentValue);
            if (finalValue.includes('%')) {
                element.textContent = displayValue + '%';
            } else if (finalValue.includes('+')) {
                element.textContent = displayValue + '+';
            } else {
                element.textContent = displayValue;
            }
        }
    }, duration / steps);
}

// Utility functions
function throttle(func, limit) {
    let inThrottle;
    return function() {
        const args = arguments;
        const context = this;
        if (!inThrottle) {
            func.apply(context, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

function trackEvent(category, action, label) {
    // Simple event tracking - replace with actual analytics service
    if (window.console && window.console.log) {
        console.log(`Analytics: ${category} - ${action} - ${label}`);
    }
    
    // Example: Google Analytics 4
    if (typeof gtag !== 'undefined') {
        gtag('event', action, {
            event_category: category,
            event_label: label
        });
    }
}

// Copy to clipboard functionality for code blocks
function initializeCodeCopyButtons() {
    const codeBlocks = document.querySelectorAll('pre code');
    
    codeBlocks.forEach(block => {
        const wrapper = document.createElement('div');
        wrapper.style.position = 'relative';
        
        const copyBtn = document.createElement('button');
        copyBtn.textContent = 'Copy';
        copyBtn.style.cssText = `
            position: absolute;
            top: 8px;
            right: 8px;
            background: #1f4e79;
            color: white;
            border: none;
            padding: 4px 8px;
            border-radius: 4px;
            font-size: 0.8rem;
            cursor: pointer;
            opacity: 0;
            transition: opacity 0.3s;
        `;
        
        copyBtn.addEventListener('click', function() {
            navigator.clipboard.writeText(block.textContent).then(() => {
                this.textContent = 'Copied!';
                setTimeout(() => {
                    this.textContent = 'Copy';
                }, 2000);
                trackEvent('interaction', 'code_copy', 'success');
            });
        });
        
        block.parentNode.insertBefore(wrapper, block);
        wrapper.appendChild(block);
        wrapper.appendChild(copyBtn);
        
        wrapper.addEventListener('mouseenter', () => copyBtn.style.opacity = '1');
        wrapper.addEventListener('mouseleave', () => copyBtn.style.opacity = '0');
    });
}

// Keyboard shortcuts
document.addEventListener('keydown', function(e) {
    // Ctrl/Cmd + K for quick navigation
    if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
        e.preventDefault();
        // Focus first navigation card or return to index
        const firstCard = document.querySelector('.nav-card');
        if (firstCard) {
            firstCard.focus();
        } else if (window.location.pathname !== '/index.html' && window.location.pathname !== '/') {
            window.location.href = 'index.html';
        }
    }
});

// Add loading state management
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
    
    // Stagger animation of elements
    const animatedElements = document.querySelectorAll('.nav-card, .finding-card, .stat-card');
    animatedElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
});