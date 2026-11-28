class Model {
    constructor() {
        this.todos = []
        this.observers = []
    }

    subscribe(fn) {
        this.observers.push(fn)

        return () => {
            this.observers = this.observers.filter(o => o !== fn)
        }
    }

    notify() {
        this.observers.forEach(fn => fn(this.todos.slice()))
    }

    add(teks) {
        this.todos.push({teks, selesai: false})
        this.notify()
    }

    selesaikan(index) {
        if (this.todos[index] !== undefined) {
            this.todos[index]. selesai = true
            this.notify()
        } else {
            console.log("index tidak valid")
        }
    }

}

const viewDaftar = (todos) =>
    console.log("daftar:", todos.map((t) => (t.selesai ? "[x]" : "[]")+ t.teks).join("|"))
const ViewStatistik = (todos) =>
    console.log(`statistik:  ${todos.filter((t) => t.selesai). length} /${todos.length} selesai`)

const model = new Model()
model.subscribe(viewDaftar)
const lepasStatistik = model.subscribe(ViewStatistik)

model.add("belajar singleton")
model.add("belajar observer")
model.selesaikan(0)
lepasStatistik()
model.selesaikan(1)
model.selesaikan(9)