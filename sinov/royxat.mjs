// sayt/musiqa dagi qo'shiqlardan ro'yxat tuzadi (radio "Mening qo'shiqlarim")
import fs from 'fs';const d='sayt/musiqa';const l=fs.readdirSync(d).filter(f=>/\.(mp3|m4a|ogg)$/i.test(f)).sort();fs.writeFileSync(d+'/royxat.json',JSON.stringify(l));console.log(l.length+' ta qo\'shiq');
