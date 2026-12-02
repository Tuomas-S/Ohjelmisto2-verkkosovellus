from pathlib import Path
from flask import Flask, jsonify
from game import *
import json

app = Flask(__name__)

save = Path(__file__).parent / "progress" / "save_data.json"
default = Path(__file__).parent / "progress" / "default_data.json"
player.load_game(save if save.exists() else default)


def new_game(name, age):
    save.unlink(missing_ok=True)
    player.load_game(default)
    player.name = name
    player.age = age
    return intro

def response(messages):
    messages.extend(after_action(player))
    data = {
        "messages": messages or [],
        "location": player.location.name,
        "inventory": [item.name for item in player.inventory],
        "status": player.status,
    }
    return jsonify(data)


@app.route("/new", methods=["GET", "POST"])
def new():
    with open("progress/default_data.json", "r", encoding="utf-8") as file:
        data = json.load(file)
    name = data.get("name", "Player")
    age = int(data.get("age", 20))
    messages = new_game(name, age)
    player.save_game()
    return response(messages)


@app.route("/move/<location_name>", methods=["GET", "POST"])
def move(locationName):
    target = next(location for location in allLocations if location.name.lower() == locationName.lower())
    return response(player.move(target))


@app.route("/search", methods=["GET", "POST"])
def search():
    return response(player.search())


@app.route("/use/<item_name>", methods=["GET", "POST"])
def use(item_name):
    item = next((item for item in player.inventory if item.name.lower() == item_name.lower()), None)
    if item is None:
        return response(["Esinettä ei löytynyt inventaariostasi."])
    return response(player.item_use(item))


@app.errorhandler(Exception)
def error_message(error):
    code = getattr(error, "code", 500)
    return response([f"Virhekoodi {code}, tarkista osoite."]), code


if __name__ == "__main__":
    app.run(host='127.0.0.1', port=5000)
 