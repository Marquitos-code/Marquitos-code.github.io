export {};

declare global {
  interface Window {
    playHoverSound?: () => void;
  }
}
