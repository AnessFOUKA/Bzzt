function Error({message,setError}){
    return (
        <>
            <section id="errorBox">
                <label id="errorTitle">Error</label>
                <label id="errorData">{message}</label>
                <div><button id="button" onClick={
                    ()=>{
                        setError(null);
                    }
                }>Ok</button></div>
            </section>
        </>
    );
}

export default Error;