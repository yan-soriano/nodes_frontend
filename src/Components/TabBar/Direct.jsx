import '../../Styles/Chats.css'
import { FaArrowUp } from "react-icons/fa";

function Direct() {

    return (
        <div className="direct">
            <div className='messages'>
                <h3 className='message'>Hello World! This is my first ever message in Nodes</h3>
            </div>
            <div className="add-message">
                <textarea
                    placeholder="Напишите сообщение..."
                />
                <button type="add-message-btn"><FaArrowUp size={25} color="#fff" /></button>
            </div>
            
        </div>
    ); 
}

export default Direct;