from pathlib import Path
from flask import Flask, jsonify, render_template,send_from_directory,request
from game import *
import json

app = Flask(
    __name__,
    template_folder="game_menu",
    static_folder="game_menu",
    static_url_path=""
)

save = Path(__file__).parent / "progress" / "save_data.json"
default = Path(__file__).parent / "progress" / "default_data.json"
player.load_game(save if save.exists() else default)
map_dir= Path(__file__).parent / "Map"
map_html= map_dir / "map.html"
login_dir = Path(__file__).parent / "login_menu"


def new_game():
    save.unlink(missing_ok=True)
    player.load_game(default)
    player.save_game()
    return intro

def response(messages, route):
    messages.extend(after_action(player))
    data = {
        "messages": messages or [],
        "location": player.location.name,
        "route": route,
        "inventory": [item.name for item in player.inventory],
        "itemDescriptions": {item.name: item.description for item in allItems},
        "status": player.status,
    }
    return jsonify(data)


@app.route("/", methods=["GET", "POST"])
def index():
    return render_template("game_menu.html")

@app.route("/Map",methods=["Get"])
def map_page():
    return send_from_directory(map_dir,"map.html")

@app.route("/Map/<path:filename>",methods=["Get"])
def map_allfiles(filename):
    return send_from_directory(map_dir,filename)

@app.route("/login_menu/<path:filename>", methods=["GET"])
def login_allfiles(filename):
    return send_from_directory(login_dir, filename)


@app.route("/game")
def game_menu():
    return render_template("Game_menu.html")


@app.route("/Map")
def map_page():
    return send_from_directory(Path(__file__).parent / "Map", "map.html")


@app.route("/Map/<path:filename>")
def map_files(filename):
    return send_from_directory(Path(__file__).parent / "Map", filename)


@app.route("/Pictures/<path:filename>")
def picture_files(filename):
    return send_from_directory(Path(__file__).parent / "Pictures", filename)


@app.route("/Login_menu/<path:filename>")
def login_menu_files(filename):
    return send_from_directory(Path(__file__).parent / "Login_menu", filename)

@app.route("/end_game")
def end_game_menu():
    return send_from_directory(
        Path(__file__).parent / "end_game_button",
        "end_game_menu.html",
    )

@app.route("/new", methods=["GET", "POST"])
def new():
    player.load_game(default)
    player.save_game()
    return response(["Uusi peli luotu."], [])


@app.route("/status", methods=["GET", "POST"])
def status():                  
    return response([])


@app.route("/move/<locationName>", methods=["GET", "POST"])
def move(locationName):
    target = next(location for location in allLocations if location.name.lower() == locationName.lower())
    return response(*player.move(target))


@app.route("/search", methods=["GET", "POST"])
def search():
    return response(player.search(), [])


@app.route("/use/<itemName>", methods=["GET", "POST"])
def use(itemName):
    item = next((item for item in player.inventory if item.name.lower() == itemName.lower()), None)
    if item is None:
        return response(["Esinettä ei löytynyt inventaariostasi."])
    return response(player.item_use(item), [])


@app.errorhandler(Exception)
def error_message(error):
    code = getattr(error, "code", 500)
    return response([f"Virhekoodi {code}, tarkista osoite."], []), code


if __name__ == "__main__":
    app.run(use_reloader=True, host='127.0.0.1', port=5000)
