'use client';
import React from 'react';
import Portal from './portal';

interface SimpleModalProps {
  isOpen: boolean;
  onClose: () => void;
  children: React.ReactNode;
}

const Modal: React.FC<SimpleModalProps> = ({ isOpen, onClose, children }) => {
  if (!isOpen) return null;

  return (
    <Portal wrapperId="react-portal-wrapper">
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
        <div className="relative w-full max-w-md p-6 bg-white rounded-lg shadow-lg">
          <button
            onClick={onClose}
            className="absolute text-xl font-bold text-gray-500 top-2 right-2 hover:text-black"
          >
            ✖
          </button>
          {children}
        </div>
      </div>
    </Portal>
  );
};

export default Modal;
