// The showcase's account.js makes one sign-in button. It waits in #account (index.html) until the header shows it.
function holdAccountButton(slot: HTMLElement | null) {
  const button = document.querySelector('[data-account-widget]');
  const home = slot ?? document.getElementById('account');
  if (button && home) home.appendChild(button);
}

export default function AccountSlot() {
  // The menu must open above the map.
  return <div ref={holdAccountButton} className="relative z-[1500]" data-help="account" />;
}
