describe('RT02 - ทดสอบการกรอกข้อมูลไม่ครบ', () => {
  it('ควรแจ้งเตือนให้กรอกข้อมูลครบถ้วน', () => {
    cy.visit('http://localhost:3000/register');
    cy.wait(500);

    // กรอกบางช่อง แต่ไม่กรอก email
    cy.get('input[name="name"]').type('tast');
    cy.wait(2000);
    cy.get('input[name="password"]').type('Teat1234');
    cy.wait(2000);
    cy.get('input[name="confirm"]').type('Teat1234');
    cy.wait(2000);
    cy.get('button[type="submit"]').click();

    // ✅ ตรวจสอบ HTML validation (required)
    cy.get('input[name="email"]:invalid').should('exist');

    cy.log('ผลลัพธ์จริง: ระบบแจ้งเตือนถูกต้อง - มีช่องที่ต้องกรอกครบถ้วน');
    cy.log('สถานะ: ผ่าน ✅');
  });
});