import json
from pathlib import Path
from classes.items import *
from classes.locations import *
from collections import deque

class User:
    def __init__(self, name, age, location, status, inventory):
        self.name = name # pelaajan asettama nimi
        self.age = age # pelaajan asettama ikä
        self.location = location # nykyinen sijainti
        self.status = status # pelaajan tämänhetkinen tilanne
        self.inventory = inventory # inventaario

    def to_dictionary(self):
        return {
            "name": self.name,
            "age": self.age,
            "location": self.location.name,
            "status": self.status,
            "inventory": [item.name for item in self.inventory] if self.inventory else []
        }


    # Pelin tallennus
    def save_game(self):
        data = {
            "items": [item.to_dictionary() for item in allItems],
            "locations": [location.to_dictionary() for location in allLocations],
            "user": self.to_dictionary()
        }
        with open(Path(__file__).parents[1]/"progress"/"save_data.json", "w", encoding="utf-8") as file:
            json.dump(data, file, ensure_ascii=False, indent=4)


    # Pelin lataus
    def load_game(self, path):
        with open(path, "r", encoding="utf-8") as file:
            data = json.load(file)
        itemLookup = {item.name: item for item in allItems}
        locationLookup = {location.name: location for location in allLocations}

        # Ladataan esineet
        for itemData in data["items"]:
            item = itemLookup[itemData["name"]]
            item.name = itemData["name"]
            item.foundText = itemData["foundText"]
            item.usedText = itemData["usedText"]
            item.itemNotUsed = itemData["itemNotUsed"]
            item.isSingleUse = itemData["isSingleUse"]
            item.usedIn = [locationLookup[locationName] for locationName in itemData["usedIn"]]

        # Ladataan sijainnit
        for locationData in data["locations"]:
            location = locationLookup[locationData["name"]]
            location.name = locationData["name"]
            location.searchText = locationData["searchText"]
            location.isLocked = locationData["isLocked"]
            location.lockedText = locationData["lockedText"]
            location.hasItem = [itemLookup[itemName] for itemName in locationData["hasItem"]]
            location.acceptsItem = [itemLookup[itemName] for itemName in locationData["acceptsItem"]]
            location.connections = [locationLookup[locationName] for locationName in locationData["connections"]]

        # Ladataan käyttäjä
        userData = data["user"]
        self.name = userData["name"]
        self.age = userData["age"]
        self.location = locationLookup[userData["location"]]
        self.status = userData["status"]
        self.inventory = [itemLookup[itemName] for itemName in userData["inventory"]]


    # def new_game(self):
    #     if os.path.exists("peliprojekti/progress/save_data.json"):
    #         choice = input("╭──────────────────────────────────────────────╮ \n"
    #                        "│ Haluatko varmasti aloittaa uuden pelin?      │ \n"
    #                        "│ Sinulla on keskeneräinen tallennus.          │ \n"
    #                        "╰──────────────────────────────────────────────╯ \n\n"
    #                        '  Kirjoita "ok" vahvistaaksesi. \n'
    #                        "  [enter] = peruuta \n\n"
    #                        "  Valitse toiminto: ")
    #         if choice.lower() == "ok":
    #             os.remove(Path(__file__).parents[1]/"progress"/"save_data.json")
    #         else:
    #             self.main_menu()
    #             return
            
    #     print("╭────────────────────────────────╮ \n"
    #           "│ Luodaan uusi profiili.         │ \n"
    #           "╰────────────────────────────────╯ \n")
    #     self.name = input("  Nimi: ")
    #     self.age = input("  Ikä:  ")
    #     while True:
    #         try:
    #             int(self.age)
    #         except ValueError:
    #             self.age = input("  Anna ikä numerona: ")
    #         else:
    #             break
    #     self.age = int(self.age)

    #     if self.age < 12:
    #         input("Olet alaikäinen, suljetaan sovellus...")
    #         exit()
    #     else:
    #         input(f"Tervetuloa {self.name}! \n  [enter] = aloita peli")


    # Pelaajan liikkuminen
    def find_path(self, target):
        queue = deque([(self.location, [self.location])])
        visited = {self.location}

        while True:
            current, path = queue.popleft()
            if current == target:
                return path[1:]

            for neighbor in current.connections:
                if neighbor not in visited:
                    visited.add(neighbor)
                    queue.append((neighbor, path + [neighbor]))

    def move(self, location):
        messages = []
        path = self.find_path(location)
        for step in path:
            messages.append(f"Siirrytään: {step.name}...")
            if step.isLocked:
                messages.append(step.lockedText)
                break
            self.location = step

        return messages

    # Sijainnin tutkiminen
    def search(self):
        messages = [self.location.searchText]
        if self.location.hasItem == []:
            messages.append("Et löytänyt alueelta mitään mukaan otettavaa.")
        else:
            for item in self.location.hasItem:
                messages.append(item.foundText)
                self.inventory.append(item)
            self.location.hasItem = []

        return messages


    # Esineen käyttäminen
    def item_use(self, item):
        messages = []

        if item in self.location.acceptsItem:
            if self.location in item.usedIn:
                messages.append("Olet jo käyttänyt esineen täällä.")
                return messages
            
            item.usedIn.append(self.location)
            messages.append(f"Käytetään: {item.name}...")
            messages.append(item.usedText)
            if item.isSingleUse:
                self.inventory.remove(item)

        else:
            messages.append(item.itemNotUsed)

        return messages


    # Inventaario
    def inv_show(self):
        messages = []
        if self.inventory == []:
            messages.append("Inventaariosi on tyhjä")
        else:
            for item in self.inventory:
                messages.append(item.name)

        return messages


player = User(
    name = "Player",
    age = 20,
    location = koti,
    status = "Pakkaa tavarasi mukaan",
    inventory = []
)