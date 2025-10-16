describe('TC03 - ทดสอบการเข้าไปดูข้อมูลของหนังสือ', () => {
  it('ควรสามารถเปิดดูข้อมูลหนังสือได้', () => {
    // เข้า login ก่อน
    cy.visit('http://localhost:3000/login');

    cy.get('input[name="email"]').type('panwad@gmail.com');
    cy.wait(2000);
    cy.get('input[name="password"]').type('k123456789');
    cy.wait(2000);
    cy.get('button[type="submit"]').click();

    // รอหน้า homepage โหลด
    cy.get('button').contains('ออกจากระบบ').should('be.visible');
    cy.wait(2000);

    // เลือกหนังสือที่ต้องการดู
    cy.contains('Khemjira').click(); // ใช้ชื่อหนังสือจริง
    cy.wait(3000);

    // ตรวจสอบข้อมูลหนังสือในหน้า detail
    cy.get('h4').contains('Khemjira').should('be.visible');       // Title
    cy.contains('ผู้แต่ง: kari').should('be.visible');             // Author
    cy.contains('ปี: 2025 | หน้า: 498').should('be.visible');       // Year & Pages

    cy.log('ผลลัพธ์จริง: เข้าไปดูหนังสือรายเล่มได้สำเร็จ');
    cy.log('สถานะ: ผ่าน ✅');
  });
});
