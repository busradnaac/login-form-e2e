import { useState } from "react";

const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const passwordRegex = /^(?=.*[A-Z])(?=.*[0-9])(?=.*[!@#$%^&*]).{8,}$/;

function Login({ onSuccess }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [terms, setTerms] = useState(false);

  const emailError = email && !emailRegex.test(email)
    ? "Geçerli bir email adresi giriniz"
    : "";

  const passwordError = password && !passwordRegex.test(password)
    ? "Şifre en az 8 karakter, 1 büyük harf, 1 rakam ve 1 özel karakter içermeli"
    : "";

  const isFormValid =
    emailRegex.test(email) &&
    passwordRegex.test(password) &&
    terms;

  function handleSubmit(e) {
    e.preventDefault();
    if (isFormValid) {
      onSuccess();
    }
  }

  return (
    <div style={{ maxWidth: "400px", margin: "100px auto", fontFamily: "sans-serif" }}>
      <h2>Giriş Yap</h2>
      <form onSubmit={handleSubmit}>

        <div style={{ marginBottom: "16px" }}>
          <label>Email</label><br />
          <input
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ornek@email.com"
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
          {emailError && (
            <p style={{ color: "red", fontSize: "12px" }} data-testid="email-error">
              {emailError}
            </p>
          )}
        </div>

        <div style={{ marginBottom: "16px" }}>
          <label>Şifre</label><br />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Şifreniz"
            style={{ width: "100%", padding: "8px", marginTop: "4px" }}
          />
          {passwordError && (
            <p style={{ color: "red", fontSize: "12px" }} data-testid="password-error">
              {passwordError}
            </p>
          )}
        </div>

        <div style={{ marginBottom: "16px" }}>
          <input
            type="checkbox"
            id="terms"
            checked={terms}
            onChange={(e) => setTerms(e.target.checked)}
          />
          <label htmlFor="terms" style={{ marginLeft: "8px" }}>
            Şartları kabul ediyorum
          </label>
        </div>

        <button
          type="submit"
          disabled={!isFormValid}
          style={{
            width: "100%",
            padding: "10px",
            backgroundColor: isFormValid ? "#4CAF50" : "#ccc",
            color: "white",
            border: "none",
            cursor: isFormValid ? "pointer" : "not-allowed",
          }}
        >
          Giriş Yap
        </button>

      </form>
    </div>
  );
}

export default Login;