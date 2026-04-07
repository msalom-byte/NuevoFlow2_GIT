export function createNavbar(title) {
  return `
    <nav id="navbar">
      <h1>${title}</h1>
    </nav>
  `;
}

export function createContent(text) {
  return `
    <div>
      <p>${text}</p>
    </div>
  `;
}

export function createButton(text) {
  const styles = `
    <style>
      .modern-button {
        padding: 12px 24px;
        border: none;
        border-radius: 8px;
        background-color: #007bff;
        color: white;
        font-size: 16px;
        font-weight: 500;
        cursor: pointer;
        transition: all 0.3s ease;
        box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
      }

      .modern-button:hover {
        background-color: #0056b3;
        box-shadow: 0 6px 8px rgba(0, 0, 0, 0.15);
        transform: translateY(-2px);
      }

      .modern-button:active {
        transform: translateY(0);
      }

      .modern-button:disabled {
        background-color: #ccc;
        cursor: not-allowed;
        box-shadow: none;
      }
    </style>
  `;

  return `
    ${styles}
    <div style="padding: 20px; text-align: center;">
      <button id="changeNavbarBtn" class="modern-button">${text}</button>
    </div>
  `;
}
