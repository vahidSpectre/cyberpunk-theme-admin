import React from 'react';
import ConfirmationModal from './ConfirmationModal';
import type { ConfirmationModalProps } from '../_types/components/ConfirmationModal.types';

const CreateConfirmationModal: React.FC<Omit<ConfirmationModalProps, 'confirmVariant'>> = (props) => {
    return (
        <ConfirmationModal
            {...props}
            title={props.title || 'Confirm Action'}
            confirmText={props.confirmText || 'Confirm'}
            confirmVariant="primary"
        />
    );
};

export default CreateConfirmationModal;