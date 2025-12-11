import { createContext, useState, useCallback, type ReactNode } from "react";

interface UiContextType {
  isSidebarOpen: boolean;
  isSidebarCollapsed: boolean;
  isModalOpen: boolean;
  modalContent: ReactNode | null;
  toggleSidebar: () => void;
  collapseSidebar: () => void;
  expandSidebar: () => void;
  openModal: (content: ReactNode) => void;
  closeModal: () => void;
}

export const UiContext = createContext<UiContextType | undefined>(undefined);

interface UiProviderProps {
  children: ReactNode;
}

export function UiProvider({ children }: UiProviderProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalContent, setModalContent] = useState<ReactNode | null>(null);

  const toggleSidebar = useCallback(() => {
    setIsSidebarOpen((prev) => !prev);
  }, []);

  const collapseSidebar = useCallback(() => {
    setIsSidebarCollapsed(true);
  }, []);

  const expandSidebar = useCallback(() => {
    setIsSidebarCollapsed(false);
  }, []);

  const openModal = useCallback((content: ReactNode) => {
    setModalContent(content);
    setIsModalOpen(true);
  }, []);

  const closeModal = useCallback(() => {
    setIsModalOpen(false);
    // İçeriği modal kapandıktan sonra temizle
    setTimeout(() => setModalContent(null), 200);
  }, []);

  const value: UiContextType = {
    isSidebarOpen,
    isSidebarCollapsed,
    isModalOpen,
    modalContent,
    toggleSidebar,
    collapseSidebar,
    expandSidebar,
    openModal,
    closeModal,
  };

  return <UiContext.Provider value={value}>{children}</UiContext.Provider>;
}
