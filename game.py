import random
from pathlib import Path
from classes.user import *

SAVE = Path(__file__).parent / "progress" / "save_data.json"
DEFAULT = Path(__file__).parent / "progress" / "default_data.json"

INTRO = [
    "Olet muuttanut uuteen kaupunkiin ja huomaat, ettei alueella ole mahdollisuutta minkäänlaiseen koulutukseen. Otat tehtäväksesi rakentaa kaupungin asukkaille laadukkaan koulun.",
    "Ennen lähtöä sinun tulee kerätä tavarasi mukaan. Tarvitset kartan sekä rakennusluvan. Et varmastikaan halua joutua vaikeuksiin virkavallan kanssa. Mitä laadukkaampi koulu, sitä paremmat pisteet. Onnea matkaan!",
]


def check_environment(player):
    messages = []

    if keskusta in sorkkarauta.usedIn:
        kuja.isLocked = False

    if player.location in rakennuslupa.usedIn:
        if työkalut in player.inventory:
            for item in [materiaalit, romua]:
                if item not in player.location.acceptsItem:
                    player.location.acceptsItem.append(item)
        else:
            for item in [materiaalit, romua]:
                if item in player.location.acceptsItem:
                    player.location.acceptsItem.remove(item)

    if romua in player.inventory and raunio not in romua.usedIn:
        romua.usedIn.append(raunio)
        messages.append("Samalla kun lastaat romua kottikärryihisi, joku varastaa sinun työkalusi ja juoksee metsän syvyyksiin. Varas ei voi piileksiä kaukana. Etsi hänet ja ota työkalusi takaisin.")
        player.inventory.remove(työkalut)
        random.choice([keskusta.hasItem, metsä.hasItem, kauppa.hasItem, pelto.hasItem]).append(työkalut)
        työkalut.foundText = "Löydät työkaluvarkaan piileksimästä ja uhkailet häntä sorkkaraudalla. Nappaat työkalut varkaalta, joka juoksee itkien karkuun ja katoaa taivaan tuuliin."

    return messages

def packing_done(player):
    keskusta.isLocked = metsä.isLocked = False
    return [], "Valitse rakennuspaikka"


def choose_site_done(player):
    if keskusta in rakennuslupa.usedIn:
        keskusta.acceptsItem.extend([materiaalit, romua])
        keskusta.searchText = "Rakennustyömaasi kohoaa uljaasti kaupungin ytimessä. Tästä tulee vielä hieno koulu."
        kauppa.searchText = "Kaupan hyllyt ovat täynnä rakennusmateriaaleja. Huomaat kuitenkin, että unohdit rahasi kotiin."
        return [], "Hanki työkalut ja materiaalit"

    if pelto in rakennuslupa.usedIn:
        pelto.acceptsItem.extend([materiaalit, romua])
        pelto.searchText = "Rakennustyömaasi pistää inhottavasti silmään. Ei ehkä mikään kaunein näky, mutta ajatus on nyt tärkein."
        koti.searchText = "Löydät avaimesi lipaston alta, muttet yletä ottamaan sitä. Ehkä kellarista löytyisi jotain kättä pidempää."
        sorkkarauta.foundText = "Kellarin seinustalla nojaava sorkkarauta voisi olla tarpeeksi pitkä avaimen saamiseen."
        kellari.hasItem.append(sorkkarauta)
        return ["Ennen kuin pääset rakentamaan pellolle, sinun tulee raivata alue. Kotisi lähellä metsän siimeksessä sijaitsee pieni vaja, jossa on työvälineitä. Muistaisit sen olevan lukossa."], "Hanki vajan avain"

    return [], player.status


def tools_and_materials_done(player):
    kauppa.isLocked = True
    koti.searchText = "Etsit ja etsit rahojasi kaikkialta ilman minkäänlaista tulosta. Muistat, että veit eilen tavaroitasi kellariin. Ehkä rahat löytyisivät sieltä."
    kellari.hasItem.extend([rahaa, työkalut])
    return ["Saapuessasi kauppaan muistat, ettet pakannut rahojasi mukaan. Onneksi kotiin ei ole pitkä matka."], "Käy hakemassa rahaa"


def check_shed_key(player):
    if sorkkarauta in player.inventory and koti not in sorkkarauta.usedIn:
        koti.hasItem.append(avain)
        sorkkarauta.usedIn.append(koti)
        koti.searchText = "Kotisi näyttää ihanan tunnelmalliselta. Tahtoisit mennä takaisin nukkumaan, mutta sinulla riittää vielä tekemistä."


def shed_key_done(player):
    vaja.lockedText = "Vajan ovi on lukittu. Käytä avain päästäksesi sisään."
    pelto.searchText = "Tarvitset haravan sekä kottikärryt raivataksesi pellon. Ne löytyvät vajasta metsän vierestä."
    return ["Tämän avaimen tulisi käydä vajan oveen. Käy hakemassa työvälineet ja ryhdy talkoisiin."], "Raivaa pelto"


def get_money_done(player):
    kauppa.searchText = "Kaupan hyllyt ovat täynnä rakennusmateriaaleja."
    koti.searchText = "Kotisi näyttää ihanan tunnelmalliselta. Tahtoisit mennä takaisin nukkumaan, mutta sinulla riittää vielä tekemistä."
    keskusta.acceptsItem.append(romua)
    kauppa.isLocked = False
    koti.isLocked = True
    sorkkarauta.usedText = "Revit oven hajalle sorkkaraudalla ja näet taas päivänvaloa. Onneksi ei käynyt pahemmin. Voit nyt palata kauppaan."
    työkalut.usedText = "Työkalulaatikossasi on saha, vasara, pora sekä ruuvimeisseli. Koitat avata kellarin ovea vasaralla, mutta vipuvoima ei yksinkertaisesti riitä. Ehkä kellarista voisi löytyä jotain järeämpää."
    kellari.hasItem.append(sorkkarauta)
    kellari.acceptsItem.append(sorkkarauta)
    return [], "Palaa maan päälle"


def check_clear_field(player):
    if metsä in avain.usedIn:
        vaja.isLocked = False
    if kärryt in player.inventory:
        raunio.searchText = "Metsän laidalla sijaitsee ruhjuinen raunio. Alue on täynnä käyttökelpoista materiaalia. Et omista työkaluja joilla saisit kerättyä nämä talteen."


def clear_field_done(player):
    pelto.searchText = "Rakennustyömaasi pistää inhottavasti silmään. Ei ehkä mikään kaunein näky, mutta ajatus on nyt tärkein."
    return ["Onneksi sait suurimman osan alueesta siistittyä. Nyt sinun kannattaa hakea kaupasta työkalut ja rakennusmateriaalit."], "Käy kaupassa"


def check_back_up(player):
    if kellari in sorkkarauta.usedIn:
        koti.isLocked = False
        sorkkarauta.usedText = "Sorkkarauta uppoaa hyvin kujaa peittävien lautojen alle. Saat kangettua naulat irti ja avaat reitin kujalle."


def back_up_done(player):
    työkalut.itemNotUsed = "Työkalulaatikossasi on saha, vasara, pora sekä ruuvimeisseli. Tarvitset näitä koulun rakentamiseen."
    kellari.isLocked = True
    kauppa.hasItem.extend([kärryt, materiaalit])
    return [], "Osta rakennustarvikkeet"


def go_shopping_done(player):
    kauppa.hasItem.extend([työkalut, materiaalit])
    työkalut.foundText = "Ihailet kiiltäviä työvälineitä ja päätät ottaa niitä ihan runsaasti. Mukaasi lähtee vasara, pihdit, saha, mittanauha, sekä Milwaukeen ruuvinväännin."
    rahaa.usedText = "Mikä mäihä! Oravan antamat rahat menivät hyvään käyttöön. Säästät huomattavasti rahaa ja nyt voit jopa tilata huoltomiehet tarkistamaan kellarisi hajuhaittojen lähteen."
    player.inventory.append(rahaa)
    return [
        "Kulkiessasi metsän läpi törmäät puhuvaan oravaan. Hän näkee kottikärryissäsi kasan lehtiä ja tarjoaa rahaa vastineeksi niistä.",
        "Hetken hämmästeltyäsi päätät ottaa tarjouksen vastaan ja saat oravalta huiman kasan rahaa. Mitäköhän laittomuuksia näihinkin seteleihin liittyy...",
    ], "Osta rakennustarvikkeet"


def check_buy_supplies(player):
    if materiaalit in player.inventory and rahaa in player.inventory:
        keskusta.isLocked = True
        keskusta.lockedText = "Ennen kuin ehdit poistua kaupasta, myyjä nappaa sinua olkapäästä kiinni ja syyttää sinua varastamisesta. Senkin lurjus!"
        kauppa.acceptsItem = [rahaa]


def buy_supplies_done(player):
    raunio.searchText = "Metsän laidalla sijaitsee ruhjuinen raunio. Mahtaa olla jokin hylätty tehdas tai muu teollisuusrakennus. Kottikärrysi ovat täynnä rakennusmateriaaleja ja sinun tulee palata takaisin tyhjien kärryjen kanssa, jos haluat kerätä lisää materiaaleja."
    keskusta.isLocked = False
    return ["Voit nyt palata rakennusalueelle. Materiaalien tulisi riittää pienen koulun rakentamiseen. Käytä materiaalit rakennusalueellasi aloittaaksesi rakentamisen."], "Viimeistele koulu"


def build_school_done(player):
    koti.searchText = "Kotisi näyttää ihanan tunnelmalliselta. Takanasi on raskas päivä ja sänkysi näyttää ihanan pehmeältä."
    raunio.hasItem.append(romua)
    rakennuslupa.usedIn[0].searchText = "Siinä se koulu seisoo uljaana. Saat olla aika ylpeä siitä, mitä olet saanut aikaan."
    raunio.searchText = "Metsän laidalla sijaitsee ruhjuinen raunio. Mahtaa olla jokin hylätty tehdas tai muu teollisuusrakennus."
    koti.hasItem.append(yöpuku)
    koti.acceptsItem.append(yöpuku)
    rakennuslupa.usedIn[0].acceptsItem.append(kirjat)
    return [], "Palaa kotiisi nukkumaan"


def sleep_done(player):
    return [], "Peli läpäisty"


STAGES = {
    "Pakkaa tavarasi mukaan": {
        "required": lambda player: rakennuslupa in player.inventory,
        "completed": packing_done,
    },
    "Valitse rakennuspaikka": {
        "required": lambda player: rakennuslupa not in player.inventory,
        "completed": choose_site_done,
    },
    "Hanki työkalut ja materiaalit": {
        "required": lambda player: player.location == kauppa,
        "completed": tools_and_materials_done,
    },
    "Hanki vajan avain": {
        "required": lambda player: avain in player.inventory,
        "on_action": check_shed_key,
        "completed": shed_key_done,
    },
    "Käy hakemassa rahaa": {
        "required": lambda player: rahaa in player.inventory,
        "completed": get_money_done,
    },
    "Raivaa pelto": {
        "required": lambda player: pelto in harava.usedIn,
        "on_action": check_clear_field,
        "completed": clear_field_done,
    },
    "Palaa maan päälle": {
        "required": lambda player: player.location != kellari,
        "on_action": check_back_up,
        "completed": back_up_done,
    },
    "Käy kaupassa": {
        "required": lambda player: player.location == metsä,
        "completed": go_shopping_done,
    },
    "Osta rakennustarvikkeet": {
        "required": lambda player: kauppa in rahaa.usedIn,
        "on_action": check_buy_supplies,
        "completed": buy_supplies_done,
    },
    "Viimeistele koulu": {
        "required": lambda player: materiaalit.usedIn == rakennuslupa.usedIn,
        "completed": build_school_done,
    },
    "Palaa kotiisi nukkumaan": {
        "required": lambda player: koti in yöpuku.usedIn,
        "completed": sleep_done,
    },
        "Peli läpäisty": {
        "required": lambda player: False,
        "completed": None,
    },
}

def advance(player):
    messages = []
    while True:
        stage = STAGES[player.status]
        if not stage["required"](player):
            return messages
        newMessages, nextStatus = stage["completed"](player)
        messages += newMessages
        if nextStatus == player.status:
            return messages
        player.status = nextStatus

def after_action(player):
    messages = check_environment(player)
    stage = STAGES[player.status]
    if "on_action" in stage:
        stage["on_action"](player)
    return messages + advance(player)