const idGenerator = (function () {
    let instance

    function init() {
        console.log("generator id dibuat (hanya sekali")
        let urutan = 0 
        return {
            next(prefix = "ID") {
                urutan++
                return prefix + "-" + String(urutan).padStart(3, "0")
            },

            getTerakhir() {
                return urutan
            }
        }
    }

    return{
        getInstance() {
            if (!instance) {
                instance = init()
            }
            return instance
        }
    }
})()

const gen1 = idGenerator.getInstance()
const gen2 = idGenerator.getInstance()

console.log(gen1 === gen2)
console.log(gen1.next("INV"))
console.log(gen2.next("INV"))
console.log(gen1.next())
console.log(gen2.next("TRX"))
console.log("urutan terkhir:", gen1.getTerakhir())
console.log("akses langsung urutan:", gen1.urutan)