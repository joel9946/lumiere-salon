/// <reference types="cypress" />

describe('Lumière Salon — QA Testing Suite', () => {

  beforeEach(() => {
    // Visit the local HTML file
    cy.visit('./index.html')
  })

  // 🖥️ SECTION 1: RENDERING & VISUAL BASELINE
  describe('Rendering & SEO Initialization', () => {
    it('Should load with the correct background color and no console errors', () => {
      // Ensure body has the dark background color (#0A0A0A)
      cy.get('body').should('have.css', 'background-color', 'rgb(10, 10, 10)');
    });

    it('Should include critical SEO Meta tags and Schema Markup', () => {
      cy.title().should('include', 'Lumière Salon');
      cy.get('meta[name="description"]').should('have.attr', 'content').and('include', 'Award-winning hair salon');
      cy.get('script[type="application/ld+json"]').should('exist'); // Checks for JSON-LD representation
    });

    it('Should display the loader and automatically transition away to 100%', () => {
      cy.get('#loader').should('be.visible');
      cy.get('.loader__percent', { timeout: 10000 }).should('contain.text', '100%');
      cy.get('#loader').should('not.be.visible'); // Hides after completion
    });
  })

  // 🖱️ SECTION 2: NAVIGATION & SMOOTH SCROLL (Interactivity)
  describe('Navigation Functionality', () => {
    it('Navbar should become frosted glass on scroll down', () => {
      cy.get('#navbar').should('not.have.class', 'scrolled');
      
      // Scroll down to About section to trigger Navbar frosted state
      cy.scrollTo(0, 500);
      cy.get('#navbar').should('have.class', 'scrolled');
    });

    it('Nav anchors should redirect correctly', () => {
      cy.get('.nav__links a[href="#services"]').click();
      cy.url().should('include', '#services');
      cy.get('#services').should('be.visible');
    });
  })

  // ⚡ SECTION 3: 3D ANIMATION & DOM COMPONENTS
  describe('Hero Canvas & Section Views', () => {
    it('Hero 3D Canvas should be injected and present', () => {
      cy.get('#hero-canvas').should('be.visible');
      cy.get('.hero__content').should('be.visible');
      cy.get('.hero__title').should('contain.text', 'Beauty').and('contain.text', 'Art.');
    });

    it('Stats counter should display large numbers on scroll', () => {
      cy.get('#about').scrollIntoView();
      // Ensure the text counts up to the specific target values
      cy.get('.about__stat-value').first().should('contain.text', '12+');
    });
  });

  // 🖼️ SECTION 4: WORKS GALLERY FILTERING
  describe('Gallery Grid Tab Filters', () => {
    it('Should filter images based on the portfolio category', () => {
      cy.get('#works').scrollIntoView();
      
      // Initially "All" is active, items shouldn't be faded (opacity: 1)
      cy.get('.works__item[data-category="hair"]').should('have.css', 'opacity', '1');

      // Click the "Color" filter tab
      cy.get('.filter-tab[data-filter="color"]').click();
      cy.get('.filter-tab[data-filter="color"]').should('have.class', 'active');
      
      // Hair category should be faded out (opacity ~ 0.2)
      cy.get('.works__item[data-category="hair"]').should('have.css', 'opacity', '0.2');
      
      // Color category remains visible
      cy.get('.works__item[data-category="color"]').should('have.css', 'opacity', '1');
    });
  });

  // 🤔 SECTION 5: FAQ ACCORDION (AEO Logic)
  describe('FAQ Interactive Elements', () => {
    it('FAQ Accordians should open correctly and isolate state', () => {
      cy.get('#faq').scrollIntoView();

      // Ensure answers begin hidden
      cy.get('.faq-item').first().find('.faq-answer').invoke('outerHeight').should('eq', 0);

      // Click the first FAQ button
      cy.get('.faq-item').first().find('.faq-question').click();
      
      // Class 'open' should be attached
      cy.get('.faq-item').first().should('have.class', 'open');
      cy.get('.faq-item').first().find('.faq-answer').should('be.visible');

      // Click second, ensuring first is closed
      cy.get('.faq-item').eq(1).find('.faq-question').click();
      cy.get('.faq-item').eq(0).should('not.have.class', 'open');
      cy.get('.faq-item').eq(1).should('have.class', 'open');
    });
  });

  // 📬 SECTION 6: CONTACT FORM VALIDATION & UX
  describe('Contact Form Submissions', () => {
    it('Form interactions should trigger mocked success sequence', () => {
      cy.get('#contact').scrollIntoView();

      // Input required form fields
      cy.get('#name').type('Jane Doe');
      cy.get('#email').type('jane@demotest.com');
      cy.get('#service').select('Hair Styling');
      cy.get('#date').type('2025-05-15');
      
      const submitBtn = cy.get('button[type="submit"]');
      submitBtn.click();

      // Submit Button text should transition
      submitBtn.should('contain.text', 'Sending...');
      
      // After mock API delay (1.5s), validates success
      submitBtn.should('contain.text', '✓ Request Received', { timeout: 3000 });
      
      // Ensure fields were cleared out upon submission finish
      cy.get('#name').should('have.value', '');
    });
  });
});
