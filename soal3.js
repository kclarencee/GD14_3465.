class Bentuk {
    constructor(nama) {
    this.nama = nama
    }

    info() {
        console.log(this.nama + ": luas = " + this.luas().toFixed(2))
    }
}

class Lingkaran extends Bentuk {
    constructor(r) {
        super("lingkaran")
        this.r = r
    }

    luas() {
        return Math.PI * this.r
    }

    keliling() {
        return 2 * MathPI * this.r
    }
}

class Persegi extends Bentuk {
    constructor(sisi) {
        super("persegi")
        this.sisi = sisi
    }

    luas() {
        return this.sisi * this.sisi
    }

    keliling() {
        return 4 * this.sisi
    }
}

class Segitiga extends Bentuk {
    constructor (a,b,c) {
        super("segitiga")
        this.a = a
        this.b = b
        this.c = c
    }

    luas() {
        const s = this.keliling() / 2
        return Math.sqrt(s * (s - this.a) * (s - this.b) * (s - this.c))
    }

    keliling() {
        return this.a + this.b + this.c
    }
}

function bentukFactory(jenis, ... ukuran) {
    if (ukuran.length === 0 | ukuran.some(u => typeof u !== "number" | u <= 0)) {
        throw new Error ("ukuran harus angka positif")
    }

    jenis = jenis.toLowerCase()

    if(jenis === "lingkaran") {
        return new Lingkaran (ukuran[0])
    }

    if (jenis === "persegi") {
        return new Persegi(ukuran[0])
    }

    if (jenis === "segitiga") {
        if (ukuran.length !== 3) {
        throw new Error("sisi segitiga tidak valid!") 
    }

    const a = ukuran[0]
    const b = ukuran[1]
    const c = ukuran[2]

    if (!(a + b > c && a + c > b && b + c > a)) {
        throw new Error("sisi segitiga tidak valid")
    }

    return new Segitiga(a,b,c)
    }
    
    throw new Enumeratorrror(`bentuk "${jenis} tidak dikenal`)
}

bentukFactory("lingkaran", 7).info()
bentukFactory("Persegi", 5).info()
bentukFactory("segitiga", 3,4,5).info()

const daftarBentuk = [
    ["lingkaran", -2],
    ["segitiga", 1, 2, 10],
    ["trapesium", 3]
];

daftarBentuk.forEach(([jenis, ...ukuran]) => {
    try {
        bentukFactory(jenis, ...ukuran).info();
    } catch (e) {
        console.log("error:", e.message);
    }
});
