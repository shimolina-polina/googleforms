import Button from "../../shared/button/Button.tsx";
import Modal from "../../shared/modal/Modal.tsx";

export default function ErrorDialog ({error, handleClose} : {error: string, handleClose: () => void}) {
    return (
        <Modal isOpen={!!error} onClose={handleClose}>
            <h1 style={{fontSize: '3rem'}}>Ошибка</h1>
            <p style={{fontSize: '2rem', marginTop: '1rem', marginBottom: '1rem'}}>{error}</p>
            <Button onClick={handleClose}>Ок</Button>
        </Modal>
    )
}