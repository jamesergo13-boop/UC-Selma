// Simple client-side auth demo using localStorage.
// NOTE: For any real site, never store plaintext passwords in localStorage.
// Use a secure backend with proper password hashing (bcrypt/argon2) and HTTPS.

(function(){
  // SIGN UP
  const signupForm = document.getElementById('signupForm');
  if (signupForm) {
    signupForm.addEventListener('submit', function(e){
      e.preventDefault();
      const username = document.getElementById('signupUsername').value.trim();
      const password = document.getElementById('signupPassword').value;
      if (!username || !password) { alert('Please enter username and password.'); return; }
      if (localStorage.getItem('ucselma_user_' + username)) { alert('Username already exists.'); return; }
      // store simple json (demo only)
      const record = { username: username, password: password };
      localStorage.setItem('ucselma_user_' + username, JSON.stringify(record));
      alert('Account created! You can now log in.');
      signupForm.reset();
    });
  }

  // LOGIN
  const loginForm = document.getElementById('loginForm');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e){
      e.preventDefault();
      const username = document.getElementById('loginUsername').value.trim();
      const password = document.getElementById('loginPassword').value;
      const raw = localStorage.getItem('ucselma_user_' + username);
      if (!raw) { alert('Invalid credentials.'); return; }
      try {
        const record = JSON.parse(raw);
        if (record.password === password) {
          localStorage.setItem('loggedInUser', username);
          window.location.href = 'dashboard.html';
          return;
        } else {
          alert('Invalid credentials.');
        }
      } catch(err) {
        alert('Login error.');
      }
    });
  }

  // Small enhancement: prefill username if stored
  const logged = localStorage.getItem('loggedInUser');
  if (logged && window.location.pathname.endsWith('login.html')) {
    // if already logged in, go to dashboard
    window.location.href = 'dashboard.html';
  }
})();
