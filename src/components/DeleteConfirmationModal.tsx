import React from 'react';
import ConfirmationModal from './ConfirmationModal';
import type { ConfirmationModalProps } from '../_types/components/ConfirmationModal.types';

const DeleteConfirmationModal: React.FC<Omit<ConfirmationModalProps, 'confirmVariant'>> = (props) => {
    return (
        <ConfirmationModal
            {...props}
            title={props.title || 'Confirm Deletion'}
            confirmText={props.confirmText || 'Delete'}
            confirmVariant="danger"
        />
    );
};

export default DeleteConfirmationModal;