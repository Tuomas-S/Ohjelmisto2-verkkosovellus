from pathlib import Path
from flask import Flask, jsonify, redirect, render_template, send_from_directory, request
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
end_dir = Path(__file__).parent / "end_game_menu"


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
    return redirect("/login_menu/login.html")


@app.route("/game")
def game_menu():
    return render_template("game_menu.html")


@app.route("/Map", methods=["GET"])
def map_page():
    return send_from_directory(map_dir, "map.html")


@app.route("/Map/<path:filename>", methods=["GET"])
def map_files(filename):
    return send_from_directory(map_dir, filename)


@app.route("/Pictures/<path:filename>", methods=["GET"])
def picture_files(filename):
    return send_from_directory(Path(__file__).parent / "Pictures", filename)


@app.route("/Login_menu/<path:filename>", methods=["GET"])
def login_menu_files(filename):
    return send_from_directory(Path(__file__).parent / "Login_menu", filename)


@app.route("/login_menu/<path:filename>", methods=["GET"])
def login_allfiles(filename):
    return send_from_directory(login_dir, filename)

@app.route("/end_game", methods=["GET"])
def end_game_menu():
    return send_from_directory(end_dir, "end_game_menu.html")


@app.route("/end_game_menu/<path:filename>", methods=["GET"])
def end_game_menu_files(filename):
    return send_from_directory(end_dir, filename)


@app.route("/status", methods=["GET", "POST"])
def status():                  
    return response([], [])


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
        return response(["Esinettä ei löytynyt inventaariostasi."], [])
    return response(player.item_use(item), [])


@app.route("/ending_text", methods=["GET", "POST"])
def ending_text():
    name = request.args.get("name", player.name)
    if kirjat.usedIn != [] and romua.usedIn == []:
        stars = 2
        messages = f"Onneksi olkoon {name}, sait koulun rakennettua! Koulutuksen laatu on erinomaista, mutta kaupungin asukkaat kuitenkin valittavat tilojen ja luokkahuoneiden pienestä määrästä. Resurssisi eivät riittäneet tarpeeksi suuren koulun rakentamiseen sillä rauniolla olleet materiaalit jäivät käyttämättä."
    elif kirjat.usedIn != [] and romua.usedIn != []:
        stars = 3
        messages = f"Onneksi olkoon {name}, sait koulun rakennettua! Koulutuksen laatu on erinomaista ja kaupungin asukkaat arvostavat tilojen monipuolisuutta. Kaiken kaikkiaan erinomainen suoritus. Kaupunki maksaa sinulle palkkion hyvästä työstä ja saat tilattua työmiehet tarkistamaan kellarisi hajuongelmat."
    elif kirjat.usedIn == [] and romua.usedIn == []:
        stars = 1
        messages = f"Onneksi olkoon {name}, sait koulun rakennettua! Koulutuksen laadussa on hieman puutteita eivätkä tilat riitä kaikille oppilaille. Voit kuitenkin olla ylpeä aikaansaannistasi. Rauniolta löytyvät materiaalit jäivät nyt käyttämättä, etkä hankkinut minkäänlaisia oppikirjoja. Onneksi oppimateriaalit voi aina hankkia myöhemmin ja budjetin salliessa tilojakin on mahdollista remontoida."
    elif kirjat.usedIn == [] and romua.usedIn != []:
        stars = 2
        messages = f"Onneksi olkoon {name}, sait koulun rakennettua! Koulutuksen laadussa on hieman puutteita, mutta tiloja on onneksi vaikka muille jakaa. Onneksi oppikirjoja voi aina hankkia jälkikäteen. Ei sitä voi aina kaikkea muistaa eikä se maailmakaan tähän kaadu."

    data = {
        "stars": stars,
        "messages": messages
    }
    return data


@app.errorhandler(Exception)
def error_message(error):
    code = getattr(error, "code", 500)
    return response([f"Virhekoodi {code}, tarkista osoite."], []), code


if __name__ == "__main__":
    app.run(use_reloader=True, host='127.0.0.1', port=5000)
