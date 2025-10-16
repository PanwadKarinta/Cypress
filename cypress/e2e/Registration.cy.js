describe("RT01 - ทดสอบการลงทะเบียนด้วยข้อมูลครบถ้วน", () => {
  it("ควรลงทะเบียนสำเร็จและนำไปยังหน้า Login", () => {
    cy.visit("http://localhost:3000/register"); // URL ของหน้า register

    // กรอกข้อมูลครบทุกช่อง (selector ตรงกับ input จริง)
    cy.get('input[name="name"]').type("tast");
    cy.wait(2000);
    cy.get('input[name="email"]').type("test@gmail.com");
    cy.wait(2000);
    cy.get('input[name="password"]').type("123456");
    cy.wait(2000);
    cy.get('input[name="confirm"]').type("123456");
    cy.wait(2000);

    // กดปุ่มสมัคร
    cy.get('button[type="submit"]').click();

    // ตรวจสอบว่า router push ไป /login
    cy.url().should("include", "/login");
  });
});
