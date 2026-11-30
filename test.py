from classes.user import *

esine1 = Item(
    name = "Esine 1",
    foundText = "Esine 1 löydetty",
    usedText = "Esine 1 käytetty",
    itemNotUsed = "Esinettä 1 ei voitu käyttää",
    isSingleUse = True,
    usedIn = []
    )

esine2 = Item(
    name = "Esine 2",
    foundText = "Esine 2 löydetty",
    usedText = "Esine 2 käytetty",
    itemNotUsed = "Esinettä 2 ei voitu käyttää",
    isSingleUse = False,
    usedIn = []
    )

# ---------------------------------------------------------------

sijainti1 = Location(
    name = "Sijainti 1",
    searchText = "Tutkitaan sijaintia 1",
    isLocked = False,
    lockedText = "Sijainti 1 on lukittu",
    hasItem = [esine2],
    acceptsItem = [esine1],
    connections = []
)

sijainti2 = Location(
    name = "Sijainti 2",
    searchText = "Tutkitaan sijaintia 2",
    isLocked = False,
    lockedText = "Sijainti 2 on lukittu",
    hasItem = [],
    acceptsItem = [esine1],
    connections = []
)

sijainti3 = Location(
    name = "Sijainti 3",
    searchText = "Tutkitaan sijaintia 3",
    isLocked = False,
    lockedText = "Sijainti 3 on lukittu",
    hasItem = [esine1, esine2],
    acceptsItem = [esine2],
    connections = []
)

sijainti1.connections.extend([sijainti2])
sijainti2.connections.extend([sijainti1, sijainti3])
sijainti3.connections.extend([sijainti1, sijainti2])

# ---------------------------------------------------------------

player = User(
    name = "Timo testaaja",
    age = 20,
    location = sijainti1,
    status = "status",
    inventory = [esine1, esine2]
)

print()
for message in player.inv_show():
    input(message)

print()
for message in player.item_use(esine2):
    input(message)

print()
for message in player.item_use(esine1):
    input(message)

print()
for message in player.move(sijainti3):
    input(message)

print()
for message in player.inv_show():
    input(message)

print()
for message in player.item_use(esine2):
    input(message)

print()
for message in player.item_use(esine2):
    input(message)