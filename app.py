from pathlib import Path
from flask import Flask, jsonify, render_template, request
from game import *
from classes.user import *
import json

app = Flask(__name__)

player.load_game(save if save.exists() else default)


def new_game(name, age):
    save.unlink(missing_ok=True)
    player.load_game(default)
    player.name = name
    player.age = age
    return intro


def reply(messages=None):
    data = {
        "messages": messages or [],
        "location": player.location.name,
        "inventory": [item.name for item in player.inventory],
        "status": player.status,
    }
    return jsonify(data)


@app.route("/")
def index():
    return render_template("index.html")


@app.route("/instructions")
def api_instructions():
    path = Path(__file__).parent / "misc" / "instructions.txt"
    return jsonify({"text": path.read_text(encoding="utf-8")})


@app.route("/new", methods=["GET", "POST"])
def api_new():
    with open("progress/default_data.json", "r", encoding="utf-8") as file:
        data = json.load(file)
    name = data.get("name", "Player")
    age = int(data.get("age", 20))
    messages = new_game(name, age)
    player.save_game()
    return reply(messages)


@app.route("/move/<location_name>", methods=["GET", "POST"])
def api_move(location_name):
    target = next(l for l in allLocations if l.name.lower() == location_name.lower())
    return after_action(player.move(target))


@app.route("/search", methods=["GET", "POST"])
def api_search():
    return after_action(player.search())


@app.route("/use/<item_name>", methods=["GET", "POST"])
def api_use(item_name):
    item = next((i for i in player.inventory if i.name == item_name), None)
    if item is None:
        return reply(["Esinettä ei löytynyt inventaariostasi."])
    return after_action(player.item_use(item))


@app.errorhandler(Exception)
def page_not_found(error):
    code = getattr(error, "code", 500)
    return reply(f"Virhekoodi {code}, tarkista osoite."), code


if __name__ == "__main__":
    app.run(use_reloader=True)
 