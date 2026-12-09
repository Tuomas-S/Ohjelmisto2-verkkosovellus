import random
from classes.user import *

intro = [
    "Olet muuttanut uuteen kaupunkiin ja huomaat, ettei alueella ole mahdollisuutta minkäänlaiseen koulutukseen. Otat tehtäväksesi rakentaa kaupungin asukkaille laadukkaan koulun.",
    "Ennen lähtöä sinun tulee kerätä tavarasi mukaan. Tarvitset kartan sekä rakennusluvan. Et varmastikaan halua joutua vaikeuksiin virkavallan kanssa. Mitä laadukkaampi koulu, sitä paremmat pisteet. Onnea matkaan!",
]


def check_environment(player):
    messages = []

    if keskusta in sorkkarauta.usedIn:
        kuja.isLocked = False

    # Pelaaja käyttää rakennusluvan pelin alussa
    if player.location in rakennuslupa.usedIn:
        if työkalut in player.inventory:
            for item in [materiaalit, romua]:
                if item not in player.location.acceptsItem:
                    player.location.acceptsItem.append(item)
        else:
            for item in [materiaalit, romua]:
                if item in player.location.acceptsItem:
                    player.location.acceptsItem.remove(item)

    # Pelaaja kerää romut rauniolta
    if romua in player.inventory and raunio not in romua.usedIn:
        romua.usedIn.append(raunio)
        messages.append("Samalla kun lastaat romua kottikärryihisi, joku varastaa sinun työkalusi ja juoksee metsän syvyyksiin. Varas ei voi piileksiä kaukana. Etsi hänet ja ota työkalusi takaisin.")
        player.inventory.remove(työkalut)
        random.choice([keskusta.hasItem, metsä.hasItem, kauppa.hasItem, pelto.hasItem]).append(työkalut)
        työkalut.foundText = "Löydät työkaluvarkaan piileksimästä ja uhkailet häntä sorkkaraudalla. Nappaat työkalut varkaalta, joka juoksee itkien karkuun ja katoaa taivaan tuuliin."

    return messages

<<<<<<< HEAD
    while player.status == "Pakkaa tavarasi mukaan":
        input(divide("Olet muuttanut uuteen kaupunkiin ja huomaat, ettei alueella ole mahdollisuutta minkäänlaiseen koulutukseen. Otat tehtäväksesi rakentaa kaupungin asukkaille laadukkaan koulun."))
        input(f"\n{divide("Ennen lähtöä sinun tulee kerätä tavarasi mukaan. Tarvitset kartan sekä rakennusluvan. Et varmastikaan halua joutua vaikeuksiin virkavallan kanssa. Mitä laadukkaampi koulu, sitä paremmat pisteet. Onnea matkaan!")}")
        clear_shell()
        while rakennuslupa not in player.inventory:
            player.game_menu(player.status)
        keskusta.isLocked = metsä.isLocked = False
        player.status = "Valitse rakennuspaikka"

    while player.status == "Valitse rakennuspaikka":
        while rakennuslupa in player.inventory:
            player.game_menu(player.status)
        if keskusta in rakennuslupa.usedIn:
            keskusta.acceptsItem.extend([materiaalit, romua])
            keskusta.searchText = "Rakennustyömaasi kohoaa uljaasti kaupungin ytimessä. Tästä tulee vielä hieno koulu."
            kauppa.searchText = "Kaupan hyllyt ovat täynnä rakennusmateriaaleja. Huomaat kuitenkin, että unohdit rahasi kotiin."
            player.status = "Hanki työkalut ja materiaalit"
        if pelto in rakennuslupa.usedIn:
            pelto.acceptsItem.extend([materiaalit, romua])
            pelto.searchText = "Rakennustyömaasi pistää inhottavasti silmään. Ei ehkä mikään kaunein näky, mutta ajatus on nyt tärkein."
            koti.searchText = "Löydät avaimesi lipaston alta, muttet yletä ottamaan sitä. Ehkä kellarista löytyisi jotain kättä pidempää."
            sorkkarauta.foundText = "Kellarin seinustalla nojaava sorkkarauta voisi olla tarpeeksi pitkä avaimen saamiseen."
            kellari.hasItem.append(sorkkarauta)
            input(f"\n{divide("Ennen kuin pääset rakentamaan pellolle, sinun tulee raivata alue. Kotisi lähellä metsän siimeksessä sijaitsee pieni vaja, jossa on työvälineitä. Muistaisit sen olevan lukossa.")}")
            player.status = "Hanki vajan avain"

    while player.status == "Hanki työkalut ja materiaalit":
        while player.location != kauppa:
            player.game_menu(player.status)
            check_environment(player)
        kauppa.isLocked = True
        koti.searchText = "Etsit ja etsit rahojasi kaikkialta ilman minkäänlaista tulosta. Muistat, että veit eilen tavaroitasi kellariin. Ehkä rahat löytyisivät sieltä."
        kellari.hasItem.extend([rahaa, työkalut])
        input(fancyLine + divide("Saapuessasi kauppaan muistat, ettet pakannut rahojasi mukaan. Onneksi kotiin ei ole pitkä matka."))
        player.status = "Käy hakemassa rahaa"
=======

def packing_done(player):
    keskusta.isLocked = metsä.isLocked = False
    return [], "Valitse rakennuspaikka"
    # Siirtyy choose_site osioon

>>>>>>> ec2c7a30e2c0c6bf8ba176b0761879e5b10350ef

def choose_site_done(player):
    if keskusta in rakennuslupa.usedIn:
        keskusta.acceptsItem.extend([materiaalit, romua])
        keskusta.searchText = "Rakennustyömaasi kohoaa uljaasti kaupungin ytimessä. Tästä tulee vielä hieno koulu."
        kauppa.searchText = "Kaupan hyllyt ovat täynnä rakennusmateriaaleja. Huomaat kuitenkin, että unohdit rahasi kotiin."
        return [], "Hanki työkalut ja materiaalit"
        # Siirtyy tools_and_materials osioon

    if pelto in rakennuslupa.usedIn:
        pelto.acceptsItem.extend([materiaalit, romua])
        pelto.searchText = "Rakennustyömaasi pistää inhottavasti silmään. Ei ehkä mikään kaunein näky, mutta ajatus on nyt tärkein."
        koti.searchText = "Löydät avaimesi lipaston alta, muttet yletä ottamaan sitä. Ehkä kellarista löytyisi jotain kättä pidempää."
        sorkkarauta.foundText = "Kellarin seinustalla nojaava sorkkarauta voisi olla tarpeeksi pitkä avaimen saamiseen."
        kellari.hasItem.append(sorkkarauta)
        return ["Ennen kuin pääset rakentamaan pellolle, sinun tulee raivata alue. Kotisi lähellä metsän siimeksessä sijaitsee pieni vaja, jossa on työvälineitä. Muistaisit sen olevan lukossa."], "Hanki vajan avain"
        # Siirtyy shed_key osioon

<<<<<<< HEAD
    while player.status == "Palaa maan päälle":
        while player.location == kellari:
            player.game_menu(player.status)
            check_environment(player)
            if kellari in sorkkarauta.usedIn:
                koti.isLocked = False
                sorkkarauta.usedText = "Sorkkarauta uppoaa hyvin kujaa peittävien lautojen alle. Saat kangettua naulat irti ja avaat reitin kujalle."
        työkalut.itemNotUsed = "Työkalulaatikossasi on saha, vasara, pora sekä ruuvimeisseli. Tarvitset näitä koulun rakentamiseen."
        kellari.isLocked = True
        kauppa.hasItem.extend([kärryt, materiaalit])
        player.status = "Osta rakennustarvikkeet"
=======
    return [], player.status
>>>>>>> ec2c7a30e2c0c6bf8ba176b0761879e5b10350ef


def tools_and_materials_done(player):
    kauppa.isLocked = True
    koti.searchText = "Etsit ja etsit rahojasi kaikkialta ilman minkäänlaista tulosta. Muistat, että veit eilen tavaroitasi kellariin. Ehkä rahat löytyisivät sieltä."
    kellari.hasItem.extend([rahaa, työkalut])
    return ["Saapuessasi kauppaan muistat, ettet pakannut rahojasi mukaan. Onneksi kotiin ei ole pitkä matka."], "Käy hakemassa rahaa"
    # Siirtyy get_money osioon


def check_shed_key(player):
    if sorkkarauta in player.inventory and koti not in sorkkarauta.usedIn:
        koti.hasItem.append(avain)
        sorkkarauta.usedIn.append(koti)
        koti.searchText = "Kotisi näyttää ihanan tunnelmalliselta. Tahtoisit mennä takaisin nukkumaan, mutta sinulla riittää vielä tekemistä."


def shed_key_done(player):
    vaja.lockedText = "Vajan ovi on lukittu. Käytä avain päästäksesi sisään."
    pelto.searchText = "Tarvitset haravan sekä kottikärryt raivataksesi pellon. Ne löytyvät vajasta metsän vierestä."
    return ["Tämän avaimen tulisi käydä vajan oveen. Käy hakemassa työvälineet ja ryhdy talkoisiin."], "Raivaa pelto"
    # Siirtyy clear_field osioon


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
    # Siirtyy escape_cellar osioon


def check_clear_field(player):
    if metsä in avain.usedIn:
        vaja.isLocked = False
    if kärryt in player.inventory:
        raunio.searchText = "Metsän laidalla sijaitsee ruhjuinen raunio. Alue on täynnä käyttökelpoista materiaalia. Et omista työkaluja joilla saisit kerättyä nämä talteen."


def clear_field_done(player):
    pelto.searchText = "Rakennustyömaasi pistää inhottavasti silmään. Ei ehkä mikään kaunein näky, mutta ajatus on nyt tärkein."
    return ["Onneksi sait suurimman osan alueesta siistittyä. Nyt sinun kannattaa hakea kaupasta työkalut ja rakennusmateriaalit."], "Hanki jostain rahaa"
    # Siirtyy earn_money osioon


def check_escape_cellar(player):
    if kellari in sorkkarauta.usedIn:
        koti.isLocked = False
        sorkkarauta.usedText = "Sorkkarauta uppoaa hyvin kujaa peittävien lautojen alle. Saat kangettua naulat irti ja avaat reitin kujalle."


def escape_cellar_done(player):
    työkalut.itemNotUsed = "Työkalulaatikossasi on saha, vasara, pora sekä ruuvimeisseli. Tarvitset näitä koulun rakentamiseen."
    kellari.isLocked = True
    kauppa.hasItem.extend([kärryt, materiaalit])
    return [], "Osta rakennustarvikkeet"
    # Siirtyy buy_supplies osioon


def earn_money_done(player):
    kauppa.hasItem.extend([työkalut, materiaalit])
    työkalut.foundText = "Ihailet kiiltäviä työvälineitä ja päätät ottaa niitä ihan runsaasti. Mukaasi lähtee vasara, pihdit, saha, mittanauha, sekä Milwaukeen ruuvinväännin."
    rahaa.usedText = "Mikä mäihä! Oravan antamat rahat menivät hyvään käyttöön. Säästät huomattavasti rahaa ja nyt voit jopa tilata huoltomiehet tarkistamaan kellarisi hajuhaittojen lähteen."
    player.inventory.append(rahaa)
    return [
        "Kulkiessasi metsän läpi törmäät puhuvaan oravaan. Hän näkee kottikärryissäsi kasan lehtiä ja tarjoaa rahaa vastineeksi niistä.",
        "Hetken hämmästeltyäsi päätät ottaa tarjouksen vastaan ja saat oravalta huiman kasan rahaa. Mitäköhän laittomuuksia näihinkin seteleihin liittyy...",
    ], "Osta rakennustarvikkeet"
    # Siirtyy buy_supplies osioon


def check_buy_supplies(player):
    if materiaalit in player.inventory and rahaa in player.inventory:
        keskusta.isLocked = True
        keskusta.lockedText = "Ennen kuin ehdit poistua kaupasta, myyjä nappaa sinua olkapäästä kiinni ja syyttää sinua varastamisesta. Senkin lurjus!"
        kauppa.acceptsItem = [rahaa]


def buy_supplies_done(player):
    raunio.searchText = "Metsän laidalla sijaitsee ruhjuinen raunio. Mahtaa olla jokin hylätty tehdas tai muu teollisuusrakennus. Kottikärrysi ovat täynnä rakennusmateriaaleja ja sinun tulee palata takaisin tyhjien kärryjen kanssa, jos haluat kerätä lisää materiaaleja."
    keskusta.isLocked = False
    return ["Voit nyt palata rakennusalueelle. Materiaalien tulisi riittää pienen koulun rakentamiseen. Käytä materiaalit rakennusalueellasi aloittaaksesi rakentamisen."], "Viimeistele koulu"
    # Siirtyy build_school osioon


def build_school_done(player):
    koti.searchText = "Kotisi näyttää ihanan tunnelmalliselta. Takanasi on raskas päivä ja sänkysi näyttää ihanan pehmeältä."
    raunio.hasItem.append(romua)
    rakennuslupa.usedIn[0].searchText = "Siinä se koulu seisoo uljaana. Saat olla aika ylpeä siitä, mitä olet saanut aikaan."
    raunio.searchText = "Metsän laidalla sijaitsee ruhjuinen raunio. Mahtaa olla jokin hylätty tehdas tai muu teollisuusrakennus."
    koti.hasItem.append(yöpuku)
    koti.acceptsItem.append(yöpuku)
    rakennuslupa.usedIn[0].acceptsItem.append(kirjat)
    return [], "Palaa kotiisi nukkumaan"
    # Siirtyy sleep osioon


def sleep_done(player):
    messages = []

    if kirjat.usedIn != [] and romua.usedIn == []:
        messages.append("2")
        messages.append(f"Onneksi olkoon {player.name}, sait koulun rakennettua! Koulutuksen laatu on erinomaista, mutta kaupungin asukkaat kuitenkin valittavat tilojen ja luokkahuoneiden pienestä määrästä.")
        messages.append("Resurssisi eivät riittäneet tarpeeksi suuren koulun rakentamiseen sillä rauniolla olleet materiaalit jäivät käyttämättä.")
    elif kirjat.usedIn != [] and romua.usedIn != []:
        messages.append("3")
        messages.append(f"Onneksi olkoon {player.name}, sait koulun rakennettua! Koulutuksen laatu on erinomaista ja kaupungin asukkaat arvostavat tilojen monipuolisuutta.")
        messages.append("Kaiken kaikkiaan erinomainen suoritus. Kaupunki maksaa sinulle palkkion hyvästä työstä ja saat tilattua työmiehet tarkistamaan kellarisi hajuongelmat")
    elif kirjat.usedIn == [] and romua.usedIn == []:
        messages.append("1")
        messages.append(f"Onneksi olkoon {player.name}, sait koulun rakennettua! Koulutuksen laadussa on hieman puutteita eivätkä tilat riitä kaikille oppilaille. Voit kuitenkin olla ylpeä aikaansaannistasi.")
        messages.append("Rauniolta löytyvät materiaalit jäivät nyt käyttämättä, etkä hankkinut minkäänlaisia oppikirjoja. Onneksi oppimateriaalit voi aina hankkia myöhemmin ja budjetin salliessa tilojakin on mahdollista remontoida.")
    elif kirjat.usedIn == [] and romua.usedIn != []:
        messages.append("2")
        messages.append(f"Onneksi olkoon {player.name}, sait koulun rakennettua! Koulutuksen laadussa on hieman puutteita, mutta tiloja on onneksi vaikka muille jakaa.")
        messages.append("Onneksi oppikirjoja voi aina hankkia jälkikäteen. Ei sitä voi aina kaikkea muistaa eikä se maailmakaan tähän kaadu.")

    return messages, "Peli läpäisty"


# player.status: {
#     "required": Vaatimukset tehtävän läpäisemiselle
#     "on_action": Funktio jota kutsutaan jokaisen toiminnon jälkeen
#     "completed": Funktio jota kutsutaan, kun required == true
#     }

missions = {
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
        "on_action": check_escape_cellar,
        "completed": escape_cellar_done,
    },
    "Hanki jostain rahaa": {
        "required": lambda player: player.location != pelto and player.location != raunio,
        "completed": earn_money_done,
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
    }
}

# Tarkistaa onko tehtävä suoritettu
def advance(player):
    messages = []
    while True:
        mission = missions[player.status]
        if not mission["required"](player):
            return messages
        missionMessages, nextMissionStatus = mission["completed"](player)
        messages.extend(missionMessages)
        player.status = nextMissionStatus

# Tämä ajetaan jokaisen toiminnon jälkeen
def after_action(player):
    messages = check_environment(player)
    mission = missions[player.status]
    if "on_action" in mission:
        mission["on_action"](player)
    player.save_game()
    return messages + advance(player)