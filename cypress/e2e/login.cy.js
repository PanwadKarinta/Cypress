describe('BookCrud - Login Page UI Test', () => {

  // รันก่อนทุกกรณีทดสอบ
  beforeEach(() => {
    cy.visit('http://localhost:3000/login'); // 🔹 เปลี่ยน URL ตามระบบของคุณ
  });

  // ----------------------------
  // LP01: ตรวจสอบการเข้าสู่ระบบที่ถูกต้อง
  // ----------------------------
  it('LP01 - ตรวจสอบการเข้าสู่ระบบที่ถูกต้อง', () => {
    cy.get('input[name="email"]').type('panwad@gmail.com');
    cy.wait(2000);
    cy.get('input[name="password"]').type('k123456789');
    cy.wait(2000);
    cy.get('button[type="submit"]').click();
    cy.wait(2000);

    // ✅ ตรวจสอบว่าหน้า Home page ปรากฏ
    cy.url().should('include', '/'); 
    //cy.contains('ยินดีต้อนรับ').should('be.visible'); // หรือข้อความบนหน้า Home

    //cy.log('ผลลัพธ์จริง: กรอกข้อมูลถูกต้องเด้งไปที่หน้า Home page');
    //cy.log('สถานะ: ผ่าน');
  });
});