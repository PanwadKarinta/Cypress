describe('TC04 - ทดสอบการ Update ข้อมูลหนังสือ', () => {
  it('ควรสามารถแก้ไขข้อมูลหนังสือได้สำเร็จ', () => {
    // login
    cy.visit('http://localhost:3000/login');
    cy.get('input[name="email"]').type('panwad@gmail.com');
    cy.wait(2000);
    cy.get('input[name="password"]').type('k123456789');
    cy.wait(2000);
    cy.get('button[type="submit"]').click();

    cy.get('button').contains('ออกจากระบบ').should('be.visible');

    // เลือกหนังสือ
    cy.contains('Khemjira').click();
    cy.wait(2000);

    // กดแก้ไข
    cy.contains('✏️ แก้ไข').click();
    cy.wait(2000);

    // แก้ไขจำนวนหน้า
    cy.get('input[name="pages"]').clear().type('400');
    cy.wait(2000);
    cy.get('button[type="submit"]').click();
    cy.wait(2000);

    // ✅ ตรวจสอบผลลัพธ์ด้วยข้อมูลจริง
    cy.contains('ปี: 2025 | หน้า: 400').should('be.visible');

    cy.log('ผลลัพธ์จริง: อัพเดตข้อมูลหนังสือสำเร็จ');
    cy.log('สถานะ: ผ่าน ✅');
  });
});
