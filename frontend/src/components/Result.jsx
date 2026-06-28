function Result({prediction}){

    if(prediction==="") return null;

    return(

        <div className="result">

            <h2>

                {prediction===1
                ?"Patient Survived"
                :"Patient Did Not Survive"}

            </h2>

        </div>

    )

}

export default Result;