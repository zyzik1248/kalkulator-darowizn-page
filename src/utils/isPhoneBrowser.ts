// Browser zoom changes the viewport width, so it cannot identify a phone.
export function isPhoneBrowser() {
  const hints = (navigator as Navigator & { userAgentData?: { mobile: boolean } }).userAgentData;
  return hints?.mobile ?? /iPhone|iPod|Android.*Mobile|Windows Phone/i.test(navigator.userAgent);
}
