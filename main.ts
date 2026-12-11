f=require('fs'),[n]=f.readdirSync(i='/input/'),f.writeFileSync('/output/'+n.slice(0,-2)+'out',`${f.readFileSync(i+n)}`.split`
`.slice(1,-1).map(s=>s.replace(/(.)\1*/g,m=>m.length+m[0])).join`
`)