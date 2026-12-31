/** Say something in a toast. It stays until it is dismissed and never takes focus. */
export function toast(text: string, state?: 'done' | 'working' | 'you' | 'stop' | 'idle' | 'off'): HTMLElement | undefined;
declare global {
  var OB: { version: string; toast: typeof toast; settle(): void } | undefined;
}
