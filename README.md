# All Roads

A racing game in real places: circuits, the streets of Rome, car parks at night. Play it at https://lorenzo8797.github.io/Kitchen-gp/

The streets and houses of Rome in "Roma centro" follow map data © OpenStreetMap contributors, https://www.openstreetmap.org/copyright (ODbL). The heights of the houses were measured on aerial photographs (their shadows and their lean), and where those do not reach they come from the survey of Regione Lazio by way of EUBUCCO, https://eubucco.com (ODbL), from their number of storeys or from their neighbours. This collection of houses is free to use under the same licence, the ODbL. The heights of the ground come from TINITALY 1.1 (Tarquini et al., INGV, https://tinitaly.pi.ingv.it, CC BY 4.0), smoothed and turned into metres above the lowest street. How wide the streets are, where the trees stand and what colour the walls have was read from aerial photographs (Esri World Imagery) and from the pavements on the map.

The outlines of the other real circuits, from Varano and Magione to the Nordschleife, follow map data © OpenStreetMap contributors (ODbL) and f1-circuits by Tomislav Bacinger, https://github.com/bacinger/f1-circuits (MIT licence). They are simplified and rounded for a game.

In a race with friends the phones talk to each other directly where the network allows it. Otherwise their messages go through free public MQTT servers (EMQX, HiveMQ, Mosquitto, Eclipse, shiftr.io), sealed with a key made from the invitation link, so only the friends with that link can read them.
