class motor {
    kecepatan() {
        console.log("kecepatan motor")
    }
}

class Honda extends motor {
    kecepatan() {
        console.log("kecepatan motor honda cbr 250 rr adalah 180 km/h")
    }
}

class Harley extends motor {
    kecepatan() {
        console.log("kecepatan motor harley davidson adalah 150 km/h")
    }
}

const honda = new Honda()
const harley = new Harley()

honda.kecepatan()
harley.kecepatan()