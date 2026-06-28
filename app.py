from flask import Flask, request, jsonify
from flask_cors import CORS
from src.predict import predict

app = Flask(__name__)
CORS(app)

@app.route("/")
def home():
    return {"message":"API Running"}

@app.route("/predict", methods=["POST"])
def make_prediction():

    data = request.get_json()

    result = predict(data)

    return jsonify({
        "prediction":int(result)
    })

if __name__=="__main__":
    app.run(debug=True)