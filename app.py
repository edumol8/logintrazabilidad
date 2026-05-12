
from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime
import json
import os

app = Flask(__name__)
CORS(app)

usuarios = []

LOG_FILE = "logs.txt"

def guardar_log(mensaje):
    fecha = datetime.now().strftime("%Y-%m-%d %H:%M:%S")

    with open(LOG_FILE, "a", encoding="utf-8") as f:
        f.write(f"[{fecha}] {mensaje}\n")

@app.route("/register", methods=["POST"])
def register():
    data = request.json

    guardar_log(f"Intento de registro: {json.dumps(data)}")

    for usuario in usuarios:
        if usuario["correo"] == data["correo"]:
            guardar_log(f"Registro fallido: correo ya existe -> {data['correo']}")
            return jsonify({"message":"El correo ya está registrado"}), 400

    usuarios.append(data)

    guardar_log(f"Usuario registrado correctamente: {data['correo']}")

    return jsonify({"message":"Registro exitoso"})

@app.route("/login", methods=["POST"])
def login():
    data = request.json

    guardar_log(f"Intento de login: {data['correo']}")

    for usuario in usuarios:
        if usuario["correo"] == data["correo"] and usuario["password"] == data["password"]:
            guardar_log(f"Login exitoso: {data['correo']}")
            return jsonify({"message":"Login correcto"})

    guardar_log(f"Login fallido: {data['correo']}")
    return jsonify({"message":"Credenciales incorrectas"}), 401

@app.route("/logs", methods=["GET"])
def logs():
    if os.path.exists(LOG_FILE):
        with open(LOG_FILE, "r", encoding="utf-8") as f:
            contenido = f.read()
    else:
        contenido = "No hay logs todavía"

    return jsonify({"logs":contenido})

if __name__ == "__main__":
    app.run(debug=True)
