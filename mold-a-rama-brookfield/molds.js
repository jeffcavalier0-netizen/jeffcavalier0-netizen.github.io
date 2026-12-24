// name | color | place | where | n = new mold or color, x = out of order
window.MAR={P:{bz:["Brookfield Zoo","Brookfield, Illinois","Guest Services","https://www.brookfieldzoo.org/mobile-app"],fm:["Field Museum","Chicago, Illinois","Visitor Services","https://www.fieldmuseum.org/maps-and-guides"],hf:["Henry Ford Museum","Dearborn, Michigan","the Giant Screen Experience ticket booth","https://www.thehenryford.org/visit/plan-your-visit/maps"],mz:["Memphis Zoo","Memphis, Tennessee","the receptionist by the front gates","https://www.memphiszoo.org/discover#zoo-map"],mk:["Milwaukee County Zoo","Milwaukee, Wisconsin","the Administration Office","https://milwaukeezoo.org/map/"],si:["Museum of Science and Industry","Chicago, Illinois","the Information Desk","https://www.msichicago.org/visit/museum-map/"],sa:["San Antonio Zoo","San Antonio, Texas","Guest Services at the front of the zoo","https://sazoo.org/zoo-map/"]},
C:{Green:"#157a3c",Red:"#d8231c",Brown:"#8a4a22",Blue:"#1668d8","Light blue":"#7cc7ee",Gray:"#7b838c",Pink:"#ff86b5",Orange:"#ff7a1a",White:"#f6f4ec",Silver:"#c3cad2",Black:"#1c1d24",Yellow:"#ffd21e",Purple:"#7a3fb4"},
M:`Holiday Tree|Green|bz|Pachyderm building, inside the east entrance, when it’s open|n
Komodo Dragon|Green|bz|In front of the restrooms at Coast Gifts and Graze Kitchen|
Santa Claus|Red|bz|Pachyderm building, inside the east entrance, when it’s open|n
Bat|Brown|bz|Inside the north entrance of the Australia House|
Dolphin|Blue|bz|Dolphin Bay, underwater viewing|
Wolf|Gray|bz|Inside the exit of Tropic World|x
Seal|Pink|bz|Dolphin Bay, underwater viewing|n
Gorilla|Gray|bz|Inside the entrance of Tropic World|
Nutcracker|Orange|bz|Dolphin Bay, underwater viewing|n
Penguin|White|bz|In front of the restrooms at Coast Gifts and Graze Kitchen|
Otter|Silver|bz|Inside the exit of the Swamp building|n
Polar Bear|White|bz|Pachyderm building, inside the west entrance, when it’s open|n
Quetzalcoatlus|Light blue|fm|Upper level, in front of Evolving Planet|
T-Rex|Red|fm|Upper level, in front of the Evolving Planet gift shop|
Apatosaurus|Orange|fm|Main level, in front of the Africa exhibit|n
Nutcracker|Green|fm|Main level, in front of Unseen Oceans|n
Archaeopteryx|Silver|fm|Near the Archaeopteryx display in Evolving Planet|
Ankylosaurus|Green|fm|Ground level, by the east entrance|
Holiday Tree|Green|hf|Corner of Liberty and Justice for All|n
Santa Claus|Red|hf|Giant Screen Theater|n
Train|Silver|hf|In front of the Allegheny train|
Giraffe|Orange|mz|In front of the giraffe feeding|
Gorilla|Black|mz|Next to the entrance of The Bear Factory|
Hippo|Green|mz|Inside Zambezi River Hippo Camp|
Lion|Yellow|mz|In front of the main gift shop|
Wolf|Gray|mz|Behind the Great Lodge on the Teton Trek path|n
Polar Bear|White|mz|Entrance to the Northwest Passage|
Swimming Turtle|Gray|mk|Inside the exit of the Aquatic and Reptile Center|
Elephant|Gray|mk|Inside the Conservation building|
Tiger|Orange|mk|Feline House, north end|
Santa Claus|Red|mk|Inside the Gathering Place|n
Gorilla|Black|mk|Inside Apes of Africa|
Lion|Yellow|mk|Feline House, south end|
3 Monkeys|Brown|mk|Primate building, west end|
Flamingo|Pink|mk|Gathering Place, by the restaurant|
Hippo|Purple|mk|Inside the Peck Welcome Center|
Otter|Brown|mk|Inside Copper Crust, near the restrooms|n
Holiday Tree|Green|mk|Inside the Peck Welcome Center|n
Penguin|White|mk|Outside the Aviary exit|
Space Shuttle over Earth|Red|si|Lower level, near the U505 entrance|n
U505 submarine|Gray|si|Lower level, near the U505 entrance|
Baby Chicks|Yellow|si|Lower level, in Farm Tech|
Train|Black|si|Main level, by the Great Train Story|
Holiday Tree|Green|si|Main level, near the silver elevator|n
Willis Tower|Silver|si|Main level, near the 999 locomotive|
Project Mercury space capsule|Blue|si|Just inside the Henry Crown Space Center|
Elephant|Gray|sa|Across from the jaguar, before Riverview|
Giraffe|Orange|sa|Across from the jaguar, before Riverview|
Gorilla|Red|sa|Next to the Crossroads Café|
Rhino|Green|sa|Next to the Crossroads Café|n
3 Monkeys|Brown|sa|Near the carousel ticket booth|
Panther|Pink|sa|Near the carousel ticket booth|n
Hippo|Blue|sa|Across from Lory Landing|
Lion|Yellow|sa|Across from Lory Landing|`.split("\n").map(l=>{const a=l.split("|");return{n:a[0],c:a[1],p:a[2],w:a[3],f:a[4]}}),
S:{Zoo:["Alligator","Camel","Dolphin","Elephant, Kalahari Resort","Elephant, Milwaukee","Elephant, San Antonio","Giraffe, Brookfield","Giraffe, Memphis","Giraffe, Milwaukee","Giraffe, San Antonio","Gorilla, Brookfield","Gorilla, Memphis","Gorilla, Milwaukee","Gorilla, San Antonio","Grizzly Bear, Memphis","Hippo, San Antonio","Lion, Memphis","Lion, Milwaukee","Lion, San Antonio","Otter, Brookfield","Panther, Brookfield","Penguin, Brookfield","Penguin, Milwaukee","Perched Macaw","Polar Bear, Brookfield","Polar Bear, Memphis","Rhino, San Antonio","Seal, Brookfield","Three Monkeys, Brookfield","Three Monkeys, Milwaukee"],Dinosaurs:["Apatosaurus","Quetzalcoatlus","Stegosaurus","T-Rex"],Holidays:["Choir Girl Angel ornament","Choir Girl ornament","Holiday Tree, Brookfield","Holiday Tree, Henry Ford","Holiday Tree, Milwaukee","Holiday Tree, Science and Industry","Nutcracker, Brookfield","Nutcracker, Field Museum","Reindeer ornament","Santa, Brookfield","Santa, Milwaukee"],"Trains and spooks":["Small Train","Ghost","Halloween Skull"],"Pins, magnets, shirts":[["Mold machine hard enamel pin",8.99],["F-16 jet pin",5.99],["Train engine pin",5.99],["Pin set number 1, four pins",25],["Dinosaurs magnet",8],["Machine magnet",8],["Machine logo magnet",8],["Molding Memories magnet",8],["Mold-A-Rama magnet",10],["Museum Hall magnet",10],["Magnet set",21],["Dolphin sticker",3.99],["Ghost sticker",3.99],["Chicago Skyline snow globe ornament",12],["Logo T-shirt, adult",22],["Machine blueprint shirt, red",22],["Machine blueprint shirt, gold",25],["Color changing dinosaur shirt, adult",25],["Logo T-shirt, youth",15]]}};
