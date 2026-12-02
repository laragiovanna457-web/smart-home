
from flask import Flask, jsonify, request
from flask_cors import CORS
import serial
import serial.tools.list_ports
import threading
import time

app = Flask(__name__)

CORS(app, origins=["http://localhost:3000"])

arduino = None
lock = threading.Lock()


@app.route("/ports", methods=["GET"])
def listar_portas():
    portas = serial.tools.list_ports.comports()

    return jsonify([
        {
            "port": porta.device,
            "description": porta.description
        }
        for porta in portas
    ])


@app.route("/connect", methods=["POST"])
def conectar():
    global arduino

    dados = request.get_json()
    porta = dados.get("port")

    if not porta:
        return jsonify({"error": "Nenhuma porta selecionada"}), 400

    try:
        with lock:
            if arduino and arduino.is_open:
                arduino.close()

            arduino = serial.Serial(
                porta,
                9600,
                timeout=1
            )

        time.sleep(2)

        return jsonify({
            "message": "Arduino conectado!",
            "port": porta
        })

    except Exception as erro:
        return jsonify({"error": str(erro)}), 500


@app.route("/status", methods=["GET"])
def status():
    conectado = arduino is not None and arduino.is_open

    return jsonify({
        "connected": conectado,
        "port": arduino.port if conectado else None
    })


@app.route("/command", methods=["POST"])
def enviar_comando():
    comandos_permitidos = [
        "LIGHT_ON",
        "LIGHT_OFF",
        "DOOR_OPEN",
        "DOOR_CLOSE"
    ]

    dados = request.get_json()
    comando = dados.get("command")

    if comando not in comandos_permitidos:
        return jsonify({"error": "Comando inválido"}), 400

    if arduino is None or not arduino.is_open:
        return jsonify({"error": "Arduino não conectado"}), 400

    try:
        with lock:
            arduino.write((comando + "\n").encode("utf-8"))

        return jsonify({
            "message": "Comando enviado!",
            "command": comando
        })

    except Exception as erro:
        return jsonify({"error": str(erro)}), 500


if __name__ == "__main__":
    app.run(
        host="127.0.0.1",
        port=5000,
        debug=False
    )
