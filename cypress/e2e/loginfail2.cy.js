describe('LP03 - ปล่อยช่องว่างในการเข้าสู่ระบบ', () => {
  it('ควรแสดงข้อความเตือนเมื่อไม่กรอก Email/Password', () => {
    cy.visit('http://localhost:3000/login');

    // ไม่กรอกข้อมูล
    cy.get('button[type="submit"]').click();

    // ตรวจสอบข้อความเตือน (HTML Validation)
    cy.get('input[name="email"]:invalid').should('exist');
    cy.get('input[name="password"]:invalid').should('exist');

    cy.log('ผลลัพธ์จริง: ระบบแสดงข้อความแจ้งเตือนถูกต้อง');
    cy.log('สถานะ: ผ่าน ✅');
  });
});