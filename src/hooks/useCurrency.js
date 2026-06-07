import { useState, useEffect, use } from "react";

function useCurrencyinfo(currency) {
    // api call
    const [data, setData] = useState({})
    useEffect(() => {
        fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`)
        .then(res => res.json())
        .then(res => setData(res[currency]))
        console.log(data)
    }, [currency])
    console.log(data)
    return data

}
export default useCurrencyinfo  // here custom hook is created and exported to be used in other components.