document.addEventListener('DOMContentLoaded', function() {
    initNavigation();
    initHeroAnimation();
    initProductCards();
    initContactForm();
    initScrollAnimations();
    initChatWidget();
    initSearchFunctionality();
    initSmoothScroll();
});

function initNavigation() {
    const header = document.querySelector('.header');
    let lastScroll = 0;
    
    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll > 100) {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.1)';
        } else {
            header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.05)';
        }
        
        lastScroll = currentScroll;
    });
    
    const navLinks = document.querySelectorAll('.nav-menu a');
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            if (this.getAttribute('href').startsWith('#')) {
                e.preventDefault();
                const targetId = this.getAttribute('href');
                const targetElement = document.querySelector(targetId);
                
                if (targetElement) {
                    const offsetTop = targetElement.offsetTop - 80;
                    window.scrollTo({
                        top: offsetTop,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

function initHeroAnimation() {
    const heroProduct = document.querySelector('.product-main');
    const heroText = document.querySelector('.hero-text');
    
    if (heroProduct && heroText) {
        setTimeout(() => {
            heroProduct.style.opacity = '1';
            heroProduct.style.transform = 'translateY(0)';
        }, 300);
        
        setTimeout(() => {
            heroText.style.opacity = '1';
            heroText.style.transform = 'translateY(0)';
        }, 100);
    }
}

function initProductCards() {
    const productCards = document.querySelectorAll('.product-card');
    
    productCards.forEach(card => {
        const viewBtn = card.querySelector('.btn-view');
        const quickBtn = card.querySelector('.btn-quick');
        
        if (viewBtn) {
            viewBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const productName = card.querySelector('.product-name').textContent;
                window.location.href = `product-detail.html?product=${encodeURIComponent(productName)}`;
            });
        }
        
        if (quickBtn) {
            quickBtn.addEventListener('click', function(e) {
                e.stopPropagation();
                const productName = card.querySelector('.product-name').textContent;
                const contactSection = document.querySelector('#contact');
                const messageInput = document.querySelector('#message');
                
                if (contactSection) {
                    contactSection.scrollIntoView({ behavior: 'smooth' });
                    
                    if (messageInput) {
                        messageInput.value = `我对 ${productName} 感兴趣，希望了解更多信息。`;
                    }
                }
            });
        }
        
        card.addEventListener('click', function() {
            const productName = card.querySelector('.product-name').textContent;
            window.location.href = `product-detail.html?product=${encodeURIComponent(productName)}`;
        });
    });
}

function initContactForm() {
    const form = document.getElementById('inquiryForm');
    
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(form);
            const data = Object.fromEntries(formData.entries());
            
            if (validateForm(data)) {
                submitForm(data);
            }
        });
    }
}

function validateForm(data) {
    const errors = [];
    
    if (!data.name || data.name.trim().length < 2) {
        errors.push('请输入有效的姓名');
    }
    
    if (!data.email || !isValidEmail(data.email)) {
        errors.push('请输入有效的邮箱地址');
    }
    
    if (!data.message || data.message.trim().length < 10) {
        errors.push('留言内容至少需要10个字符');
    }
    
    if (errors.length > 0) {
        showNotification(errors.join('\n'), 'error');
        return false;
    }
    
    return true;
}

function isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function submitForm(data) {
    showNotification('正在提交...', 'info');
    
    setTimeout(() => {
        console.log('Form submitted:', data);
        showNotification('感谢您的询盘！我们会尽快与您联系。', 'success');
        
        const form = document.getElementById('inquiryForm');
        if (form) {
            form.reset();
        }
    }, 1500);
}

function showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = `notification notification-${type}`;
    notification.textContent = message;
    
    Object.assign(notification.style, {
        position: 'fixed',
        top: '20px',
        right: '20px',
        padding: '16px 24px',
        borderRadius: '8px',
        backgroundColor: type === 'success' ? '#4CAF50' : type === 'error' ? '#f44336' : '#2196F3',
        color: 'white',
        fontSize: '14px',
        fontWeight: '500',
        zIndex: '10000',
        boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
        animation: 'slideIn 0.3s ease'
    });
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            document.body.removeChild(notification);
        }, 300);
    }, 3000);
}

const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            transform: translateX(100%);
            opacity: 0;
        }
        to {
            transform: translateX(0);
            opacity: 1;
        }
    }
    
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll(
        '.product-card, .category-card, .case-card, .news-card, .trust-content, .contact-wrapper'
    );
    
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(30px)';
        el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(el);
    });
}

document.addEventListener('animationstart', function(e) {
    if (e.target.classList.contains('animate-in')) {
        e.target.style.opacity = '1';
        e.target.style.transform = 'translateY(0)';
    }
});

function initChatWidget() {
    const chatToggle = document.querySelector('.chat-toggle');
    
    if (chatToggle) {
        chatToggle.addEventListener('click', function() {
            showNotification('在线客服功能正在建设中，请通过电话或邮件联系我们。', 'info');
        });
    }
}

function initSearchFunctionality() {
    const searchBtn = document.querySelector('.search-btn');
    
    if (searchBtn) {
        searchBtn.addEventListener('click', function() {
            const searchTerm = prompt('请输入搜索关键词（产品名称、型号或特性）：');
            
            if (searchTerm && searchTerm.trim()) {
                window.location.href = `products.html?search=${encodeURIComponent(searchTerm.trim())}`;
            }
        });
    }
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            
            if (href !== '#' && href.length > 1) {
                e.preventDefault();
                const target = document.querySelector(href);
                
                if (target) {
                    const headerOffset = 80;
                    const elementPosition = target.getBoundingClientRect().top;
                    const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
                    
                    window.scrollTo({
                        top: offsetPosition,
                        behavior: 'smooth'
                    });
                }
            }
        });
    });
}

function initProductFilter() {
    const filterButtons = document.querySelectorAll('.filter-btn');
    const productCards = document.querySelectorAll('.product-card');
    
    if (filterButtons.length > 0) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const filter = this.dataset.filter;
                
                filterButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                productCards.forEach(card => {
                    const category = card.dataset.category;
                    
                    if (filter === 'all' || category === filter) {
                        card.style.display = 'block';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(20px)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 300);
                    }
                });
            });
        });
    }
}

function initProductSort() {
    const sortSelect = document.getElementById('sortSelect');
    
    if (sortSelect) {
        sortSelect.addEventListener('change', function() {
            const sortBy = this.value;
            const productGrid = document.querySelector('.product-grid');
            const productCards = Array.from(productGrid.querySelectorAll('.product-card'));
            
            productCards.sort((a, b) => {
                switch(sortBy) {
                    case 'price-asc':
                        const priceA = parseFloat(a.querySelector('.product-price').textContent.replace(/[¥,]/g, ''));
                        const priceB = parseFloat(b.querySelector('.product-price').textContent.replace(/[¥,]/g, ''));
                        return priceA - priceB;
                    case 'price-desc':
                        const priceC = parseFloat(a.querySelector('.product-price').textContent.replace(/[¥,]/g, ''));
                        const priceD = parseFloat(b.querySelector('.product-price').textContent.replace(/[¥,]/g, ''));
                        return priceD - priceC;
                    case 'name':
                        const nameA = a.querySelector('.product-name').textContent;
                        const nameB = b.querySelector('.product-name').textContent;
                        return nameA.localeCompare(nameB);
                    default:
                        return 0;
                }
            });
            
            productCards.forEach(card => productGrid.appendChild(card));
        });
    }
}

function initProductGallery() {
    const mainImage = document.querySelector('.main-product-image');
    const thumbnails = document.querySelectorAll('.thumbnail');
    
    if (mainImage && thumbnails.length > 0) {
        thumbnails.forEach(thumb => {
            thumb.addEventListener('click', function() {
                const imageUrl = this.dataset.image;
                mainImage.src = imageUrl;
                
                thumbnails.forEach(t => t.classList.remove('active'));
                this.classList.add('active');
            });
        });
    }
}

function initQuantitySelector() {
    const minusBtn = document.querySelector('.qty-minus');
    const plusBtn = document.querySelector('.qty-plus');
    const qtyInput = document.querySelector('.qty-input');
    
    if (minusBtn && plusBtn && qtyInput) {
        minusBtn.addEventListener('click', function() {
            const currentValue = parseInt(qtyInput.value) || 1;
            if (currentValue > 1) {
                qtyInput.value = currentValue - 1;
            }
        });
        
        plusBtn.addEventListener('click', function() {
            const currentValue = parseInt(qtyInput.value) || 1;
            qtyInput.value = currentValue + 1;
        });
        
        qtyInput.addEventListener('change', function() {
            let value = parseInt(this.value) || 1;
            if (value < 1) value = 1;
            if (value > 999) value = 999;
            this.value = value;
        });
    }
}

function initTabSwitcher() {
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabContents = document.querySelectorAll('.tab-content');
    
    if (tabButtons.length > 0 && tabContents.length > 0) {
        tabButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const tabId = this.dataset.tab;
                
                tabButtons.forEach(b => b.classList.remove('active'));
                this.classList.add('active');
                
                tabContents.forEach(content => {
                    content.classList.remove('active');
                    if (content.id === tabId) {
                        content.classList.add('active');
                    }
                });
            });
        });
    }
}

function initCompareFeature() {
    const compareCheckboxes = document.querySelectorAll('.compare-checkbox');
    const compareBtn = document.querySelector('.compare-btn');
    const compareCount = document.querySelector('.compare-count');
    
    if (compareCheckboxes.length > 0) {
        compareCheckboxes.forEach(checkbox => {
            checkbox.addEventListener('change', function() {
                const checkedCount = document.querySelectorAll('.compare-checkbox:checked').length;
                
                if (compareCount) {
                    compareCount.textContent = checkedCount;
                }
                
                if (compareBtn) {
                    compareBtn.disabled = checkedCount < 2 || checkedCount > 4;
                }
                
                if (checkedCount > 4) {
                    this.checked = false;
                    showNotification('最多只能选择4个产品进行对比', 'error');
                }
            });
        });
        
        if (compareBtn) {
            compareBtn.addEventListener('click', function() {
                const selectedProducts = Array.from(document.querySelectorAll('.compare-checkbox:checked'))
                    .map(cb => cb.dataset.productId);
                
                if (selectedProducts.length >= 2) {
                    window.location.href = `compare.html?products=${selectedProducts.join(',')}`;
                }
            });
        }
    }
}

function initLazyLoading() {
    const lazyImages = document.querySelectorAll('img[data-src]');
    
    if ('IntersectionObserver' in window) {
        const imageObserver = new IntersectionObserver(function(entries, observer) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    imageObserver.unobserve(img);
                }
            });
        });
        
        lazyImages.forEach(img => {
            imageObserver.observe(img);
        });
    } else {
        lazyImages.forEach(img => {
            img.src = img.dataset.src;
        });
    }
}

function initShareButtons() {
    const shareButtons = document.querySelectorAll('.share-btn');
    
    if (shareButtons.length > 0) {
        shareButtons.forEach(btn => {
            btn.addEventListener('click', function() {
                const platform = this.dataset.platform;
                const url = encodeURIComponent(window.location.href);
                const title = encodeURIComponent(document.title);
                
                let shareUrl;
                
                switch(platform) {
                    case 'wechat':
                        showNotification('请使用微信扫码分享', 'info');
                        break;
                    case 'weibo':
                        shareUrl = `https://service.weibo.com/share/share.php?url=${url}&title=${title}`;
                        window.open(shareUrl, '_blank');
                        break;
                    case 'qq':
                        shareUrl = `https://connect.qq.com/widget/shareqq/index.html?url=${url}&title=${title}`;
                        window.open(shareUrl, '_blank');
                        break;
                    case 'copy':
                        navigator.clipboard.writeText(window.location.href).then(() => {
                            showNotification('链接已复制到剪贴板', 'success');
                        });
                        break;
                }
            });
        });
    }
}

window.addEventListener('load', function() {
    initProductFilter();
    initProductSort();
    initProductGallery();
    initQuantitySelector();
    initTabSwitcher();
    initCompareFeature();
    initLazyLoading();
    initShareButtons();
});