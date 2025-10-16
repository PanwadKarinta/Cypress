describe('TC05 - ทดสอบการลบหนังสือที่มี', () => {
  it('ควรสามารถลบหนังสือได้สำเร็จ', () => {
    // Login
    cy.visit('http://localhost:3000/login');

    cy.get('input[name="email"]').type('panwad@gmail.com');
    cy.get('input[name="password"]').type('k123456789');
    cy.get('button[type="submit"]').click();

    // รอหน้า homepage โหลด
    cy.get('button').contains('ออกจากระบบ').should('be.visible');

    // เลือกหนังสือ Khemjira
    cy.contains('Khemjira').click();

    // กดปุ่มลบ และ confirm dialog
    cy.on('window:confirm', () => true); // ตอบตกลง confirm
    cy.contains('🗑️ ลบ').click();

    // ตรวจสอบว่า redirect กลับไป homepage
    cy.url().should('include', 'http://localhost:3000');

    // ตรวจสอบว่า Khemjira ไม่อยู่ในหน้า homepage แล้ว
    cy.contains('Khemjira').should('not.exist');

    cy.log('ผลลัพธ์จริง: ลบหนังสือสำเร็จ');
    cy.log('สถานะ: ผ่าน ✅');
  });
});
