/// <reference types="vite/client" />

interface Window {
  __gads_loaded?: boolean;
  dataLayer?: any[];
  gtag?: (...args: any[]) => void;
}