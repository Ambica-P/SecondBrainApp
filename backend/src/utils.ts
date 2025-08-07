export function random(len :number){
    let options="dujeopdhuefdyrfcgrygurfurhfrf[2pq]eq1234";
    let length=options.length;

        let ans="";
        for(let i =0; i<len;i++){
            ans+=options[Math.floor((Math.random()*length))]
        }

        return ans;
}