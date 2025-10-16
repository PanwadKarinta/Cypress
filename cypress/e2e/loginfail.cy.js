describe('LP02 - ตรวจสอบการเข้าสู่ระบบที่ไม่ถูกต้อง', () => {
  it('ควรแสดงข้อความแจ้งเตือนเมื่อใส่ข้อมูลผิด', () => {
    cy.visit('http://localhost:3000/login');

    // กรอกข้อมูลผิด
    cy.get('input[name="email"]').type('panwad1@gmail.com');
    cy.wait(2000);
    cy.get('input[name="password"]').type('k1234567890');
    cy.wait(2000);
    cy.get('button[type="submit"]').click();

    // ตรวจสอบว่ามีข้อความแจ้งเตือน
    cy.contains('เข้าสู่ระบบล้มเหลว').should('be.visible');

    cy.log('ผลลัพธ์จริง: มีการแจ้งเตือนว่า “เข้าสู่ระบบล้มเหลว”');
    cy.log('สถานะ: ผ่าน ✅');
  });
});