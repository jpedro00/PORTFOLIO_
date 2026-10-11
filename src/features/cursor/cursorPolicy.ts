export interface CursorCapabilities {
  fine: boolean;
  hover: boolean;
  reducedMotion: boolean;
  focused: boolean;
  pointerType: string;
}

export function shouldUseCustomCursor(capabilities: CursorCapabilities) {
  return capabilities.fine && capabilities.hover && !capabilities.reducedMotion && capabilities.focused && capabilities.pointerType === 'mouse';
}
