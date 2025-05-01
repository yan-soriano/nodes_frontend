import '../Styles/Profile.css'
import profileImage from '../Images/profile-image.jpg'
import { TbLogout } from "react-icons/tb";
import { BiEdit } from "react-icons/bi";

function Profile() {
    return (
        <div className="profile">
            <div className='profile-form'>
                <img src={profileImage} className='profile-image' />
                <img src={profileImage} className='circle-img' />
                <h1 className='nick-name'>Nick Name</h1>
                <p className='nickName'>@nick_name</p>
                <p className='description'>There is an information about me!</p>
                <div className='profile-btn'>
                    <button className='profile-btn-action'><BiEdit size={20}/>Edit</button>
                    <button className='profile-btn-action'><TbLogout size={20}/>Logout</button>
                </div>
            </div>
        </div>
    );
}

export default Profile;