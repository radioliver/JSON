// 1. Hozz létre egy üres JSON objektumot. 

const Ures_obj = {

}
// 2. Adj hozzá kulcs-érték párokat a JSON objektumhoz. 

Ures_obj.nev = "Fat"
Ures_obj.kor = 20

// 3. Konvertáld a JSON objektumot szöveges formátumba (JSON.stringify). 

const JSON_szoveg = JSON.stringify(Ures_obj)

// 4. Olvass be egy JSON szöveget és alakítsd át objektummá (JSON.parse). 

const json_string  = '{"nev": "Kardinálisterminatorszex", "kor": 99}'
console.log(json_string)
const objektum = JSON.parse(json_string)
console.log(objektum)

// 5. Módosítsd a létrehozott objektumot, majd frissítsd a JSON szöveget. 

objektum.kor = 25
const frissitett_json = JSON.stringify(objektum)
console.log(frissitett_json)

// 6. Távolíts el egy kulcs-érték párt a JSON objektumból. 

delete objektum.kor
console.log(objektum)

// 7. Ellenőrizd, hogy egy adott kulcs létezik-e a JSON objektumban. 

const visszaadott_json = JSON.parse(frissitett_json)
const keresett_kulcs = "kor"
if (keresett_kulcs in visszaadott_json) {
    console.log("Van ilyen kulcs:", keresett_kulcs)
}

// 8. Hozz létre egy JSON tömböt és adj hozzá elemeket. 

const tomb_gyumolcsok = []
tomb_gyumolcsok.push("alma","körte")
console.log(tomb_gyumolcsok)
const json_tomb = JSON.stringify(tomb_gyumolcsok)  
console.log(json_tomb)

// 9. Szűrd ki a JSON tömböt egy adott feltétel alapján. 

const tanulok = [
    {nev: "Kardinálisterminatorszex",  kor: 99},
    {  nev: "Fat",kor: 20},
    {nev: "Szilvia",kor: 19},
    {nev: "Zsuzska",kor: 29},
    {nev: "Géza",kor: 23}

]
const fiatalok = []
for (let i = 0; i < tanulok.length; i++) {
    if (tanulok[i].kor < 25) {
        fiatalok.push(tanulok[i])
    }
}
console.log(fiatalok)

//Filter
const fiatalokFilter = tanulok.filter(tanulo => tanulo.kor < 25)
console.log(fiatalokFilter)

// 10. Rendezd növekvő sorrendbe a JSON tömb elemeit egy kulcs alapján. 
// 11. Keresd meg a JSON tömb legnagyobb elemét egy adott kulcs alapján. 
// 12. Számolj össze egy JSON tömbben található számokat. 
// 13. Cseréld ki egy JSON objektum értékét egy másik értékre. 
// 14. Másold le egy JSON objektumot és módosítsd az másolt objektumot anélkül, hogy az
// eredeti módosulna. 
// 15. Tárold a JSON objektumot egy fájlban és olvasd be onnan




