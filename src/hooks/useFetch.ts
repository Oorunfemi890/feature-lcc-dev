import { RequestOptions } from "@interface/usefetch.interface";
import { useEffect, useState } from "react";

const useFetch = (url: string, requestOptions: RequestOptions) => {
    const [data, setData] = useState<unknown>(null);
    const [isPending, setIsPending] = useState<boolean>(true); 
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        setIsPending(true);
        setError(null);
        const abortController = new AbortController();
        
        const makeApiCall = async () => {
            try {
                // Include abort signal in request options
                const res = await fetch(url, {
                    ...requestOptions,
                    signal: abortController.signal
                });
                
                if (!res.ok) {
                    throw new Error(`Failed to make request: ${res.status} ${res.statusText}`);
                }
                
                const response = await res.json();
                const dataArray = response.data;
                console.log(dataArray);

                setData(dataArray);
                setIsPending(false);
            }
            catch (error) {
                // Fix error handling
                if (error instanceof Error) {
                    if (error.name === 'AbortError') return;
                    setError(error.message);
                    console.log('error', error);
                } else {
                    setError('An unknown error occurred');
                    console.log('unknown error', error);
                }
                setIsPending(false);
            }
        }

        makeApiCall();
        return () => abortController.abort();
    }, [url, requestOptions]); 

    return { data, isPending, error };
}

export default useFetch;