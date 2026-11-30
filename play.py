
import time
from game import *
from classes.items import *
from classes.locations import *
from classes.user import *

HELP = """
  liiku <paikka>     esim. liiku keskusta
  tutki              tutkii nykyisen sijainnin
  käytä <esine>      esim. käytä rakennuslupa
  inv                näyttää inventaarion
  reitit             näyttää mihin voit mennä suoraan täältä
  apua               näyttää nämä komennot
  lopeta             sulkee ohjelman
"""
 
 
def show(messages):
    """Siirtymäviestit tulevat ajastettuna, tarinatekstit odottavat enteriä (kuten vanha input())."""
    for text in messages:
        print(f"\n  {text}")
        if text.startswith("Siirrytään:"):
            time.sleep(0.5)
        else:
            input("  [enter]")
 
 
def act(messages):
    """Sama kuin Flaskin act(): toiminnon jälkeen tarkistetaan tarina. Palauttaa True kun peli päättyy."""
    messages += after_action(player)
    show(messages)
    if player.status == "Peli läpäisty":
            print("\n  Peli läpäisty!")
            return True
    return False
 
 
def main():
    player.load_game(DEFAULT)                  # uusi peli, tallennus ei vaikuta
    player.name = input("Nimi: ") or "Testaaja"
    player.age = 20
    show(INTRO)
    print(HELP)
 
    finished = False
    while not finished:
        print(f"\n[{player.location.name}]  Tehtävä: {player.status}")
        verb, _, arg = input("> ").strip().partition(" ")
        verb = verb.lower()
 
        if verb == "liiku":
            target = next((l for l in allLocations if l.name.lower() == arg.strip().lower()), None)
            if target is None:
                print("  Sijaintia ei löytynyt.")
                continue
            finished = act(player.move(target))
        elif verb == "tutki":
            finished = act(player.search())
        elif verb == "käytä":
            item = next((i for i in player.inventory if i.name.lower() == arg.strip().lower()), None)
            if item is None:
                print("  Esinettä ei löytynyt inventaariostasi.")
                continue
            finished = act(player.item_use(item))
        elif verb == "inv":
            print("  " + (", ".join(item.name for item in player.inventory) or "Inventaariosi on tyhjä."))
        elif verb == "reitit":
            print("  " + ", ".join(l.name for l in player.location.connections))
        elif verb == "lopeta":
            break
        else:
            print(HELP)
 
 
if __name__ == "__main__":
    main()
 