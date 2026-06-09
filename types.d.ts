export {};

declare global {
  interface Window {
    DIRECTUS_URL: string;
    openProcedimientoModal: (collection: string, title: string) => void;
    openProcedimientoEditModal: (itemId: string, collection: string) => void;
    openComunicadoModal: () => void;
    confirmDelete: (button: HTMLButtonElement) => void;
    openEditModal: (button: HTMLButtonElement) => void;
  }
}