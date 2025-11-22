import { useState } from 'react';


// Rasmlar (Unsplashdan bepul)
const menuData = {
  milliy: [
    { name: "Tantana Osh", price: "180 000", img: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800" },
    { name: "Manti", price: "90 000", desc: "Qovoq yoki go‘shtli", img: "https://i.pinimg.com/736x/01/6c/8e/016c8ed658f775ed65647ecfa26bb51b.jpg" },
    { name: "Somsa", price: "25 000", desc: "Tandirda yangi pishgan", img: "https://i.pinimg.com/736x/64/a2/b9/64a2b9268c78ac1849a219e97c425fe0.jpg" },
    { name: "Lag‘mon", price: "85 000", img: "https://i.pinimg.com/736x/6a/a8/74/6aa87403c05fe4e4d033771bf81d947d.jpg" }
  ],
  ichimliklar: ["Fanta", "Coca-Cola", "Flash", "Moxito", "Choy", "Kofe"],
  desert: ["Cheesecake", "Medovik", "Napoleon", "Tiramisu", "Eclair"],
  fastfood: ["Lavash", "Big Burger", "Hot Dog", "Kartoshka Fri", "Donar"]
};

function App() {
  const [name, newname] = useState("Madina");
  const [avtomobil, newavtomobil] = useState([
   {nomi:"Mercedes Benz", rangi:"qora", narxi:15000 , id:1},
    {nomi:"BMW", rangi:"qora", narxi:15000 , id:2},
     {nomi:"Audi", rangi:"oq", narxi:15000 , id:3}
  ]);

  const ozgartir = () => {
    newavtomobil([
      {nomi:"palov" , narxi:"35000" , id:4},
      {nomi:"somsa" , narxi:"15000" , id:5},
      {nomi:"shashlik" , narxi:"18000" , id:6},
    ])
  }
  return (
    <div className="App">
      <h1>OSHXONA MENYYSI</h1>

      {/* Milliy taomlar - kartochkali */}
      <h2>Milliy taomlar</h2>
      {avtomobil.map((event) => {
        return(
          <div>
            <h1>{event.nomi} {event.rangi}</h1>
          </div>
        )
      })}
      <button onClick={ozgartir}>foods</button>
      <div className="menu-section">
        {menuData.milliy.map((item, index) => (
          <div className="menu-card" key={index}>
            <img src={item.img} alt={item.name} />
            <div className="card-content">
              <h3>{item.name}</h3>
              {item.desc && <p>{item.desc}</p>}
              <div className="price">{item.price} so‘m</div>
            </div>
          </div>
        ))}
      </div>
      

      
      <h2>Ichimliklar</h2>
      <ul className="simple-list">
        {menuData.ichimliklar.map((item, i) => <li key={i}>{item}</li>)}
      </ul>

      {/* Desert */}
      <h2>Shirinliklar</h2>
      <ul className="simple-list">
        {menuData.desert.map((item, i) => <li key={i}>{item}</li>)}
      </ul>

      {/* Fast Food */}
      <h2>Fast Food</h2>
      <ul className="simple-list">
        {menuData.fastfood.map((item, i) => <li key={i}>{item}</li>)}
      </ul>
    </div>
  );
}

export default App;