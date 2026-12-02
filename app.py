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

def reply(messages):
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
    return reply(messages)


@app.route("/move/<location_name>", methods=["GET", "POST"])
def move(location_name):
    target = next(l for l in allLocations if l.name.lower() == location_name.lower())
    return reply(player.move(target))


@app.route("/search", methods=["GET", "POST"])
def search():
    return reply(player.search())


@app.route("/use/<item_name>", methods=["GET", "POST"])
def use(item_name):
    item = next((i for i in player.inventory if i.name.lower() == item_name.lower()), None)
    if item is None:
        return reply(["Esinettä ei löytynyt inventaariostasi."])
    return reply(player.item_use(item))


@app.errorhandler(Exception)
def error_message(error):
    code = getattr(error, "code", 500)
    return reply([f"Virhekoodi {code}, tarkista osoite."]), code


if __name__ == "__main__":
    app.run(use_reloader=True, host='127.0.0.1', port=5000)
 