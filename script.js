const container = document.getElementById("text");

let words=[];

for(let i=0;i<240;i++){

    let s=document.createElement("span");

    s.innerHTML="I love you";

    s.style.position="absolute";
    s.style.color="#ff9ed8";
    s.style.fontWeight="bold";
    s.style.fontFamily="Arial";
    s.style.textShadow="0 0 15px hotpink";

    container.appendChild(s);

    words.push({
        el:s,
        angle:Math.random()*Math.PI*2
    });

}

let time=0;

function animate(){

    time+=0.02;

    let scale=18+Math.sin(time*5)*2;

    words.forEach(w=>{

        let t=w.angle+time;

        let x=16*Math.pow(Math.sin(t),3);

        let y=-(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t));

        let rotate=time*0.5;

        let xr=x*Math.cos(rotate)-y*Math.sin(rotate);
        let yr=x*Math.sin(rotate)+y*Math.cos(rotate);

        w.el.style.left=(window.innerWidth/2+xr*scale)+"px";
        w.el.style.top=(window.innerHeight/2+yr*scale)+"px";

        let glow=20+Math.sin(time*8)*10;

        w.el.style.filter=`drop-shadow(0 0 ${glow}px hotpink)`;
        w.el.style.transform=`translate(-50%,-50%) scale(${1+Math.sin(time*5)*0.08})`;
    });

    requestAnimationFrame(animate);

}

animate();