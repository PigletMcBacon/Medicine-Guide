/// <reference types="vite/client" />

declare module 'virtual:guidelines' {
  import type { ParsedGuideline } from './types/guideline';
  export const guidelines: ParsedGuideline[];
  export default guidelines;
}
