/**
 * Language Management for Chef Private Yacht Website
 * Handles language switching and text updates
 */

// Wait for the DOM to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize language functionality
    initLanguageSwitcher();
    
    // Set initial language
    const savedLang = localStorage.getItem('userLanguage') || 'es';
    updatePageLanguage(savedLang);
});

/**
 * Initialize language switcher event listeners
 */
function initLanguageSwitcher() {
    // Add click event to all language flags
    document.querySelectorAll('.lang-flag').forEach(flag => {
        flag.addEventListener('click', function(e) {
            e.preventDefault();
            const lang = this.getAttribute('data-lang');
            updatePageLanguage(lang);
        });
    });
}

/**
 * Update page content to selected language
 * @param {string} lang - Language code (es, en, de, fr, it, ar)
 */
function updatePageLanguage(lang) {
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Set RTL for Arabic
    if (lang === 'ar') {
        document.body.classList.add('rtl');
        document.body.dir = 'rtl';
    } else {
        document.body.classList.remove('rtl');
        document.body.dir = 'ltr';
    }
    
    // Save language preference
    localStorage.setItem('userLanguage', lang);
    
    // Update active state of language flags
    document.querySelectorAll('.lang-flag').forEach(flag => {
        if (flag.getAttribute('data-lang') === lang) {
            flag.classList.add('active');
        } else {
            flag.classList.remove('active');
        }
    });
    
    // Update all translatable elements
    updateTextContent(lang);
}

/**
 * Update all translatable elements on the page
 * @param {string} lang - Language code
 */
function updateTextContent(lang) {
    // Get all elements with data-translate attribute
    const elements = document.querySelectorAll('[data-translate]');
    
    elements.forEach(element => {
        const key = element.getAttribute('data-translate');
        
        if (translations[key] && translations[key][lang]) {
            // Handle different element types
            if (element.tagName === 'INPUT' && element.type === 'text') {
                element.placeholder = translations[key][lang];
            } else if (element.tagName === 'INPUT' && (element.type === 'submit' || element.type === 'button')) {
                element.value = translations[key][lang];
            } else {
                element.textContent = translations[key][lang];
            }
        }
    });
    
    // Update meta description if it exists
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && translations.metaDescription && translations.metaDescription[lang]) {
        metaDesc.content = translations.metaDescription[lang];
    }
    
    // Update page title if it exists
    if (translations.pageTitle && translations.pageTitle[lang]) {
        document.title = translations.pageTitle[lang];
    }
}
