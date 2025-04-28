import styles from "./Sidebar.module.css"; 
import { useState } from "react";
import ModalPost from "../Modal/ModalPost";
import { MdAddBox } from "react-icons/md";

export default function NewPost() {
  const [showModal, setShowModal] = useState(false);

  return (
    <>
      <div>
        <button className="tab-button" onClick={() => setShowModal(true)}>
          <MdAddBox size={20} />
        </button>
      </div>
      {showModal && <ModalPost onClose={() => setShowModal(false)} />}
    </>
  );
}
