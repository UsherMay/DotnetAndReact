import {useEffect, useState} from "react";

function HelloFromNetApi() {
    const [message, setMessage] = useState('');
    // const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        //fetch('https://localhost:5016/api/hello')
        fetch('https://localhost:7200/api/hello')
            .then(res => res.text())
            .then(setMessage)
            .catch(console.error);
    }, []);


    return (
        <div>
            <h1>{message}</h1>
        </div>
    )
}

export default HelloFromNetApi
