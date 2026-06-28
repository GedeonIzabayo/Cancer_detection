import { useState } from "react";
import Result from "./Result";

function PredictionForm() {

    const [prediction, setPrediction] = useState("");

    const [formData, setFormData] = useState({
        age:"",
        gender:0,
        country:0,
        cancer_stage:0,
        family_history:0,
        smoking_status:0,
        bmi:"",
        cholesterol_level:"",
        hypertension:0,
        asthma:0,
        cirrhosis:0,
        other_cancer:0,
        treatment_type:0,
        treatment_days:""
    });

    const handleChange = (e)=>{

        setFormData({
            ...formData,
            [e.target.name]:e.target.value
        });

    }

    const handleSubmit = async(e)=>{

        e.preventDefault();

        const response = await fetch("http://127.0.0.1:5000/predict",{

            method:"POST",

            headers:{
                "Content-Type":"application/json"
            },

            body:JSON.stringify(formData)

        });

        const data = await response.json();

        setPrediction(data.prediction);

    }

    return(

        <>
        <form onSubmit={handleSubmit}>

            <input
            type="number"
            name="age"
            placeholder="Age"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="gender"
            placeholder="Gender (0 Female,1 Male)"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="country"
            placeholder="Country Code"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="cancer_stage"
            placeholder="Cancer Stage"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="family_history"
            placeholder="Family History"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="smoking_status"
            placeholder="Smoking Status"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            step="0.1"
            name="bmi"
            placeholder="BMI"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="cholesterol_level"
            placeholder="Cholesterol"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="hypertension"
            placeholder="Hypertension"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="asthma"
            placeholder="Asthma"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="cirrhosis"
            placeholder="Cirrhosis"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="other_cancer"
            placeholder="Other Cancer"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="treatment_type"
            placeholder="Treatment Type"
            onChange={handleChange}
            required
            />

            <input
            type="number"
            name="treatment_days"
            placeholder="Treatment Days"
            onChange={handleChange}
            required
            />

            <button type="submit">
                Predict
            </button>

        </form>

        <Result prediction={prediction}/>

        </>

    );

}

export default PredictionForm;