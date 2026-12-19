interface DikidiWidgetOptions {
  home?: string;
  start?: string;
  mode?: string;
  backdrop?: string;
  domain?: string;
}

interface DikidiGlobal {
  openModal?: (url: string, options?: DikidiWidgetOptions) => void;
}

interface Window {
  dikidi?: DikidiGlobal;
}
