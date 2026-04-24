const App = () => {
  return (
    <main className="page">
      <section className="signin-panel">
        <div className="signin-content">
          <button className="back-btn" aria-label="Go back">
            ←
          </button>
          <h1>Sign in</h1>

          <form className="signin-form">
            <label htmlFor="email">Email<span>*</span></label>
            <input id="email" type="email" />

            <div className="password-label-row">
              <label htmlFor="password">Password<span>*</span></label>
              <a href="#">Forgot password?</a>
            </div>
            <div className="password-input-wrap">
              <input id="password" type="password" />
              <button type="button" className="icon-btn" aria-label="Show password">
                👁
              </button>
            </div>

            <button type="submit" className="signin-btn">Sign in</button>
          </form>

          <div className="divider"><span>or</span></div>

          <div className="alt-actions">
            <button className="alt-btn">🟢 Continue with Google</button>
            <button className="alt-btn">🔑 Continue with SSO</button>
            <button className="alt-btn">See other options</button>
          </div>

          <p className="signup-copy">Don&apos;t have an account? <a href="#">Sign up</a></p>
        </div>

        <p className="footer-links">
          <a href="#">Resend verification email</a>
          <span>|</span>
          <a href="#">Can&apos;t log in? Click here.</a>
        </p>
      </section>

      <section className="hero-panel">
        <div className="hero-logo">make</div>
        <div className="hero-content">
          <h2>Bring ideas to life <span>#withMake</span></h2>
          <p>
            From tasks and workflows to apps and systems, build and automate anything
            in one powerful visual platform.
          </p>
          <p className="trust-copy">Trusted by 500 000+ Makers | Free forever</p>
        </div>
      </section>
    </main>
  );
};

export default App;
