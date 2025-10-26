import TargetCursor from "../TargetCursor/TargetCursor";
import Background from "./background/react";
import FrontPage from "./Compontent/Main/main";
import Sidebar from "./Compontent/sidebar/sidebar";


function App() {
    return (
        <> <Background />
            <Sidebar />
            <FrontPage/>
             <TargetCursor/>
        </>
    )
}
export default App;