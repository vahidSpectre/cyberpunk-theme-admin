import React, { useEffect } from 'react';
import type { ConfirmationModalProps } from '../_types/components/ConfirmationModal.types';

const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
    isOpen,
    onClose,
    onConfirm,
    title,
    children,
    confirmText = 'Confirm',
    cancelText = 'Cancel',
    confirmVariant = 'primary'
}) => {
    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                onClose();
            }
        };

        if (isOpen) {
            document.addEventListener('keydown', handleKeyDown);
        }

        return () => {
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [isOpen, onClose]);

    if (!isOpen) {
        return null;
    }
    
    const confirmButtonColors = confirmVariant === 'danger'
        ? 'bg-pink-600/80 hover:bg-pink-500 border-pink-500/50 hover:border-pink-500'
        : 'bg-cyan-600/80 hover:bg-cyan-500 border-cyan-500/50 hover:border-cyan-500';

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
            aria-labelledby="modal-title"
            role="dialog"
            aria-modal="true"
            onClick={onClose}
        >
            <div
                className="relative bg-gray-900/80 border-2 border-cyan-500/30 rounded-lg shadow-2xl shadow-cyan-500/10 w-full max-w-md m-4"
                onClick={(e) => e.stopPropagation()} // Prevent closing when clicking inside
            >
                {/* Glitchy border effect */}
                <div className="absolute -inset-1 bg-pink-500/30 rounded-lg blur opacity-25 animate-pulse"></div>

                <div className="relative">
                    <div className="p-6">
                        <div className="text-center">
                            <h3 className="text-2xl font-bold font-orbitron text-white" id="modal-title">
                                {title}
                            </h3>
                            <div className="mt-4 text-sm text-gray-300">
                                {children}
                            </div>
                        </div>
                    </div>
                    <div className="bg-black/30 px-6 py-4 flex flex-col-reverse sm:flex-row sm:justify-end sm:space-x-4 space-y-2 space-y-reverse sm:space-y-0">
                        <button
                            type="button"
                            onClick={onClose}
                            className="w-full sm:w-auto justify-center rounded-md border border-gray-600/80 bg-gray-800/80 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-gray-700/80 transition-all"
                        >
                            {cancelText}
                        </button>
                        <button
                            type="button"
                            onClick={onConfirm}
                            className={`w-full sm:w-auto justify-center rounded-md border-2 border-transparent px-4 py-2 text-base font-bold text-white shadow-sm transition-all ${confirmButtonColors}`}
                        >
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ConfirmationModal;