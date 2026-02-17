

let rowb=document.getElementById("rowb");
const card=document.querySelectorAll(".cards");
let rowdetail=document.getElementById("rowbb");




let btn=document.querySelectorAll("#nav-link");
async function getData(zz="shooter") {
    const url =
 `https://free-to-play-games-database.p.rapidapi.com/api/games?category=${zz}`;
const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key":'53e1d63dffmsh86c6ada1861d243p1e032fjsn64a877a0de39' ,
    "x-rapidapi-host":'free-to-play-games-database.p.rapidapi.com' ,
    },
}

let xml=await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/games?category=${zz}`,options);

let dat= await xml.json();

console.log(dat);
await disgam(dat);
};
 
getData();
   async function getDat(id) {
    const url =
 `https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`;
const options = {
  method: "GET",
  headers: {
    "x-rapidapi-key":'53e1d63dffmsh86c6ada1861d243p1e032fjsn64a877a0de39' ,
    "x-rapidapi-host":'free-to-play-games-database.p.rapidapi.com',
 
    },
}

let xms=await fetch(`https://free-to-play-games-database.p.rapidapi.com/api/game?id=${id}`,options);

let datr= await xms.json();

console.log(datr);
await disdescrip(datr)

};




        async function disdescrip(x) {
          
    let carz=" ";
    
        carz +=` <div class="col-md-12">
    <div id="ff" class="card" style="">
  <img src="${x.screenshots[0].image


}" class="card-img-top" alt="...">
  <div class="card-body">



    <h5 class="card-title">   statues:${x.status
}</h5>
    <p class="card-text">${x.description}</p>
    <a href="#" class="btn ">${x.publisher}

</a>
  </div>
</div>   
</div> 
`
       
 
    
    rowb.innerHTML=carz;
    console.log(carz);
}





async function disgam(an) {
    
let carz="";
for (let i = 0; i <an.length; i++) {
    carz+=`
    
    <div  id="sd" class="      col-md-3">
    <div  onclick="getDat(${an[i].id})" class="cards" style="width: 18rem;">
  <img src="${an[i].
thumbnail

}" class="card-img-top" alt="...">
  <div class="card-body">
    <h5 class="card-title">${an[i].title}</h5>
    <p class="card-text">${an[i].short_description}</p>
    <a href="#" class="btn btn-primary">${an[i].
developer } ${an[i].id}
}</a>

  </div>
</div>   
</div> 


`
const bb=an[i].id;

 /* card.forEach(card => {
  card.addEventListener("click",function () {
    getDat(bb);
  })
});*/


}



rowb.innerHTML=carz











}


btn.forEach(function (bt) {
  bt.addEventListener("click",  function (e) {
    let gamecat=e.target.innerHTML;
    console.log(e.target.innerHTML)
    getData(gamecat);
  }   )

}
)






















