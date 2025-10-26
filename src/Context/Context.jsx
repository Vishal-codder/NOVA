import { createContext, useEffect, useState } from "react";
import runChat from "../confuig/confuig";
export const Context = createContext();
const ContextProvider = (props) => {
    const[input,setinput]=useState("");
    const[recentprompt,setrecentprompt]=useState("");
    const[prevprompt,setpreveousprompt]=useState([]);
    const[showresult,setshowresult]=useState(false);
    const[loading,setloading]=useState(false);
    const[resultdata,setresultdata]=useState("");   
    const[error,seterror]=useState("");
    const newChat=()=>{
        setloading(false);
        setshowresult(false);
    }
    const onsent = async (prompt) => {
        const queary=prompt||input;
        if(!queary.trim()) return;
        try{
            setresultdata("");
            setloading(true);
            setshowresult(true);
            seterror("");
            setrecentprompt(queary);
            setpreveousprompt(prev=>[...prev,queary]);
            const result = await runChat(queary);
            if(result){
                let responseArray=result.split("**");
                let newresponse="";
                for(let i=0;i<responseArray.length;i++){
                    if(i%2===0){
                        newresponse+=responseArray[i];
                    }
                    else{
                        newresponse+=responseArray[i];
                    }
                }
                setresultdata(newresponse);
            }
            else{
                seterror("Something went wrong. Please try again later.");
            }}
            catch(err){
                seterror("Something went wrong. Please try again later.");
            }
            finally{
                setloading(false);
                setinput("");
            }
};

  const contextValue = {
   input,setinput,recentprompt,setrecentprompt,prevprompt,setpreveousprompt,
   showresult,setshowresult,loading,setloading,resultdata,setresultdata,onsent
  }; 

  return (
    <Context.Provider value={contextValue}>
      {props.children}
    </Context.Provider>
  );
};

export default ContextProvider;