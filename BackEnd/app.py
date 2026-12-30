from flask import Flask, jsonify, request
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

cars = [
    {"id": 1, "brand": "BMW", "model": "M4", "year": 2024},
    {"id": 2, "brand": "Mercedes-Benz", "model": "C63 AMG", "year": 2023},
    {"id": 3, "brand": "Audi", "model": "RS7", "year": 2024},
    {"id": 4, "brand": "Ford", "model": "Mustang", "year": 2025}
]

@app.route("/")
def home():
    return "Soms Cars API is running!"

@app.route("/cars", methods=["GET"])
def get_cars():
    return jsonify(cars)

@app.route("/cars", methods=["POST"])
def add_car():
    data = request.get_json()

    if not data or not all(key in data for key in ["brand", "model", "year"]):
        return jsonify({"error": "Missing car information"}), 400

    new_car = {
        "id": max((car["id"] for car in cars), default=0) + 1,
        "brand": data["brand"],
        "model": data["model"],
        "year": data["year"]
    }

    cars.append(new_car)

    return jsonify(new_car), 201

@app.route("/cars/<int:car_id>", methods=["DELETE"])
def delete_car(car_id):
    global cars

    car = next((car for car in cars if car["id"] == car_id), None)

    if car is None:
        return jsonify({"error": "Car not found"}), 404

    cars = [car for car in cars if car["id"] != car_id]

    return jsonify({"message": "Car sold successfully!"})

if __name__ == "__main__":
    app.run(host="0.0.0.0", port=5000)