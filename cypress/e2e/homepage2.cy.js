describe('TC02 - ทดสอบการเพิ่มหนังสือ', () => {
  it('ควรสามารถเพิ่มหนังสือใหม่ได้สำเร็จหลังล็อกอิน', () => {
    cy.visit('http://localhost:3000/login');

    cy.get('input[name="email"]').type('panwad@gmail.com');
    cy.get('input[name="password"]').type('k123456789');
    cy.get('button[type="submit"]').click();

    // รอหน้า homepage โหลด
    cy.get('button').contains('ออกจากระบบ').should('be.visible');

    cy.visit('http://localhost:3000/book/create');

    cy.get('input[name="title"]').type('Khemjira');
    cy.wait(2000);
    cy.get('input[name="author"]').type('kari');
    cy.wait(2000);
    cy.get('input[name="year"]').type('2025');
    cy.wait(2000);
    cy.get('input[name="pages"]').type('498');cy.wait(2000);
    //cy.get('input[name="coverImageUrl"]').type('https://example.com/khemjira-cover.jpg');

    cy.get('button[type="submit"]').click();

    cy.contains('เพิ่มหนังสือสำเร็จ!').should('be.visible');

    // ✅ แก้ไขตรงนี้
    cy.url().should('include', 'http://localhost:3000');
  });
});
