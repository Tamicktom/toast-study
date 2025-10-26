import { toast } from './toast';

import './style.css';

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div>
    <button id="toast-button">Show Toast</button>
  </div>
`;

function showToast() {
  toast("Hello, world!");
}

const toastButton = document.querySelector<HTMLButtonElement>("#toast-button")!;
toastButton.addEventListener("click", showToast);