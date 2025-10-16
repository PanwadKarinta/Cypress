describe('RT03 - ทดสอบรหัสผ่านไม่ตรงกัน', () => {
  it('ควรแจ้งเตือนเมื่อรหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน', () => {
    cy.visit('http://localhost:3000/register');
    cy.wait(500);

    // กรอกข้อมูลครบทุกช่อง แต่รหัสผ่านและยืนยันรหัสผ่านไม่ตรงกัน
    cy.get('input[name="name"]').type('tast');
    cy.wait(2000);
    cy.get('input[name="email"]').type('tast@example.com');
    cy.wait(2000);
    cy.get('input[name="password"]').type('Teat1234');
    cy.wait(2000);
    cy.get('input[name="confirm"]').type('Test1234'); // ไม่ตรงกับ password
    cy.wait(2000);

    // กดปุ่ม Register
    cy.get('button[type="submit"]').click();

    // ตรวจสอบว่าแสดงข้อความแจ้งเตือนรหัสผ่านไม่ตรงกัน
    cy.contains('รหัสผ่านไม่ตรงกัน').should('be.visible');

    cy.log('ผลลัพธ์จริง: ระบบแจ้งเตือนถูกต้อง - รหัสผ่านไม่ตรงกัน');
    cy.log('สถานะ: ผ่าน ✅');
  });
});
