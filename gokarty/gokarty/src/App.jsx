import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

const gokarty = [{ id: 1, typ: "9hp", silnik: "spalinowy", wymagania: "wzrost", numer: 13, jezdzi: "Tak", usterka: "Mniejsza moc" },
{ id: 2, typ: "9hp", silnik: "spalinowy", wymagania: "wzrost", numer: 15, jezdzi: "Tak", usterka: "" },
{ id: 3, typ: "9hp", silnik: "spalinowy", wymagania: "wzrost", numer: 16, jezdzi: "Tak", usterka: "Zapowietrza siê" },
{ id: 4, typ: "9hp", silnik: "spalinowy", wymagania: "wzrost", numer: 17, jezdzi: "Tak", usterka: "" },
{ id: 5, typ: "9hp", silnik: "spalinowy", wymagania: "wzrost", numer: 18, jezdzi: "Nie", usterka: "Wyciek oleju, przewody paliwowe urwane, t³ok wystrzeli³ gór¹, komora silnika pêkniêta" },
{ id: 6, typ: "9hp", silnik: "spalinowy", wymagania: "wzrost", numer: 19, jezdzi: "Tak", usterka: "Lewa strona opad³a, spaw ramy" },
{ id: 7, typ: "6,5hp", silnik: "spalinowy", wymagania: "wzrost, wiek", numer: 1, jezdzi: "Tak", usterka: "" },
{ id: 8, typ: "6,5hp", silnik: "spalinowy", wymagania: "wzrost, wiek", numer: 6, jezdzi: "Nie", usterka: "Peda³ gazu do regulacji, zacina siê" },
{ id: 9, typ: "6,5hp", silnik: "spalinowy", wymagania: "wzrost, wiek", numer: 7, jezdzi: "Tak", usterka: "" },
{ id: 10, typ: "1,5hp", silnik: "elektryczny", wymagania: "wzrost, wiek", numer: 2, jezdzi: "Nie", usterka: "Popsute akumulatory" }]

const zmStan = (event) => {
    
}
function App() {
  const [count, setCount] = useState(0)

  return (
      <>
            <table>
              {gokarty.map((g) => (
                  <tr id={g.id} key={g.id}>
                  <td>{g.numer}</td>
                  <td>{g.typ}</td>
                  <td>{g.silnik}</td>
                  <td>{g.wymagania}</td>
                  <td>
                      <select defaultValue={g.jezdzi} onChange={zmStan}>
                          <option>Tak</option>
                          <option>Nie</option>
                      </select></td>
                  <td>{g.usterka}</td>
              </tr>)
              )}
          </table>
    </>
  )
}

export default App
