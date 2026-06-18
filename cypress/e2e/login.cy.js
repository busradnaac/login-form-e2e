describe("Login Form Testleri", () => {
  beforeEach(() => {
    cy.visit("http://localhost:5173");
  });

  it("Başarılı form doldurulduğunda success sayfasına gidebiliyorum", () => {
    cy.get('input[type="text"]').type("test@email.com");
    cy.get('input[type="password"]').type("Test123!");
    cy.get('input[type="checkbox"]').check();
    cy.get('button[type="submit"]').click();
    cy.contains("Giriş Başarılı").should("be.visible");
  });

  it("Email yanlış girildiğinde 1 hata mesajı çıkıyor ve buton disabled", () => {
    cy.get('input[type="text"]').type("yanlis-email");
    cy.get('[data-testid="email-error"]').should("have.length", 1);
    cy.get('[data-testid="email-error"]').should("contain", "Geçerli bir email adresi giriniz");
    cy.get('button[type="submit"]').should("be.disabled");
  });

  it("Email ve password yanlış girildiğinde 2 hata mesajı çıkıyor", () => {
    cy.get('input[type="text"]').type("yanlis-email");
    cy.get('input[type="password"]').type("zayif");
    cy.get('[data-testid="password-error"]').should("be.visible");
    cy.get('button[type="submit"]').should("be.disabled");
  });

  it("Şartlar kabul edilmediğinde buton disabled kalıyor", () => {
    cy.get('input[type="text"]').type("test@email.com");
    cy.get('input[type="password"]').type("Test123!");
    cy.get('button[type="submit"]').should("be.disabled");
  });
});
