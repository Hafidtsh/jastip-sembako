<template>
  <nav class="navbar">
    <a href="#" class="wordmark">GAS<span>MART</span></a>
    <div class="nav-meta">
      <span class="mono status-dot">● OPEN</span>
      <span class="mono">08.00–20.00 WIB</span>
    </div>
  </nav>
</template>

<style scoped>
.navbar {
  position: sticky;
  top: 0;
  z-index: 100;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px 24px;
  background: rgba(11, 13, 16, 0.85);
  backdrop-filter: blur(12px);
  -webkit-backdrop-filter: blur(12px);
  border-bottom: 1px solid var(--border);
}

.wordmark {
  font-family: var(--font-display);
  font-weight: 700;
  font-size: 20px;
  letter-spacing: 0.08em;
  color: var(--text);
  text-decoration: none;
}
.wordmark span { color: var(--accent); }

.nav-meta {
  display: flex;
  align-items: center;
  gap: 16px;
  font-size: 11px;
  color: var(--muted);
}

.status-dot {
  color: var(--accent);
  font-size: 11px;
  animation: pulse-dot 2s infinite;
}

@keyframes pulse-dot {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.4; }
}
</style>
