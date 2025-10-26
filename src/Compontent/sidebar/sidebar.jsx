import icon_1 from '../../assets/nova.png'
import '@fortawesome/fontawesome-free/css/all.min.css';
import './sidebar.css';
import { useContext, useState } from 'react';
import { Context } from '../../Context/Context';
function Sidebar() {
    const [ectended, setextended] = useState(false);
    const {
        input, setinput, recentprompt, setrecentprompt,
        prevprompt, setpreveousprompt,
        showresult, setshowresult,
        loading, setloading,
        resultdata, setresultdata,
        onsent
    } = useContext(Context);
    const loadprompt = async (prompt) => {
        setrecentprompt(prompt);
        await onsent(prompt);
    }
    return (
        <div className="sidebar">
            <div className='top'>
                <div className="navo">
                    <img onClick={() => setextended(prev => !prev)} src={icon_1} alt='' />
                    {ectended ? <h2>NOVA</h2> : null}
                </div>
                <div className="newchat">
                    <i class="fa-solid fa-plus"></i>
                    {ectended ? <div className='recent'>
                        <p className='recent_chats'>Recent</p>
                        {}
                    </div> : null}
                </div>
                <div className='search'>
                    <i class="fa-solid fa-magnifying-glass"></i>
                    {ectended ? <p>Search Chat</p> : null}
                </div>
                <div className="Libary">
                    <i class="fa-solid fa-photo-film"></i>
                    {ectended ? <p>Libary</p> : null}
                </div>
                <div className='Projects'>
                    <i class="fa-regular fa-folder"></i>
                    {ectended ? <p>Projects</p> : null}
                </div>
                {ectended ?
                    <div className="Recent">
                        <p className='bo'>Recent :</p>
                        <p>What is the Fullform of html</p>
                    </div> : null}
            </div>
            <div className='bottom'>
                <div className='help'>
                    <i class="fa-solid fa-circle-question"></i>
                    {ectended ? <p>Help</p> : null}
                </div>
                <div className='Activity'>
                    <i class="fa-regular fa-clock"></i>
                    {ectended ? <p>Activity</p> : null}
                </div>
                <div className='Setting'>
                    <i class="fa-solid fa-gear"></i>
                    {ectended ? <p>Setting</p> : null}
                </div>
            </div>
        </div>

    )
}
export default Sidebar;