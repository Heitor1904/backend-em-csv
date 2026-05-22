async function main(){
    try {
        const resp = await fetch("http://localhost:3000/api/posts",{
            signal: AbortSignal.timeout(5000)//5seg
        });

        if (!resp.ok){
            const body = await resp.text().catch(() => "");
        throw new error(`HTTP ${resp.status} ${resp.statusText} | ${body}`);
        }

        const json = await resp.json();


        console.log ("count:",json.data.posts.length);
   
     } catch (erro){
        // por enquanto não escrevera

        }
    }
main();