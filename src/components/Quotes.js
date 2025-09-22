import { useEffect, useRef, useState } from "react";

const Quotes = () => {

    console.log("Rendered Quotes");

    const time = 10;

    const [quote, setQuote] = useState(null);
    const [author, setAuthor] = useState(null);

    const [timeLeft,setTimeLeft] = useState(time);

    const timeRef = useRef(time);

   

    useEffect(() => {
        console.log("Rendered");
        fetchData();

        // const interval = setInterval(() => {
        //     fetchData();
        // },(time*1000));

        setTimeLeft(time);

        const tick = setInterval(() =>{
            setTimeLeft((previousTime)=>{
                if(previousTime <=  1){
                    fetchData();
                    return time;
                }
                return previousTime - 1;
            });
        }, 1000);

        // timeRef.current = time;

        // const tick = setInterval(() =>{
        //     if (timeRef.current <= 1){
        //         fetchData();
        //         timeRef.current = time;
        //     }else{
        //         timeRef.current = timeRef.current-1;
        //     }
        // },1000);


        return () => {
            console.log("Cleared");
            clearInterval(tick);
        }
    },[]);

    const fetchData = async () =>{
        const API_DATA = await fetch("https://aot-api.vercel.app/quote");
        
        const json = await API_DATA.json();
        console.log(json.author);
        console.log(json.quote);

        console.log("Setting Quotes for : ",json.author);
        setQuote(json.quote);
        setAuthor(json.author);
    };
    return (

        <div className="quoteContainer">
            <div className="quoteBody">
                <h6 className="timer">Next In: {timeLeft}</h6>
                {/* <h6 className="timer">Next In: {timeRef.current}</h6> */}
                <h4>{quote}</h4>
                <p>---------------------------------</p>
                <h5>BY - <i>{author}</i></h5>
            </div>
        </div>

    );

};

export default Quotes;