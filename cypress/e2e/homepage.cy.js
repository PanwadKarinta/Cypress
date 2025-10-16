describe('TC01 - Login → Home → Logout', () => {
  it('ควรเข้าสู่ระบบ, เข้า Home และ logout ออก', () => {
    // 1️⃣ เข้าหน้า Login
    cy.visit('http://localhost:3000/login');
    cy.wait(500);

    // 2️⃣ กรอกข้อมูลเข้าสู่ระบบ
    cy.get('input[name="email"]').type('panwad@gmail.com');
    cy.wait(2000);
    cy.get('input[name="password"]').type('k123456789');
    cy.wait(2000);

    cy.get('button[type="submit"]').contains('เข้าสู่ระบบ').click();

    // 3️⃣ ตรวจสอบว่าไปหน้า Home
    cy.url().should('eq', 'http://localhost:3000/');
    cy.contains('Book Next App').should('be.visible');
    cy.contains('👋 สวัสดี').should('be.visible');

    cy.log('ผลลัพธ์จริง: เข้าสู่ระบบสำเร็จ ✅');
    cy.wait(2000);

    // 4️⃣ Logout
    cy.get('button').contains('ออกจากระบบ').click();
    cy.wait(2000);

    // ตรวจสอบว่าไปหน้า Login
    cy.url().should('include', '/login');
    cy.contains('เข้าสู่ระบบ').should('be.visible');

    cy.log('ผลลัพธ์จริง: Logout สำเร็จ ✅');
  });
});