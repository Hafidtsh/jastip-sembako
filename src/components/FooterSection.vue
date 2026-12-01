<template>
  <footer class="footer">
    <div class="footer-top">
      <span class="wordmark">GAS<span>MART</span></span>
      <p class="mono">Pangkalan Gas Resmi · Padalarang</p>
    </div>
    <div class="footer-bottom mono">
      <span>© 2025 GasMart</span>
      <span>WhatsApp:
        <a href="https://wa.me/62895394023138" target="_blank" rel="noopener">
          +62 895-3940-23138
        </a>
      </span>
    </div>
  </footer>
</template>

<style scoped>
.footer {
  padding: 40px 24px 32px;
  border-top: 1px solid var(--border);
  display: flex;
  flex-direction: column;
  gap: 24px;
}
.footer-top { display: flex; flex-direction: column; gap: 6px; }

.wordmark {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 24px;
  letter-spacing: 0.08em;
  color: var(--text);
}
.wordmark span { color: var(--accent); }

.footer-top p { font-size: 12px; color: var(--muted); letter-spacing: 0.1em; }

.footer-bottom {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  justify-content: space-between;
  font-size: 12px;
  color: var(--muted);
  letter-spacing: 0.06em;
  border-top: 1px solid var(--border);
  padding-top: 20px;
}
.footer-bottom a {
  color: var(--accent);
  text-decoration: none;
  transition: opacity 0.2s;
}
.footer-bottom a:hover { opacity: 0.7; }

@media (max-width: 600px) {
  .footer { padding: 28px 16px 24px; }
}
</style>
