import { useEffect, useState } from "react";

const WelcomeMessage = () => {
    const [message, setMessage] = useState()

    useEffect(() => {
        const currentTime = new Date()
        const hours = currentTime.getHours()
        let newMessage = '';

        if(hours < 12){
            newMessage = "goedemorgen"
        } if(hours > 12){
            newMessage = "goedemiddag"
        }  if(hours > 18){
            newMessage = "Goedenavond"
        }

        setMessage(newMessage)

    })

    return ( 
        <>
        <h2>{message}</h2>
        </>
     );
}
 
export default WelcomeMessage;