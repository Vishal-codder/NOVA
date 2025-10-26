import './main.css';
import '@fortawesome/fontawesome-free/css/all.min.css';
import icon_1 from '../../assets/channels4_profile.jpg';
import nova from '../../assets/nova.png';
import { useContext } from 'react';
import { Context } from '../../Context/Context';

function FrontPage() {
    const {
        input, setinput, recentprompt, setrecentprompt,
        prevprompt, setpreveousprompt,
        showresult, setshowresult,
        loading, setloading,
        resultdata, setresultdata,
        onsent
    } = useContext(Context);

    return (
        <div className='main'>
            {/* Top Bar */}
            <div className='top_1'>
                <h3>NOVA</h3>
                <div className='rigth'>
                    <img className="cursor-target" src={icon_1} alt='Profile Icon' />
                </div>
            </div>

            {/* Main Container */}
            <div className='Main_container'>
                {!showresult ? (
                    <>
                        {/* Welcome Section */}
                        <div className='greed'>
                            <h2>Welcome to Nova</h2>
                            <h2>How can I Help You Today?</h2>
                        </div>

                        {/* Cards Section */}
                        <div className="cards">
                            <div  className="card  cursor-target ">
                                <p>Suggest beautiful places to see on an upcoming road trip</p>
                                <i className="fa-regular fa-compass"></i>
                            </div>
                            <div className="card  cursor-target">
                                <p>Briefly summarize this concept: urban planning</p>
                                <i className="fa-regular fa-lightbulb"></i>
                            </div>
                            <div className="card  cursor-target">
                                <p>Brainstorm team bonding activities for our work retreat</p>
                                <i className="fa-regular fa-message"></i>
                            </div>
                            <div className="card  cursor-target">
                                <p>Tell me about React js and React native</p>
                                <i className="fa-regular fa-file-code"></i>
                            </div>
                        </div>
                    </>
                ) : (
                    <>
                        {/* Result Box */}
                        <div className='result_box cursor-target'>
                            <div className='result-title cursor-target'>
                                <img src={nova} alt='Nova Logo' />
                                <p>{recentprompt}</p>
                            </div>
                            <div className='result-data'>
                               
                                {loading ? (
                                    <div className='loder'>
                                        <hr />
                                        <hr />
                                        <hr />
                                        <hr />
                                    </div>
                                ) : (
                                    <p className='ai'>{resultdata}</p>
                                )}
                            </div>
                        </div>
                    </>
                )}

                {/* Footer / Search Box */}
                <div className='footer'>
                    <div className='search_box cursor-target'>
                        <input
                            type='text'
                            placeholder='Ask me anything...'
                            value={input}
                            onChange={(e) => setinput(e.target.value)}
                        />
                        <div className="icon_2">
                            <i className="fa-regular fa-images"></i>
                            <i className="fa-solid fa-microphone-lines"></i>
                            <i
                                className="fa-regular fa-paper-plane"
                                onClick={() => onsent(input)}
                            ></i>
                        </div>
                    </div>
                    <p className='bottom-info'>
                        Nova may display inaccurate info, including about people, so double-check its responses. Your privacy and Nova Apps
                    </p>
                </div>
            </div>
        </div>
    );
}

export default FrontPage;
